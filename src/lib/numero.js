export const MAX = Number.MAX_SAFE_INTEGER

// Devuelve { tipo: 'ok', valor } o { tipo: 'vacia' | 'mal-formada' | 'demasiado-grande' }
export function parseNumero(segmento) {
    let texto
    try {
        texto = decodeURIComponent(segmento)
    } catch {
        return { tipo: 'mal-formada' }
    }

    if (texto.trim() === '') return { tipo: 'vacia' }

    const valor = Number(texto)
    if (Number.isNaN(valor)) return { tipo: 'mal-formada' }
    if (valor === Infinity) return { tipo: 'demasiado-grande' }
    if (!Number.isInteger(valor) || valor < 0) return { tipo: 'mal-formada' }
    if (valor > MAX) return { tipo: 'demasiado-grande' }

    return { tipo: 'ok', valor }
}

// 1234567 → "1 234 567". Con menos de siete cifras no se agrupa.
export function formatearNumero(numero) {
    const texto = String(numero)
    if (texto.length < 7) return texto
    return texto.replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
}
