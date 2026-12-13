import NumeroLink from '../NumeroLink'

// Cada propiedad figurada: clave en el API, etiqueta y cómo se escribe con su índice k.
const FIGURADOS = [
    { clave: 'triangular', etiqueta: 'Triangular', escribir: (k) => <>T<sub>{k}</sub></> },
    { clave: 'cuadrado', etiqueta: 'Cuadrado', escribir: (k) => <>{k}<sup>2</sup></> },
    { clave: 'pentagonal', etiqueta: 'Pentagonal', escribir: (k) => <>P<sub>{k}</sub></> },
    { clave: 'cubo', etiqueta: 'Cubo', escribir: (k) => <>{k}<sup>3</sup></> },
]

export default function PropiedadesOpcionales({ propiedades }) {
    const presentes = FIGURADOS.filter(({ clave }) => propiedades[clave] !== null)
    if (presentes.length === 0) return null

    return (
        <section aria-label="Propiedades adicionales" className="mt-6">
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-lg">
                {presentes.map(({ clave, etiqueta, escribir }) => (
                    <li key={clave}>
                        {etiqueta}: {escribir(<NumeroLink numero={propiedades[clave]} />)}
                    </li>
                ))}
            </ul>
        </section>
    )
}
