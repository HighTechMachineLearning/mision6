import { Fragment } from 'react'
import NumeroLink from './NumeroLink'

// Convierte cada {n} del texto en un enlace al número n.
export default function TextoConNumeros({ texto }) {
    return texto.split(/\{(\d+)\}/).map((trozo, indice) =>
        // Con un grupo de captura, los índices impares son los números.
        indice % 2 === 1 ? (
            <NumeroLink key={indice} numero={Number(trozo)} />
        ) : (
            <Fragment key={indice}>{trozo}</Fragment>
        ),
    )
}
