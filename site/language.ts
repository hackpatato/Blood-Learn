const language = document.querySelector('#language') as HTMLAnchorElement
const preference = 'bloodlearn.language'
try {
    if (document.documentElement.lang === 'tr' && (location.pathname.endsWith('/') || location.pathname.endsWith('/index.html')) && !location.hash && localStorage.getItem(preference) === 'en') {
        location.replace(language.href)
    }
} catch {}
function syncLanguageLink() {
    const anchor = document.getElementById(location.hash.slice(1))
    // An English subsection may be folded into its parent in Turkish.
    if (anchor?.tagName === 'H3' && !/\.(blood|sh|c)$/.test(anchor.textContent!)) {
        const parent = Array.from(document.querySelectorAll('article h2')).reverse()
            .find(h => h.compareDocumentPosition(anchor) & Node.DOCUMENT_POSITION_FOLLOWING)
        language.hash = parent?.id || ''
    } else {
        language.hash = location.hash
    }
}
syncLanguageLink()
addEventListener('hashchange', syncLanguageLink)
language.addEventListener('click', () => {
    try { localStorage.setItem(preference, language.hreflang) } catch {}
})
