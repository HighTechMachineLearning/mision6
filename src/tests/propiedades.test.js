import { describe, expect, test } from 'vitest'
import { MAX } from '@/lib/numero'
import { calcularPropiedades } from '@/lib/propiedades'

describe('calcularPropiedades', () => {
    test('42: un compuesto sin propiedades opcionales', () => {
        expect(calcularPropiedades(42)).toEqual({
            numero: 42,
            tipo: 'compuesto',
            paridad: 'par',
            factorizacion: [
                { base: 2, exponente: 1 },
                { base: 3, exponente: 1 },
                { base: 7, exponente: 1 },
            ],
            perfecto: false,
            mersenne: null,
            factorial: [],
            potenciasPerfectas: [],
            combinatorios: [],
            triangular: null,
            cuadrado: null,
            pentagonal: null,
            cubo: null,
            anterior: 41,
            siguiente: 43,
        })
    })

    test('0: sin anterior, ni primo ni compuesto, sin factorización', () => {
        const propiedades = calcularPropiedades(0)
        expect(propiedades).toMatchObject({
            tipo: 'neutro',
            paridad: 'par',
            factorizacion: [],
            anterior: null,
            siguiente: 1,
            factorial: [],
            perfecto: false,
            mersenne: null,
            triangular: 0,
            cuadrado: 0,
            pentagonal: 0,
            cubo: 0,
        })
    })

    test('1: ni primo ni compuesto, 0! = 1!, figurado en las cuatro series', () => {
        expect(calcularPropiedades(1)).toMatchObject({
            tipo: 'neutro',
            paridad: 'impar',
            factorial: [0, 1],
            triangular: 1,
            cuadrado: 1,
            pentagonal: 1,
            cubo: 1,
            anterior: 0,
            siguiente: 2,
        })
    })

    test('6: perfecto, factorial, triangular y combinatorio', () => {
        expect(calcularPropiedades(6)).toMatchObject({
            tipo: 'compuesto',
            perfecto: true,
            mersenne: null,
            factorial: [3],
            triangular: 3,
            combinatorios: [{ a: 4, k: 2 }],
            potenciasPerfectas: [],
        })
    })

    test('7: primo de Mersenne que no es perfecto', () => {
        expect(calcularPropiedades(7)).toMatchObject({
            tipo: 'primo',
            paridad: 'impar',
            perfecto: false,
            mersenne: 3,
        })
    })

    test('64: varias potencias perfectas a la vez', () => {
        const { potenciasPerfectas, cuadrado, cubo } = calcularPropiedades(64)
        expect(potenciasPerfectas).toHaveLength(3)
        expect(cuadrado).toBe(8)
        expect(cubo).toBe(4)
    })

    test('MAX_SAFE_INTEGER: sin siguiente, no es Mersenne (compuesto) y se calcula entero', () => {
        const propiedades = calcularPropiedades(MAX)
        expect(propiedades.siguiente).toBeNull()
        expect(propiedades.anterior).toBe(MAX - 1)
        expect(propiedades.tipo).toBe('compuesto')
        expect(propiedades.mersenne).toBeNull()
        expect(propiedades.perfecto).toBe(false)
    })

    test('la paridad depende solo del último bit', () => {
        expect(calcularPropiedades(MAX).paridad).toBe('impar')
        expect(calcularPropiedades(MAX - 1).paridad).toBe('par')
    })
})
