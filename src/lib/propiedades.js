import { MAX } from './numero'
import { cubo, cuadrado, factorizar, pentagonal, tipo, triangular } from './matematicas'

// Versión básica. Las propiedades opcionales se añaden en los commits 6 a 9.
export function calcularPropiedades(n) {
    return {
        numero: n,
        tipo: tipo(n),
        paridad: n % 2 === 0 ? 'par' : 'impar',
        factorizacion: factorizar(n),
        triangular: triangular(n),
        cuadrado: cuadrado(n),
        pentagonal: pentagonal(n),
        cubo: cubo(n),
        anterior: n > 0 ? n - 1 : null,
        siguiente: n < MAX ? n + 1 : null,
    }
}
