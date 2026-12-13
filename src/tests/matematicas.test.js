import { describe, expect, test } from 'vitest'
import { MAX } from '@/lib/numero'
import {
    combinatorios,
    cuadrado,
    cubo,
    factorial,
    factorizar,
    mersenne,
    pentagonal,
    perfecto,
    potenciasPerfectas,
    tipo,
    triangular,
} from '@/lib/matematicas'

// 2^27 − 1 es el mayor índice triangular que cabe en MAX_SAFE_INTEGER; T(2^27 − 1) = 2^53 − 2^26.
const TRIANGULAR_GRANDE = 9007199187632128
const CUADRADO_GRANDE = 9007199136250225 // 94906265²
const CUBO_GRANDE = 2251799813685248 // 131072³ = 2^51

describe('factorizar', () => {
    test.each([
        [0, []],
        [1, []],
        [2, [{ base: 2, exponente: 1 }]],
        [49, [{ base: 7, exponente: 2 }]],
        [97, [{ base: 97, exponente: 1 }]],
        [1024, [{ base: 2, exponente: 10 }]],
        [
            72,
            [
                { base: 2, exponente: 3 },
                { base: 3, exponente: 2 },
            ],
        ],
        [
            360,
            [
                { base: 2, exponente: 3 },
                { base: 3, exponente: 2 },
                { base: 5, exponente: 1 },
            ],
        ],
    ])('factorizar(%d)', (n, esperado) => {
        expect(factorizar(n)).toEqual(esperado)
    })

    test('un primo grande tiene un único factor, él mismo', () => {
        expect(factorizar(2147483647)).toEqual([{ base: 2147483647, exponente: 1 }])
    })

    test('el producto de los factores devuelve el número, también en MAX_SAFE_INTEGER', () => {
        const factores = factorizar(MAX)
        const producto = factores.reduce((acumulado, { base, exponente }) => acumulado * base ** exponente, 1)
        expect(producto).toBe(MAX)
        expect(factores.length).toBeGreaterThan(1)
    })
})

describe('tipo', () => {
    test.each([
        [0, 'neutro'],
        [1, 'neutro'],
        [2, 'primo'],
        [3, 'primo'],
        [97, 'primo'],
        [2147483647, 'primo'],
        [4, 'compuesto'],
        [9, 'compuesto'],
        [91, 'compuesto'], // 7 × 13
        [MAX, 'compuesto'],
    ])('tipo(%d) es %s', (n, esperado) => {
        expect(tipo(n)).toBe(esperado)
    })
})

describe('figurados', () => {
    test.each([
        [0, 0],
        [1, 1],
        [3, 2],
        [6, 3],
        [10, 4],
        [2, null],
        [4, null],
        [TRIANGULAR_GRANDE, 134217727],
        [TRIANGULAR_GRANDE + 1, null],
    ])('triangular(%d) = %s', (n, esperado) => {
        expect(triangular(n)).toBe(esperado)
    })

    test.each([
        [0, 0],
        [1, 1],
        [4, 2],
        [144, 12],
        [2, null],
        [143, null],
        [CUADRADO_GRANDE, 94906265],
        [CUADRADO_GRANDE + 1, null],
    ])('cuadrado(%d) = %s', (n, esperado) => {
        expect(cuadrado(n)).toBe(esperado)
    })

    test.each([
        [0, 0],
        [1, 1],
        [5, 2],
        [12, 3],
        [22, 4],
        [35, 5],
        [2, null],
        [36, null],
    ])('pentagonal(%d) = %s', (n, esperado) => {
        expect(pentagonal(n)).toBe(esperado)
    })

    test.each([
        [0, 0],
        [1, 1],
        [8, 2],
        [27, 3],
        [9, null],
        [CUBO_GRANDE, 131072],
        [CUBO_GRANDE - 1, null],
    ])('cubo(%d) = %s', (n, esperado) => {
        expect(cubo(n)).toBe(esperado)
    })
})

describe('perfecto', () => {
    const esPerfecto = (n) => perfecto(factorizar(n))

    test.each([6, 28, 496, 8128, 33550336, 8589869056])('%d es perfecto', (n) => {
        expect(esPerfecto(n)).toBe(true)
    })

    test.each([0, 1, 2, 4, 10, 12, 30, 120, MAX])('%d no es perfecto', (n) => {
        expect(esPerfecto(n)).toBe(false)
    })
})

describe('mersenne', () => {
    const exponenteMersenne = (n) => mersenne(n, factorizar(n))

    test.each([
        [3, 2],
        [7, 3],
        [31, 5],
        [127, 7],
        [131071, 17],
        [2147483647, 31],
    ])('%d es el primo de Mersenne 2^%d − 1', (n, p) => {
        expect(exponenteMersenne(n)).toBe(p)
    })

    test.each([
        [0, 'neutro'],
        [1, 'neutro'],
        [2, 'primo, pero 2 + 1 no es potencia de 2'],
        [5, 'primo, pero 5 + 1 no es potencia de 2'],
        [15, '2^4 − 1, pero compuesto'],
        [63, '2^6 − 1, pero compuesto'],
        [MAX, '2^53 − 1, pero compuesto'],
    ])('%d no es de Mersenne (%s)', (n) => {
        expect(exponenteMersenne(n)).toBeNull()
    })
})

describe('factorial', () => {
    test.each([
        [0, []],
        [1, [0, 1]],
        [2, [2]],
        [6, [3]],
        [24, [4]],
        [120, [5]],
        [720, [6]],
        [3, []],
        [121, []],
        [6402373705728000, [18]], // 18!, el mayor que cabe en MAX_SAFE_INTEGER
        [MAX, []],
    ])('factorial(%d)', (n, esperado) => {
        expect(factorial(n)).toEqual(esperado)
    })
})

describe('potenciasPerfectas', () => {
    test.each([[0], [1], [2], [3], [7], [97], [MAX]])('%d no es potencia perfecta', (n) => {
        expect(potenciasPerfectas(n)).toEqual([])
    })

    test.each([
        [4, [{ base: 2, exponente: 2 }]],
        [8, [{ base: 2, exponente: 3 }]],
        [9, [{ base: 3, exponente: 2 }]],
        [
            16,
            [
                { base: 4, exponente: 2 },
                { base: 2, exponente: 4 },
            ],
        ],
        [
            64,
            [
                { base: 8, exponente: 2 },
                { base: 4, exponente: 3 },
                { base: 2, exponente: 6 },
            ],
        ],
        [
            1024,
            [
                { base: 32, exponente: 2 },
                { base: 4, exponente: 5 },
                { base: 2, exponente: 10 },
            ],
        ],
        [52521875, [{ base: 35, exponente: 5 }]], // el ejemplo del enunciado
    ])('potenciasPerfectas(%d)', (n, esperado) => {
        expect(potenciasPerfectas(n)).toEqual(esperado)
    })

    test('2^52 tiene una forma por cada divisor de 52 mayor que 1', () => {
        const formas = potenciasPerfectas(2 ** 52)
        expect(formas.map(({ exponente }) => exponente)).toEqual([2, 4, 13, 26, 52])
        expect(formas.at(-1)).toEqual({ base: 2, exponente: 52 })
    })

    test('8 y 9 son consecutivos y ambos son potencias perfectas', () => {
        expect(potenciasPerfectas(8)).not.toEqual([])
        expect(potenciasPerfectas(9)).not.toEqual([])
    })
})

describe('combinatorios', () => {
    test.each([[0], [1], [2], [3], [4], [5], [7], [97]])('%d no tiene formas C(a, k) con k ≥ 2', (n) => {
        expect(combinatorios(n)).toEqual([])
    })

    test.each([
        [6, [{ a: 4, k: 2 }]],
        [10, [{ a: 5, k: 2 }]],
        [15, [{ a: 6, k: 2 }]],
        [20, [{ a: 6, k: 3 }]],
        [70, [{ a: 8, k: 4 }]],
        [
            120,
            [
                { a: 16, k: 2 },
                { a: 10, k: 3 },
            ],
        ],
        [
            3003,
            [
                { a: 78, k: 2 },
                { a: 15, k: 5 },
                { a: 14, k: 6 },
            ],
        ],
    ])('combinatorios(%d)', (n, esperado) => {
        expect(combinatorios(n)).toEqual(esperado)
    })

    test('un triangular enorme es C(a, 2) sin perder precisión', () => {
        expect(combinatorios(TRIANGULAR_GRANDE)).toContainEqual({ a: 134217728, k: 2 })
    })

    test('nunca devuelve la forma simétrica C(a, a − k)', () => {
        for (const { a, k } of combinatorios(3003)) {
            expect(k).toBeLessThanOrEqual(a / 2)
        }
    })
})
