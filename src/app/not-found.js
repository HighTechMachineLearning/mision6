'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { MAX, formatearNumero, parseNumero } from '@/lib/numero'
import Enlace from '@/components/Enlace'

export default function NotFound() {
    const ruta = usePathname()
    const primerSegmento = ruta.split('/')[1] ?? ''
    const { tipo } = parseNumero(primerSegmento)
    const esDemasiadoGrande = tipo === 'demasiado-grande'

    return (
        <main className="mx-auto max-w-xl px-4 py-16 text-center">
            <h1 className="text-3xl font-bold">
                {esDemasiadoGrande ? 'Número demasiado grande' : 'Dirección no válida'}
            </h1>
            <p className="mt-4">
                {esDemasiadoGrande
                    ? `El mayor número que acepta esta aplicación es ${formatearNumero(MAX)}.`
                    : 'La dirección no corresponde a un número natural ni a una página de esta aplicación.'}
            </p>
            <Enlace href="/" className="mt-6">
                Volver al inicio
            </Enlace>
        </main>
    )
}
