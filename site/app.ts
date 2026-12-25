const get = (selector: string): HTMLElement => document.querySelector(selector)!
const all = (selector: string) => Array.from(document.querySelectorAll<HTMLElement>(selector))
const english = document.documentElement.lang === 'en'
const theme = get('#theme')
function setTheme(light: boolean) {
    document.body.classList.toggle('light', light)
    theme.setAttribute('aria-pressed', String(light))
}
try { setTheme(localStorage.theme === 'light') } catch {}
theme.onclick = () => {
    setTheme(!document.body.classList.contains('light'))
    try { localStorage.theme = document.body.classList.contains('light') ? 'light' : 'dark' } catch {}
}

const sidebar = get('aside')
const menu = get('#menu')
function toggleMenu(open: boolean) {
    sidebar.classList.toggle('open', open)
    menu.setAttribute('aria-expanded', String(open))
}
menu.onclick = () => toggleMenu(!sidebar.classList.contains('open'))
document.addEventListener('click', e => {
    if (!(e.target as Element).closest('aside,#menu')) toggleMenu(false)
})
const current = get('[aria-current]')
if (current.offsetTop > innerHeight - 120) sidebar.scrollTop = current.offsetTop - 140

const dialog = get('dialog') as HTMLDialogElement
const input = get('input') as HTMLInputElement
const results = get('#results')
const docs = (window as unknown as { documents: Record<string,string> }).documents
const entries = all('aside a').map(a => {
    const url = a.getAttribute('href')!
    const label = a.textContent!.trim()
    return { url, label, title: normalizeText(label), body: normalizeText(docs[url]) }
})
function filter() {
    results.replaceChildren()
    const query = normalizeText(input.value.trim())
    const hits = searchEntries(entries, query)
    for (const p of hits) {
        const link = document.createElement('a')
        link.href = p.url
        link.textContent = p.label
        const pos = p.body.indexOf(query)
        if (query && pos >= 0) {
            const snippet = document.createElement('small')
            snippet.textContent = docs[p.url].slice(Math.max(0,pos-32),pos+72)
            link.append(snippet)
        }
        results.append(link)
    }
    if (!hits.length) results.textContent = english ? 'No matching documents.' : 'Eşleşen belge bulunamadı.'
    results.scrollTop = 0
}
input.oninput = filter
get('#search').onclick = () => {
    input.value = ''
    filter()
    dialog.showModal()
    input.focus()
}
dialog.onclick = e => { if (e.target === dialog) dialog.close() }
document.addEventListener('keydown', e => {
    if (e.key === 'Escape') toggleMenu(false)
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        get('#search').click()
    }
    if (dialog.open && e.target === input && e.key === 'Enter') {
        e.preventDefault()
        results.querySelector('a')?.click()
    }
})

const headings = all('article h2, article h3').filter(h => h.tagName === 'H2' || /\.(blood|sh|c)$/.test(h.textContent!))
if (!headings.length) get('#toc').hidden = true
const toc = headings.map(h => {
    const a = document.createElement('a')
    a.textContent = h.textContent
    a.href = '#' + h.id
    get('#toc div').append(a)
    return a
})
function update() {
    let active = 0
    headings.forEach((h,i) => { if (h.getBoundingClientRect().top <= 130) active = i })
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 2) active = toc.length-1
    toc.forEach((a,i) => a.classList.toggle('selected', i === active))
}
addEventListener('scroll', update, { passive:true })
update()

function highlight(code: HTMLElement, raw: string) {
    const pattern = /(\/\/[^\n]*|"(?:\\.|[^"\\])*"|\b(?:pub|fn|namespace|let|if|else|return|test|assert|for|in|match|struct|enum|mut|move|needs|fails|provide|try|catch|fail|extern|service)\b|\b(?:[A-Z]\w*|u64|str|bool|f64|\d+)\b|\b\w+(?=\())/g
    code.replaceChildren()
    raw.split(pattern).forEach((token,i) => {
        if (i%2 === 0) return code.append(token)
        const span = document.createElement('span')
        span.className = token.startsWith('/') ? 'comment' : token.startsWith('"') ? 'string' :
            /^[A-Z0-9]|^(u64|str|bool|f64)$/.test(token) ? 'type' :
            /^(main|write_out)$/.test(token) ? 'func' : 'keyword'
        span.textContent = token
        code.append(span)
    })
}
for (const code of all('pre > code')) {
    const pre = code.parentElement!
    const raw = code.textContent!.replace(/\n$/, '')
    const lang = code.className.replace('language-', '')
    const label = lang === 'blood' ? (current.getAttribute('href') === 'index.html' ? 'hello.blood' : 'Blood') : lang === 'sh' ? 'Terminal' : lang || (english ? 'Text' : 'Metin')
    const bar = document.createElement('div')
    bar.className = 'codebar'
    bar.innerHTML = '<svg class="icon"><use href="#i-code"/></svg>'
    bar.append(label)
    const copy = document.createElement('button')
    copy.setAttribute('aria-label',english ? 'Copy code' : 'Kodu kopyala')
    const icon = '<svg class="icon"><use href="#i-copy"/></svg>'
    copy.innerHTML = icon
    copy.onclick = async () => {
        try {
            await navigator.clipboard.writeText(raw)
            copy.textContent = english ? 'Copied' : 'Kopyalandı'
        } catch {
            window.getSelection()?.selectAllChildren(code)
            copy.textContent = 'Ctrl+C'
        }
        setTimeout(() => copy.innerHTML = icon,1800)
    }
    bar.append(copy)
    pre.before(bar)
    if (lang === 'blood') highlight(code,raw)
}
