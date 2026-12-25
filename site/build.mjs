import { stripTypeScriptTypes } from 'node:module'
import { readFileSync, writeFileSync } from 'node:fs'
for (const name of ['language', 'search', 'app']) {
    const js = stripTypeScriptTypes(readFileSync('site/' + name + '.ts', 'utf8'))
    writeFileSync('dist/' + name + '.js', js)
}
