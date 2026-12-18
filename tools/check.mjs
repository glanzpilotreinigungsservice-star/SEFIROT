import { readFileSync, readdirSync } from 'node:fs'
import { basename, join } from 'node:path'
import assert from 'node:assert/strict'

const notes = new Map()
const decoder = new TextDecoder('utf-8', { fatal: true })
function visit(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name)
    if (entry.isDirectory() && !entry.name.startsWith('.')) visit(path)
    if (!entry.isFile() || !entry.name.endsWith('.md')) continue
    const name = basename(path, '.md')
    const body = decoder.decode(readFileSync(path))
    assert.ok(body.startsWith('# '), path)
    assert.ok(!notes.has(name), 'Doppelter Name ' + name)
    const links = [...body.matchAll(/\[\[([^\]]+)\]\]/g)]
    notes.set(name, links.map(match => match[1].split(/[|#]/)[0] || name))
  }
}

JSON.parse(decoder.decode(readFileSync('knowledge/.obsidian/app.json')))
visit('knowledge')
const reached = new Set(['Dashboard'])
for (const name of reached) {
  assert.ok(notes.has(name), 'Fehlende Notiz ' + name)
  for (const target of notes.get(name)) {
    assert.ok(notes.has(target), name + ' verweist auf fehlendes Ziel ' + target)
    reached.add(target)
  }
}
for (const name of notes.keys()) assert.ok(reached.has(name), 'Verwaist ' + name)
console.log(reached.size + ' Notizen erreichbar, alle Wikilinks aufgelöst.')
