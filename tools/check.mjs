import { readFileSync, readdirSync } from 'node:fs'
import { basename, join } from 'node:path'
import assert from 'node:assert/strict'

const notes = new Map()
const headings = new Map()
const sources = new Map()
const references = new Set()
const urls = new Set()
const decoder = new TextDecoder('utf-8', { fatal: true })
function visit(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name)
    if (entry.isDirectory() && !entry.name.startsWith('.')) visit(path)
    if (!entry.isFile() || !entry.name.endsWith('.md')) continue
    const name = basename(path, '.md')
    const body = decoder.decode(readFileSync(path))
    const markdown = body.replace(/^---\r?\n[\s\S]*?\r?\n---\r?\n\s*/, '')
    assert.ok(markdown.startsWith('# '), path)
    assert.ok(!notes.has(name), 'Doppelter Name ' + name)
    headings.set(name, new Set([...markdown.matchAll(/^#+ (.+)$/gm)].map(m => m[1].trim())))
    const links = [...body.matchAll(/\[\[([^\]]+)\]\]/g)]
    notes.set(name, links.map(match => match[1].replace(/\\?\|.*$/, '').split('#')))
    for (const [, id, row] of markdown.matchAll(/^\| ([PFHGCDVSTX]\d{2}) \| (.+)$/gm)) {
      const link = row.match(/\]\((https?:\/\/[^\s]+?)\)(?=\s|$)/)
      assert.ok(link, 'Fehlende URL ' + id)
      const url = new URL(link[1]).href
      assert.ok(!sources.has(id), 'Doppelte ID ' + id)
      assert.ok(!urls.has(url), 'Doppelte Quelle ' + url)
      sources.set(id, name)
      urls.add(url)
    }
    const plain = markdown.replace(/https?:\/\/\S+/g, '')
    for (const [id] of plain.matchAll(/\b[PFHGCDVSTX]\d{2}\b/g)) references.add(id)
  }
}

JSON.parse(decoder.decode(readFileSync('knowledge/.obsidian/app.json')))
visit('knowledge')
const reached = new Set(['Dashboard'])
for (const name of reached) {
  assert.ok(notes.has(name), 'Fehlende Notiz ' + name)
  for (const [note, section] of notes.get(name)) {
    const target = note || name
    assert.ok(notes.has(target), name + ' verweist auf fehlendes Ziel ' + target)
    if (section) assert.ok(headings.get(target).has(section), target + ' ohne Abschnitt ' + section)
    reached.add(target)
  }
}
for (const name of notes.keys()) assert.ok(reached.has(name), 'Verwaist ' + name)
for (const id of references) assert.ok(sources.has(id), 'Unbekannte Quelle ' + id)
console.log(sources.size + ' eindeutige Quellen-IDs und URLs (lokale Prüfung).')
console.log(reached.size + ' Notizen erreichbar, alle Wikilinks aufgelöst.')
