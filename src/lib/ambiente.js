/* Verdadeiro para quem pediu menos movimento no aparelho: as animações mostram só o quadro final */
export const calmo = !import.meta.env.SSR && window.matchMedia('(prefers-reduced-motion: reduce)').matches

/* Copia um texto. Devolve true quando deu certo, mesmo em navegadores sem a API de área de transferência */
export async function copia(texto, dentroDe = document.body) {
  try {
    await navigator.clipboard.writeText(texto)
    return true
  } catch {
    const campo = document.createElement('textarea')
    campo.value = texto
    campo.style.cssText = 'position:fixed;opacity:0'
    dentroDe.append(campo)
    campo.select()
    let certo
    try {
      certo = document.execCommand('copy')
    } catch {
      certo = false
    }
    campo.remove()
    return certo
  }
}

/* Salva um arquivo gerado no próprio navegador */
export function baixaArquivo(conteudo, nome, tipo) {
  const endereco = URL.createObjectURL(conteudo instanceof Blob ? conteudo : new Blob([conteudo], { type: tipo }))
  const link = document.createElement('a')
  link.href = endereco
  link.download = nome
  link.click()
  setTimeout(() => URL.revokeObjectURL(endereco), 20000)
}
