import { notFound, redirect } from 'next/navigation'
import { parseNumero } from '../../lib/numero'
import { obtenerPropiedades } from '@/lib/servicios/numeros'
import Factorizacion from '@/components/numero/Factorizacion'
import NumeroGrande from '@/components/numero/NumeroGrande'
import PropiedadesBasicas from '@/components/numero/PropiedadesBasicas'
import Vecinos from '@/components/numero/Vecinos'
import PropiedadesOpcionales from '@/components/numero/PropiedadesOpcionales'

export default async function PaginaNumero({ params }) {
    const { numero: segmento } = await params
    const resultado = parseNumero(segmento)

    if (resultado.tipo === 'vacia') redirect('/')
    if (resultado.tipo !== 'ok') notFound()

    const { valor } = resultado
    if (String(valor) !== segmento) redirect(`/${valor}`)

    const propiedades = await obtenerPropiedades(valor)

    return (
        <>
            <Vecinos anterior={propiedades.anterior} siguiente={propiedades.siguiente}>
                <NumeroGrande numero={propiedades.numero} />
            </Vecinos>
            <Factorizacion numero={propiedades.numero} factores={propiedades.factorizacion} />
            <PropiedadesBasicas tipo={propiedades.tipo} paridad={propiedades.paridad} />
            <PropiedadesOpcionales propiedades={propiedades} />
        </>
    )
}
