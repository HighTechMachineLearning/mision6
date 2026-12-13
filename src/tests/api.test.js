import { describe, expect, test } from 'vitest'
import * as ruta from '@/app/api/numeros/[numero]/route.js'
import { MAX } from '@/lib/numero'

// Next entrega params como promesa; se reproduce igual.
async function pedir(segmento) {
    const peticion = new Request(`http://localhost/api/numeros/${segmento}`)
    const respuesta = await ruta.GET(peticion, { params: Promise.resolve({ numero: segmento }) })
    return { estado: respuesta.status, cuerpo: await respuesta.json() }
}

describe('GET /api/numeros/[numero]', () => {
    test('200 con las propiedades de un número válido', async () => {
        const { estado, cuerpo } = await pedir('42')
        expect(estado).toBe(200)
        expect(cuerpo).toMatchObject({ numero: 42, tipo: 'compuesto', anterior: 41, siguiente: 43 })
    })

    test('acepta formas no normalizadas y responde con el número normalizado', async () => {
        const { estado, cuerpo } = await pedir('007')
        expect(estado).toBe(200)
        expect(cuerpo.numero).toBe(7)
    })

    test('200 en los dos extremos: 0 y MAX_SAFE_INTEGER', async () => {
        expect((await pedir('0')).estado).toBe(200)
        const maximo = await pedir(String(MAX))
        expect(maximo.estado).toBe(200)
        expect(maximo.cuerpo.siguiente).toBeNull()
    })

    test.each([['abc'], ['-5'], ['3.5'], ['%20']])('400 con %j', async (segmento) => {
        const { estado, cuerpo } = await pedir(segmento)
        expect(estado).toBe(400)
        expect(cuerpo.error).toEqual(expect.any(String))
    })

    test.each([['9007199254740992'], ['1e400']])('422 con %s (demasiado grande)', async (segmento) => {
        const { estado, cuerpo } = await pedir(segmento)
        expect(estado).toBe(422)
        expect(cuerpo.error).toEqual(expect.any(String))
    })

    test('solo expone GET: el resto de métodos los rechaza Next con 405', () => {
        expect(Object.keys(ruta)).toEqual(['GET'])
    })
})
