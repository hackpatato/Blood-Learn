import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync, existsSync } from 'node:fs'
import { Script, runInNewContext } from 'node:vm'

const read = name => readFileSync('dist/' + name, 'utf8')
const pages = readdirSync('dist').filter(n => n.endsWith('.html')).sort()
const base = 'https://example.org/BloodLearn/'
const headings = html => [...html.matchAll(/<h2 id="([^"]+)"/g)].map(m => m[1])

for (const lang of ['tr', 'en']) {
    const dir = lang === 'en' ? 'en/' : ''
    const other = lang === 'en' ? '' : 'en/'
    const window = {}
    runInNewContext(read(dir + 'content.js'), {window})

    test(lang + ' pages, other language and section links under a project path', () => {
        assert.ok(pages.includes('index.html'))
        assert.deepEqual(Object.keys(window.documents).sort(), pages)
        for (const page of pages) {
            const html = read(dir + page)
            assert.ok(html.includes('<html lang="' + lang + '">'))
            assert.equal(html.match(/aria-current="page"/g)?.length, 1)
            const toggle = html.match(/id="language" href="([^"]+)"/)[1]
            assert.equal(new URL(toggle, base + dir + page).href, base + other + page)
            assert.deepEqual(headings(html), headings(read(other + page)), page)
            for (const [,href] of html.matchAll(/(?:href|src)="([^"]*)"/g)) {
                if (/^https?:/.test(href)) continue
                const url = new URL(href, base + dir + page)
                assert.ok(url.href.startsWith(base), href)
                const file = url.pathname.slice('/BloodLearn/'.length)
                assert.ok(existsSync('dist/' + file), page + ' → ' + href)
                if (url.hash) assert.ok(read(file).includes('id="' + url.hash.slice(1) + '"'), page + ' → ' + href)
            }
        }
    })

    test(lang + ' search indexes localized headings and example sources', () => {
        new Script(read('app.js'))
        const search = {}
        runInNewContext(read('search.js'), search)
        const entries = pages.map(url => ({
            url, title: search.normalizeText(read(dir + url).match(/<title>(.*?) ·/)[1]),
            body: search.normalizeText(window.documents[url])
        }))
        const term = lang === 'en' ? 'concurrency' : 'eszamanlilik'
        assert.equal(search.searchEntries(entries, term)[0].url, 'docs-guide-concurrency.html')
        assert.equal(search.searchEntries(entries, 'fn above_mean')[0].url, 'examples-c-library-README.html')
        assert.ok(read(dir + 'examples-easyracer-README.html').includes('scenario15.blood</h3>'))
    })
}

test('one click preserves the section and remembers the language on the next visit', () => {
    const settings = new Map()
    const localStorage = {getItem:k => settings.get(k), setItem:(k,v) => settings.set(k,v)}
    function visit(lang, hash = '') {
        const link = {href: lang === 'tr' ? 'en/index.html' : '../index.html',
            hreflang: lang === 'tr' ? 'en' : 'tr', addEventListener(event,fn) {this[event] = fn}}
        const document = {documentElement:{lang}, querySelector:()=>link, getElementById:()=>null}
        const location = {hash, pathname:'/BloodLearn/', replace(url) {link.redirect = url}}
        runInNewContext(read('language.js'), {document,localStorage,location,addEventListener(){}})
        return link
    }
    const button = visit('tr','#ilk-programin')
    assert.equal(button.hash, '#ilk-programin')
    button.click()
    assert.equal(visit('tr').redirect,'en/index.html')
    visit('en').click()
    assert.equal(visit('tr').redirect,undefined)
})
