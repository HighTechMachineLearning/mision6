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

// 'neutro' (0 y 1), 'primo' o 'compuesto'.
// Acepta los factores ya calculados para no repetir la factorización.
export function tipo(n, factores = factorizar(n)) {
    if (n < 2) return 'neutro'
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

// Euclides-Euler: los pares perfectos son 2^e × q, con q = 2^(e+1) − 1 primo.
export function perfecto(factores) {
    if (factores.length !== 2) return false
    const [{ base: baseDos, exponente }, { base: q, exponente: exponenteQ }] = factores
    return baseDos === 2 && exponenteQ === 1 && q === 2 ** (exponente + 1) - 1
}

// Si n es primo y n + 1 es potencia de 2, devuelve p tal que n = 2^p − 1. Si no, null.
// Usa BigInt porque Math.log2 podría dar enteros falsos cerca de 2^53.
export function mersenne(n, factores) {
    if (tipo(n, factores) !== 'primo') return null
    const siguiente = BigInt(n) + 1n
    if ((siguiente & (siguiente - 1n)) !== 0n) return null
    return siguiente.toString(2).length - 1
}

// Todos los k tales que k! === n. 1 → [0, 1], 0 → [], 6 → [3].
export function factorial(n) {
    if (n === 1) return [0, 1]
    let producto = 1
    let k = 1
    while (producto < n) {
        k++
        producto *= k
    }
    return producto === n ? [k] : []
}

// Todas las formas n = base^exponente con base ≥ 2 y exponente ≥ 2, ordenadas por exponente.
// 64 → [{8,2}, {4,3}, {2,6}]. Para n < 4 devuelve [].
export function potenciasPerfectas(n) {
    if (n < 4) return []
    const objetivo = BigInt(n)
    const formas = []
    const maxExponente = Math.floor(Math.log2(n))

    for (let exponente = 2; exponente <= maxExponente; exponente++) {
        const aproximada = Math.round(n ** (1 / exponente))
        // La raíz en coma flotante puede fallar por 1: se comprueba con BigInt.
        for (const base of [aproximada - 1, aproximada, aproximada + 1]) {
            if (base >= 2 && BigInt(base) ** BigInt(exponente) === objetivo) {
                formas.push({ base, exponente })
            }
        }
    }
    return formas
}

// C(a, k) con BigInt. Se corta en cuanto el resultado supera el límite, para no calcular de más.
// Cada paso es exacto: resultado pasa de C(a-k+i-1, i-1) a C(a-k+i, i).
function combinacion(a, k, limite) {
    let resultado = 1n
    for (let i = 1n; i <= k; i++) {
        resultado = (resultado * (a - k + i)) / i
        if (resultado > limite) return resultado
    }
    return resultado
}

// Todas las formas n = C(a, k) con 2 ≤ k ≤ a/2, ordenadas por k.
// 120 → [{a:16,k:2}, {a:10,k:3}]. Para n < 6 devuelve [].
export function combinatorios(n) {
    const objetivo = BigInt(n)
    const formas = []

    // C(2k, k) es el menor valor posible con ese k, y crece con k.
    for (let k = 2n; combinacion(2n * k, k, objetivo) <= objetivo; k++) {
        // Para k fijo, C(a, k) crece con a (a ≥ 2k): búsqueda binaria.
        let bajo = 2n * k
        let alto = objetivo
        while (bajo <= alto) {
            const medio = (bajo + alto) / 2n
            const valor = combinacion(medio, k, objetivo)
            if (valor === objetivo) {
                formas.push({ a: Number(medio), k: Number(k) })
                break
            }
            if (valor < objetivo) bajo = medio + 1n
            else alto = medio - 1n
        }
    }
    return formas
}
