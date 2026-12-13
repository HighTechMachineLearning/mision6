import Link from 'next/link'
import { formatearNumero } from '@/lib/numero'

// Todo número que se muestre en la app pasa por aquí.
export default function NumeroLink({ numero, className = '', ...resto }) {
    return (
        <Link
            href={`/${numero}`}
            className={`inline-block transition-transform duration-150 hover:text-oro motion-safe:hover:scale-110 dark:hover:text-oro-claro ${className}`}
            {...resto}
        >
            {formatearNumero(numero)}
        </Link>
    )
}
