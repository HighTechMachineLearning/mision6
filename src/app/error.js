'use client'

import Boton from '@/components/Boton'

export default function ErrorPagina({ reset }) {
    return (
        <main className="mx-auto max-w-xl px-4 py-16 text-center">
            <h1 className="text-3xl font-bold">Algo ha salido mal</h1>
            <p className="mt-4">No hemos podido cargar esta página.</p>
            <Boton onClick={reset} className="mt-6 px-4 py-2">
                Reintentar
            </Boton>
        </main>
    )
}
