import TextoConNumeros from '../TextoConNumeros'

export default function Curiosidades({ datos }) {
    if (!datos || datos.length === 0) return null

    return (
        <section aria-labelledby="titulo-curiosidades" className="mt-8 border-t border-black/15 pt-6 dark:border-white/15">
            <h2 id="titulo-curiosidades" className="text-xl font-semibold">
                Datos curiosos
            </h2>
            <ul className="mt-3 list-disc space-y-2 pl-6">
                {datos.map((dato) => (
                    <li key={dato}>
                        <TextoConNumeros texto={dato} />
                    </li>
                ))}
            </ul>
        </section>
    )
}
