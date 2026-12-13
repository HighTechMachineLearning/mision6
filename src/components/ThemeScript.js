'use client'

import { useLayoutEffect, useRef } from 'react'
import { useServerInsertedHTML } from 'next/navigation'

// Clave de localStorage: 'tema' con valor 'dark' o 'light'.

// Versión en texto: se inserta en el HTML y se ejecuta antes de pintar.
const scriptTema = `
(function () {
    try {
        var guardado = localStorage.getItem('tema');
        var oscuro = guardado
            ? guardado === 'dark'
            : window.matchMedia('(prefers-color-scheme: dark)').matches;
        document.documentElement.classList.toggle('dark', oscuro);
    } catch (e) {}
})();
`

// Versión en función: reaplica el tema si React restablece <html>.
function aplicarTema() {
    try {
        const guardado = localStorage.getItem('tema')
        const oscuro = guardado
            ? guardado === 'dark'
            : window.matchMedia('(prefers-color-scheme: dark)').matches
        document.documentElement.classList.toggle('dark', oscuro)
    } catch { }
}

export default function ThemeScript() {
    const insertado = useRef(false)

    useServerInsertedHTML(() => {
        if (insertado.current) return null
        insertado.current = true
        return <script dangerouslySetInnerHTML={{ __html: scriptTema }} />
    })

    useLayoutEffect(aplicarTema, [])

    return null
}
