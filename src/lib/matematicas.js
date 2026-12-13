// Factorización por división por tentativa.
// Devuelve [{ base, exponente }] ordenado por base. Para 0 y 1 devuelve [].
export function factorizar(n) {
    const factores = []
    let resto = n
    let base = 2

    while (base * base <= resto) {
        let exponente = 0
        while (resto % base === 0) {
            resto /= base
            exponente++
        }
        if (exponente > 0) factores.push({ base, exponente })
        base += base === 2 ? 1 : 2
    }

    if (resto > 1) factores.push({ base: resto, exponente: 1 })
    return factores
}

// 'neutro' (0 y 1), 'primo' o 'compuesto'
export function tipo(n) {
    if (n < 2) return 'neutro'
    const factores = factorizar(n)
    return factores.length === 1 && factores[0].exponente === 1 ? 'primo' : 'compuesto'
}

// Busca k tal que f(k) === n, con f estrictamente creciente. Devuelve k o null.
// Usa BigInt para no perder precisión cerca de 2^53.
function buscarIndice(n, f) {
    const objetivo = BigInt(n)
    let bajo = 0n
    let alto = 2n ** 28n

    while (bajo <= alto) {
        const medio = (bajo + alto) / 2n
        const valor = f(medio)
        if (valor === objetivo) return Number(medio)
        if (valor < objetivo) bajo = medio + 1n
        else alto = medio - 1n
    }
    return null
}

export const triangular = (n) => buscarIndice(n, (k) => (k * (k + 1n)) / 2n)
export const cuadrado = (n) => buscarIndice(n, (k) => k * k)
export const pentagonal = (n) => buscarIndice(n, (k) => (k * (3n * k - 1n)) / 2n)
export const cubo = (n) => buscarIndice(n, (k) => k ** 3n)
