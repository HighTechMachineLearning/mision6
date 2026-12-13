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
