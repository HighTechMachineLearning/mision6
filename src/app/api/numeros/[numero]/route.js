import { parseNumero } from '@/lib/numero'
import { calcularPropiedades } from '@/lib/propiedades'

export async function GET(_request, { params }) {
    const { numero } = await params
    const resultado = parseNumero(numero)

    if (resultado.tipo === 'vacia' || resultado.tipo === 'mal-formada') {
        return Response.json({ error: 'El valor no es un número natural.' }, { status: 400 })
    }
    if (resultado.tipo === 'demasiado-grande') {
        return Response.json({ error: 'El número supera el máximo admitido.' }, { status: 422 })
    }

    return Response.json(calcularPropiedades(resultado.valor))
}
