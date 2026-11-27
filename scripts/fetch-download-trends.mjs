/**
 * Pull cumulative download trends from the RoboCOIN / HumanCOIN stats APIs
 * and write a small static JSON file consumed by the Impact section.
 *
 * Run with: pnpm downloads:sync
 */
import { writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const SOURCES = [
  {
    name: 'RoboCOIN',
    color: 'blue',
    endpoint: 'http://62.234.81.53:8000/api/v1/downloads/trend?days=365',
  },
  {
    name: 'HumanCOIN',
    color: 'teal',
    endpoint: 'http://62.234.81.53:8100/api/v1/downloads/trend?days=365',
  },
]

const MONTHS = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC']

function compact(n) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(2)}M`
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`
  return String(n)
}

function dateLabel(iso) {
  const [, month, day] = iso.split('-')
  return `${MONTHS[Number(month) - 1]} ${day}`
}

function monthTag(iso) {
  const [year, month] = iso.split('-')
  return `${MONTHS[Number(month) - 1]} ${year}`
}

async function fetchTrend(source) {
  const response = await fetch(source.endpoint, { signal: AbortSignal.timeout(20_000) })
  if (!response.ok) throw new Error(`${source.name}: HTTP ${response.status}`)
  const payload = await response.json()
  if (payload.code !== 0) throw new Error(`${source.name}: ${payload.message}`)

  const { series, latest } = payload.data
  const byDate = new Map()
  for (const points of Object.values(series)) {
    for (const point of points) {
      byDate.set(point.date, (byDate.get(point.date) ?? 0) + point.downloads)
    }
  }

  const rows = [...byDate.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, downloads]) => ({ date, downloads }))

  if (!rows.length) throw new Error(`${source.name}: empty series`)

  // The stats APIs occasionally correct a cumulative counter downward. A
  // cumulative download curve should never move backwards, so carry the
  // running maximum forward instead of drawing the raw dips.
  let runningMax = 0
  const points = rows.map((row) => {
    runningMax = Math.max(runningMax, row.downloads)
    return Number((runningMax / 1_000_000).toFixed(6))
  })
  const total = Math.max(runningMax, latest.reduce((sum, item) => sum + item.downloads, 0))
  const notes = latest
    .map((item) => `${compact(item.downloads)} ${item.source === 'huggingface' ? 'HF' : 'MS'}`)
    .join(' · ')

  return {
    name: source.name,
    value: compact(total),
    note: notes,
    tag: monthTag(rows.at(-1).date),
    points,
    labels: [dateLabel(rows[0].date), dateLabel(rows.at(-1).date)],
    color: source.color,
    seriesStart: rows[0].date,
    seriesEnd: rows.at(-1).date,
    series: rows,
  }
}

const results = []
for (const source of SOURCES) results.push(await fetchTrend(source))
const output = results.map(({ seriesStart, seriesEnd, series, ...trend }) => trend)

const target = resolve(ROOT, 'src/data/download-trends.json')
await writeFile(target, `${JSON.stringify(output, null, 2)}\n`, 'utf8')
console.log(`wrote ${target}`)
for (const item of output) console.log(`${item.name}: ${item.value} · ${item.note} · ${item.points.length} points`)
