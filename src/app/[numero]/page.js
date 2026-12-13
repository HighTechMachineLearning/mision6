import { notFound, redirect } from 'next/navigation'
import { parseNumero } from '../../lib/numero'

export default async function PaginaNumero({ params }) {
    const { numero: segmento } = await params
    const resultado = parseNumero(segmento)

    if (resultado.tipo === 'vacia') redirect('/')
    if (resultado.tipo !== 'ok') notFound()

    const { valor } = resultado
    if (String(valor) !== segmento) redirect(`/${valor}`)

    return (
        <h1 className="text-center text-8xl font-bold">{valor}</h1>
    )
}
