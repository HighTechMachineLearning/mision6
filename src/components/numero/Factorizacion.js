import { Fragment } from 'react'
import NumeroLink from '../NumeroLink'

export default function Factorizacion({ numero, factores }) {
    if (numero === 0) {
        return (
            <p className="mt-4 text-center text-xl">
                Todo número es factor de 0, porque 0 × x = 0
            </p>
        )
    }

    if (numero === 1) {
        return (
            <p className="mt-4 text-center text-2xl">
                <NumeroLink numero={1} />
            </p>
        )
    }

    return (
        <p className="mt-4 text-center text-2xl">
            {factores.map(({ base, exponente }, indice) => (
                <Fragment key={base}>
                    {indice > 0 && ' × '}
                    <NumeroLink numero={base} />
                    {exponente > 1 && <sup>{exponente}</sup>}
                </Fragment>
            ))}
        </p>
    )
}
