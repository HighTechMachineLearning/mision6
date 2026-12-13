import { Fragment } from 'react'
import NumeroLink from '../NumeroLink'

const FIGURADOS = [
    { clave: 'triangular', etiqueta: 'Triangular', escribir: (k) => <>T<sub>{k}</sub></> },
    { clave: 'cuadrado', etiqueta: 'Cuadrado', escribir: (k) => <>{k}<sup>2</sup></> },
    { clave: 'pentagonal', etiqueta: 'Pentagonal', escribir: (k) => <>P<sub>{k}</sub></> },
    { clave: 'cubo', etiqueta: 'Cubo', escribir: (k) => <>{k}<sup>3</sup></> },
]

// Devuelve [{ clave, contenido }] solo con las propiedades que el número tiene.
function listarPresentes(propiedades) {
    const { perfecto, mersenne, factorial, potenciasPerfectas, combinatorios } = propiedades

    const iniciales = [
        perfecto && { clave: 'perfecto', contenido: 'Perfecto' },
        mersenne !== null && {
            clave: 'mersenne',
            contenido: (
                <>
                    Primo de Mersenne: 2<sup><NumeroLink numero={mersenne} /></sup> − 1
                </>
            ),
        },
        factorial?.length > 0 && {
            clave: 'factorial',
            contenido: (
                <>
                    Factorial:{' '}
                    {factorial.map((k, indice) => (
                        <Fragment key={k}>
                            {indice > 0 && ', '}
                            <NumeroLink numero={k} />!
                        </Fragment>
                    ))}
                </>
            ),
        },
        potenciasPerfectas?.length > 0 && {
            clave: 'potencias',
            contenido: (
                <>
                    Potencia perfecta:{' '}
                    {potenciasPerfectas.map(({ base, exponente }, indice) => (
                        <Fragment key={`${base}-${exponente}`}>
                            {indice > 0 && ', '}
                            <NumeroLink numero={base} />
                            <sup>
                                <NumeroLink numero={exponente} />
                            </sup>
                        </Fragment>
                    ))}
                </>
            ),
        },
        combinatorios?.length > 0 && {
            clave: 'combinatorios',
            contenido: (
                <>
                    Combinatorio:{' '}
                    {combinatorios.map(({ a, k }, indice) => (
                        <Fragment key={`${a}-${k}`}>
                            {indice > 0 && ', '}
                            C(<NumeroLink numero={a} />, <NumeroLink numero={k} />)
                        </Fragment>
                    ))}
                </>
            ),
        },
    ].filter(Boolean)

    const figurados = FIGURADOS.filter(({ clave }) => propiedades[clave] !== null).map(
        ({ clave, etiqueta, escribir }) => ({
            clave,
            contenido: (
                <>
                    {etiqueta}: {escribir(<NumeroLink numero={propiedades[clave]} />)}
                </>
            ),
        }),
    )

    return [...iniciales, ...figurados]
}

export default function PropiedadesOpcionales({ propiedades }) {
    const presentes = listarPresentes(propiedades)
    if (presentes.length === 0) return null

    return (
        <section aria-label="Propiedades adicionales" className="mt-6">
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-lg">
                {presentes.map(({ clave, contenido }) => (
                    <li key={clave}>{contenido}</li>
                ))}
            </ul>
        </section>
    )
}
