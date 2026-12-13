export default function Loading() {
    return (
        <div role="status" className="animate-pulse">
            <span className="sr-only">Cargando número…</span>
            <div className="mx-auto h-24 w-64 rounded bg-black/10 dark:bg-white/10" />
            <div className="mx-auto mt-6 h-6 w-40 rounded bg-black/10 dark:bg-white/10" />
        </div>
    )
}
