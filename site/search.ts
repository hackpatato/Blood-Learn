type Entry = { url: string, label: string, title: string, body: string }

function normalizeText(s: string) {
    return s.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replaceAll('ı', 'i')
}

function searchEntries(entries: Entry[], query: string) {
    const hits = entries.filter(p => p.title.includes(query) || p.body.includes(query))
    return hits.sort((a,b) => Number(b.title.includes(query)) - Number(a.title.includes(query)))
}
