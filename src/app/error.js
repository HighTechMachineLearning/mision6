'use client'

export default function ErrorPagina({ reset }) {
    return (
        <main className="mx-auto max-w-xl px-4 py-16 text-center">
            <h1 className="text-3xl font-bold">Algo ha salido mal</h1>
            <p className="mt-4">No hemos podido cargar esta página.</p>
            <button
                type="button"
                onClick={reset}
                className="mt-6 rounded-md border border-black/30 px-4 py-2 hover:border-oro hover:text-oro dark:border-white/30 dark:hover:border-oro-claro dark:hover:text-oro-claro"
            >
                Reintentar
            </button>
        </main>
    )
}
