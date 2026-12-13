import { headers } from 'next/headers'
import { notFound } from 'next/navigation'

// Un fetch de servidor necesita URL absoluta: se construye con las cabeceras de la petición.
async function urlBase() {
    const cabeceras = await headers()
    const host = cabeceras.get('x-forwarded-host') ?? cabeceras.get('host')
    const protocolo = cabeceras.get('x-forwarded-proto') ?? 'http'
    return `${protocolo}://${host}`
}

export async function obtenerPropiedades(numero) {
    // Las propiedades de un número no cambian nunca, así que se pueden cachear.
    const respuesta = await fetch(`${await urlBase()}/api/numeros/${numero}`, {
        cache: 'force-cache',
    })

    if (respuesta.status === 400 || respuesta.status === 422) notFound()
    if (!respuesta.ok) {
        throw new Error(`No se pudieron obtener las propiedades de ${numero} (HTTP ${respuesta.status})`)
    }

    return respuesta.json()
}
