const fs = require('node:fs')
const path = require('node:path')

const read = (name, encoding = 'utf8') =>
  fs.readFileSync(path.join(__dirname, name), encoding)

const output = path.join(__dirname, 'index.html')
const licenses = read('FONT-LICENSES.txt').replaceAll('--', '—')
const page = read('player.html')
  .replace(/\r?\nFILM\r?\n/, () => '\n' + read('film.js') + '\n')
  .replace('UIFONT', () => read('ui.woff', 'base64'))
  .replace('AUDIO', () => read('mix.mp3', 'base64'))

if (!page.includes('function frame(') || /\b(UIFONT|AUDIO|FILM)\b/.test(page)) {
  throw new Error('Missing animation or unresolved template placeholder')
}

const script = page.split('<script>')[1].split('</script>')[0]
new Function(script) // Check syntax without executing browser code.
fs.writeFileSync(output, page + '\n<!-- ' + licenses + ' -->')
console.log('Built ' + output)
