import { formatearNumero } from '@/lib/numero'

export default function NumeroGrande({ numero }) {
    return (
        <h1 className="text-center text-5xl font-bold sm:text-8xl">{formatearNumero(numero)}</h1>
    )
}
