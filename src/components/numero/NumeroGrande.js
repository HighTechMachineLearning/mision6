import { formatearNumero } from '@/lib/numero'

export default function NumeroGrande({ numero, especial = false }) {
    const color = especial ? 'text-oro dark:text-oro-claro' : ''
    return (
        <h1 className={`text-center text-5xl font-bold sm:text-8xl ${color}`}>{formatearNumero(numero)}</h1>
    )
}
