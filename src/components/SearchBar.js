'use client'

import { useId, useState } from 'react'
import { useRouter } from 'next/navigation'

export default function SearchBar() {
    const [texto, setTexto] = useState('')
    const router = useRouter()
    const id = useId()

    function manejarCambio(evento) {
        setTexto(evento.target.value.replace(/[^\d ]/g, ''))
    }

    function manejarEnvio(evento) {
        evento.preventDefault()
        const digitos = texto.replaceAll(' ', '')
        if (digitos === '') return
        router.push(`/${digitos}`)
    }

    return (
        <form role="search" onSubmit={manejarEnvio} className="w-full">
            <label htmlFor={id} className="sr-only">
                Buscar un número
            </label>
            <input
                id={id}
                type="text"
                inputMode="numeric"
                autoComplete="off"
                placeholder="Buscar número…"
                value={texto}
                onChange={manejarCambio}
                className="w-full rounded-md border border-current/30 bg-transparent px-3 py-1.5 text-center focus-visible:border-acento"
            />
        </form>
    )
}
