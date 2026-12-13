import { MAX } from './numero'
import {
    combinatorios, cubo, cuadrado, factorial, factorizar, mersenne, pentagonal, perfecto, potenciasPerfectas, tipo, triangular,
} from './matematicas'

// Las propiedades opcionales de los commits 8 y 9 se añaden aquí.
export function calcularPropiedades(n) {
    const factores = factorizar(n)

    return {
        numero: n,
        tipo: tipo(n, factores),
        paridad: n % 2 === 0 ? 'par' : 'impar',
        factorizacion: factores,
        perfecto: perfecto(factores),
        mersenne: mersenne(n, factores),
        factorial: factorial(n),
        potenciasPerfectas: potenciasPerfectas(n),
        combinatorios: combinatorios(n),
        triangular: triangular(n),
        cuadrado: cuadrado(n),
        pentagonal: pentagonal(n),
        cubo: cubo(n),
        anterior: n > 0 ? n - 1 : null,
        siguiente: n < MAX ? n + 1 : null,
    }
}
