import { notFound, redirect } from 'next/navigation'
import { parseNumero } from '../../lib/numero'
import { obtenerPropiedades } from '@/lib/servicios/numeros'
import Factorizacion from '@/components/numero/Factorizacion'
import NumeroGrande from '@/components/numero/NumeroGrande'
import PropiedadesBasicas from '@/components/numero/PropiedadesBasicas'
import Vecinos from '@/components/numero/Vecinos'
import PropiedadesOpcionales from '@/components/numero/PropiedadesOpcionales'
import especiales from '@/data/especiales.json'
import Curiosidades from '@/components/numero/Curiosidades'
import Etiquetas from '@/components/numero/Etiquetas'

export default async function PaginaNumero({ params }) {
    const { numero: segmento } = await params
    const resultado = parseNumero(segmento)

    if (resultado.tipo === 'vacia') redirect('/')
    if (resultado.tipo !== 'ok') notFound()

    const { valor } = resultado
    if (String(valor) !== segmento) redirect(`/${valor}`)

    const propiedades = await obtenerPropiedades(valor)
    const datos = especiales[valor]
    const etiquetas = [
        datos && 'Especial',
        propiedades.perfecto && 'Perfecto',
        Number.isInteger(propiedades.mersenne) && 'Primo de Mersenne',
    ].filter(Boolean)
    const esEspecial = etiquetas.length > 0

    return (
        <>
            <div
                className={
                    esEspecial
                        ? 'rounded-xl border border-oro p-6 shadow-lg shadow-oro/30 dark:border-oro-claro dark:shadow-oro-claro/30'
                        : ''
                }
            >
                <Etiquetas etiquetas={etiquetas} />
                <Vecinos anterior={propiedades.anterior} siguiente={propiedades.siguiente}>
                    <NumeroGrande numero={propiedades.numero} especial={esEspecial} />
                </Vecinos>
                <Factorizacion numero={propiedades.numero} factores={propiedades.factorizacion} />
            </div>
            <PropiedadesBasicas tipo={propiedades.tipo} paridad={propiedades.paridad} />
            <PropiedadesOpcionales propiedades={propiedades} />
            <Curiosidades datos={datos} />
        </>
    )
}
