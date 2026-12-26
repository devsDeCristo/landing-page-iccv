/* Troca o Pix do site: confere o código copia e cola emitido pelo banco e regrava src/dados/doacao.js com o QR Code.
   Uso: npm run pix -- "código copia e cola" "Nome de quem recebe" */
import { readFileSync, writeFileSync } from 'node:fs'
import QRCode from 'qrcode'

const ARQUIVO = new URL('../src/dados/doacao.js', import.meta.url)
const [codigo, quem] = process.argv.slice(2)

/* Os quatro últimos caracteres do código Pix são um CRC-16 de tudo o que vem antes */
function crc(texto) {
  let c = 0xffff
  for (const b of Buffer.from(texto)) {
    c ^= b << 8
    for (let i = 0; i < 8; i++) c = (c & 0x8000 ? (c << 1) ^ 0x1021 : c << 1) & 0xffff
  }
  return c.toString(16).toUpperCase().padStart(4, '0')
}

if (!codigo || crc(codigo.slice(0, -4)) !== codigo.slice(-4)) {
  console.error('Código Pix ausente ou incompleto. Copie de novo do aplicativo do banco e coloque entre aspas.')
  process.exit(1)
}

const { modules } = QRCode.create(codigo, { errorCorrectionLevel: 'M' })
let desenho = ''
for (let y = 0; y < modules.size; y++)
  for (let x = 0; x < modules.size; x++) {
    let n = 0
    while (x + n < modules.size && modules.get(y, x + n)) n++
    if (!n) continue
    desenho += `M${x} ${y}h${n}v1h-${n}z`
    x += n
  }

let texto = readFileSync(ARQUIVO, 'utf8')
const grava = (nome, valor) => {
  texto = texto.replace(new RegExp(`(export const ${nome} =\\s*).*`), (_, antes) => antes + valor)
}
grava('PIX', JSON.stringify(codigo))
grava('QR_LADO', modules.size)
grava('QR', JSON.stringify(desenho))
if (quem) grava('QUEM_RECEBE', JSON.stringify(quem))
writeFileSync(ARQUIVO, texto)
console.log('Pix atualizado. Antes de publicar, abra a página e confira o QR Code com o aplicativo do banco.')
