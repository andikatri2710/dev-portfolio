import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const lines = [
  'ANDIKA TRI HANDOYO',
  'Full Stack Developer  |  Jakarta',
  'andikatri2710@gmail.com',
  '',
  'PLACEHOLDER CV — replace this file with the real PDF.',
  'Path: public/cv/Andika-Tri-Handoyo-CV.pdf',
  '',
  'Open to full-time and freelance.',
  'Laravel, Vue.js, REST API, AI chatbot / omnichannel.',
]

function escapePdf(text) {
  return text.replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)')
}

const content = [
  'BT',
  '/F1 18 Tf',
  '50 740 Td',
  `(${escapePdf(lines[0])}) Tj`,
  '/F1 12 Tf',
]
for (const line of lines.slice(1)) {
  content.push('0 -22 Td')
  content.push(`(${escapePdf(line || ' ')}) Tj`)
}
content.push('ET')
const stream = content.join('\n')

const objects = [
  '<< /Type /Catalog /Pages 2 0 R >>',
  '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
  '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>',
  `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`,
  '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>',
]

let body = '%PDF-1.4\n'
const offsets = [0]
for (let i = 0; i < objects.length; i += 1) {
  offsets.push(body.length)
  body += `${i + 1} 0 obj\n${objects[i]}\nendobj\n`
}
const xrefStart = body.length
let xref = `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`
for (let i = 1; i <= objects.length; i += 1) {
  xref += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`
}
body += xref
body += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF\n`

const out = join(dirname(fileURLToPath(import.meta.url)), '..', 'public', 'cv', 'Andika-Tri-Handoyo-CV.pdf')
mkdirSync(dirname(out), { recursive: true })
writeFileSync(out, body)
console.log('wrote', out)
