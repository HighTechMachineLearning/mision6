import Link from 'next/link'

// Enlace con el efecto de la app: se agranda un poco y se pone dorado.
export default function Enlace({ className = '', ...resto }) {
    return (
        <Link
            className={`inline-block transition-transform duration-150 hover:text-acento motion-safe:hover:scale-110 ${className}`}
            {...resto}
        />
    )
}
