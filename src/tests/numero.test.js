import { describe, expect, test } from 'vitest'
import { MAX, formatearNumero, parseNumero } from '@/lib/numero'

describe('parseNumero', () => {
    test.each([
        ['42', 42],
        ['0', 0],
        ['7', 7],
        ['007', 7],
        ['00', 0],
        ['2.4e+3', 2400],
        ['%37', 7], // "7" codificado en la URL
        ['0x10', 16], // literal de Number: se acepta, como decidimos en el diseño
        [String(MAX), MAX],
    ])('%s es un natural válido (%d)', (segmento, valor) => {
        expect(parseNumero(segmento)).toEqual({ tipo: 'ok', valor })
    })

    test('-0 se acepta como 0', () => {
        const resultado = parseNumero('-0')
        expect(resultado.tipo).toBe('ok')
        expect(String(resultado.valor)).toBe('0')
    })

    test.each([[''], [' '], ['%20'], ['%20%20']])('%j es una ruta vacía', (segmento) => {
        expect(parseNumero(segmento)).toEqual({ tipo: 'vacia' })
    })

    test.each([
        ['abc'],
        ['-5'],
        ['-Infinity'],
        ['3.5'],
        ['1e-2'],
        ['NaN'],
        ['1_000'],
        ['1 000'],
        ['12abc'],
        ['%E0%A4%A'], // codificación rota: decodeURIComponent lanza URIError
    ])('%s es mal formada', (segmento) => {
        expect(parseNumero(segmento)).toEqual({ tipo: 'mal-formada' })
    })

    test.each([
        [String(MAX + 1)],
        ['9007199254740993'],
        ['1e400'], // se desborda a Infinity
        ['Infinity'],
    ])('%s es demasiado grande', (segmento) => {
        expect(parseNumero(segmento)).toEqual({ tipo: 'demasiado-grande' })
    })
})

describe('formatearNumero', () => {
    test.each([
        [0, '0'],
        [42, '42'],
        [999999, '999999'], // seis cifras: no se agrupa
        [1000000, '1 000 000'], // siete cifras: se agrupa
        [1234567, '1 234 567'],
        [12345678, '12 345 678'],
        [MAX, '9 007 199 254 740 991'],
    ])('%d se muestra como %j', (numero, esperado) => {
        expect(formatearNumero(numero)).toBe(esperado)
    })
})
