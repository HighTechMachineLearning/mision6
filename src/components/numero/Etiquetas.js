export default function Etiquetas({ etiquetas }) {
    if (etiquetas.length === 0) return null

    return (
        <ul className="mb-4 flex flex-wrap justify-center gap-2">
            {etiquetas.map((etiqueta) => (
                <li
                    key={etiqueta}
                    className="rounded-full border border-oro px-3 py-0.5 text-sm font-semibold text-oro dark:border-oro-claro dark:text-oro-claro"
                >
                    {etiqueta}
                </li>
            ))}
        </ul>
    )
}
