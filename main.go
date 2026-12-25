package main

import (
	"bytes"
	"encoding/json"
	"fmt"
	"github.com/yuin/goldmark"
	"github.com/yuin/goldmark/ast"
	"github.com/yuin/goldmark/extension"
	"github.com/yuin/goldmark/parser"
	"github.com/yuin/goldmark/text"
	"html/template"
	"io/fs"
	"os"
	"path"
	"strings"
)

type page struct{ File, Title, Icon, Group, URL string }
type section struct {
	Title string
	Links []page
}

func check(err error) {
	if err != nil {
		panic(err)
	}
}
func read(name string) string {
	b, err := os.ReadFile(name)
	check(err)
	return string(b)
}
func links(lang string) []section {
	label := func(pair string) string {
		tr, en, ok := strings.Cut(pair, "|")
		if !ok || tr == "" || en == "" {
			panic("missing translation: " + pair)
		}
		if lang == "en" {
			return en
		}
		return tr
	}
	var groups []section
	for _, block := range strings.Split(strings.TrimSpace(read("site/navigation.txt")), "\n\n") {
		lines := strings.Split(block, "\n")
		g := section{Title: label(lines[0])}
		for _, s := range lines[1:] {
			p := strings.SplitN(s, " ", 3)
			name := strings.TrimSuffix(strings.ReplaceAll(p[0], "/", "-"), ".md") + ".html"
			if p[0] == "site/index.md" {
				name = "index.html"
			}
			g.Links = append(g.Links, page{p[0], label(p[2]), p[1], g.Title, name})
		}
		groups = append(groups, g)
	}
	return groups
}

var md = goldmark.New(goldmark.WithExtensions(extension.GFM), goldmark.WithParserOptions(parser.WithAutoHeadingID(), parser.WithAttribute()))

func source(p page, lang string) string {
	file := p.File
	heading := "Source files"
	if lang == "tr" {
		heading = "Kaynak dosyaları"
		if file != "site/index.md" {
			file = "site/tr/" + file
		}
	} else if file == "site/index.md" {
		file = "site/index.en.md"
	}
	raw := strings.ReplaceAll(read(file), "<!-- include: pkg/README.md -->", "[First-party packages](../pkg/README.md)")
	if p.File == "examples/README.md" && lang == "en" {
		raw = strings.Replace(raw, "[Get started](../README.md#get-started) in the root README", "[Introduction to Blood](../site/index.md)", 1)
	}
	if strings.HasPrefix(p.File, "examples/") && p.File != "examples/README.md" {
		dir := path.Dir(p.File)
		raw += "\n\n## " + heading + " {#source-files}\n"
		check(fs.WalkDir(os.DirFS(dir), ".", func(file string, d fs.DirEntry, e error) error {
			if e != nil {
				return e
			}
			ext := path.Ext(file)
			if ext == ".blood" || ext == ".c" || ext == ".sh" {
				raw += "\n### " + file + "\n\n```" + ext[1:] + "\n" + read(path.Join(dir, file)) + "\n```\n"
			}
			return nil
		}))
	}
	return raw
}

func render(p page, raw string, urls map[string]string) template.HTML {
	src := []byte(raw)
	doc := md.Parser().Parse(text.NewReader(src))
	check(ast.Walk(doc, func(n ast.Node, enter bool) (ast.WalkStatus, error) {
		if enter {
			if a, ok := n.(*ast.Link); ok {
				dest := string(a.Destination)
				file, frag, has := strings.Cut(dest, "#")
				if file != "" && !strings.Contains(file, ":") {
					resolved := path.Join(path.Dir(p.File), file)
					url := urls[resolved]
					if url == "" {
						url = "https://github.com/anomalyco/blood/blob/main/" + resolved
						if strings.HasSuffix(file, "/") {
							url = strings.Replace(url, "/blob/", "/tree/", 1)
						}
					}
					if has {
						url += "#" + frag
					}
					a.Destination = []byte(url)
				}
			}
		}
		return ast.WalkContinue, nil
	}))
	var b bytes.Buffer
	check(md.Renderer().Render(&b, src, doc))
	return template.HTML(b.String())
}
func main() {
	check(os.MkdirAll("dist", 0755))
	build("tr", "dist/", "", "en/")
	build("en", "dist/en/", "../", "../")
	check(os.WriteFile("dist/style.css", []byte(read("site/style.css")), 0644))
	check(os.WriteFile("dist/.nojekyll", nil, 0644))
	landscape()
}
func build(lang, out, assets, other string) {
	check(os.MkdirAll(out, 0755))
	groups := links(lang)
	urls := map[string]string{}
	var pages []page
	for _, g := range groups {
		for _, p := range g.Links {
			pages = append(pages, p)
			urls[p.File] = p.URL
		}
	}
	for _, dir := range []string{"docs", "examples"} {
		check(fs.WalkDir(os.DirFS("."), dir, func(file string, d fs.DirEntry, e error) error {
			if e != nil {
				return e
			}
			switch path.Ext(file) {
			case ".blood", ".c", ".sh", ".tsv", ".svg", ".png":
				if lang == "tr" {
					check(os.MkdirAll(path.Dir("dist/"+file), 0755))
					check(os.WriteFile("dist/"+file, []byte(read(file)), 0644))
				}
				urls[file] = assets + file
			}
			return nil
		}))
	}
	t := template.Must(template.ParseFiles("site/layout.html"))
	index := map[string]string{}
	for i, p := range pages {
		var prev, next page
		index[p.URL] = source(p, lang)
		if i > 0 {
			prev = pages[i-1]
		}
		if i+1 < len(pages) {
			next = pages[i+1]
		}
		var b bytes.Buffer
		check(t.Execute(&b, struct {
			page
			Groups              []section
			Prev, Next          page
			Content             template.HTML
			Lang, Assets, Other string
			EN, Examples        bool
		}{p, groups, prev, next, render(p, index[p.URL], urls), lang, assets, other + p.URL, lang == "en", strings.HasPrefix(p.File, "examples/")}))
		check(os.WriteFile(out+p.URL, b.Bytes(), 0644))
	}
	data, e := json.Marshal(index)
	check(e)
	check(os.WriteFile(out+"content.js", append([]byte("window.documents="), data...), 0644))
	fmt.Println(lang, len(pages), "pages")
}
