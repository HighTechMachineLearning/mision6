import EspecialesFlotantes from '@/components/home/EspecialesFlotantes'
import SearchBar from '@/components/SearchBar'
import especiales from '@/data/especiales.json'

// Fuente única: los números especiales son las claves del JSON.
const numeros = Object.keys(especiales)
    .map(Number)
    .toSorted((a, b) => a - b)
const mitad = Math.ceil(numeros.length / 2)
const izquierda = numeros.slice(0, mitad)
const derecha = numeros.slice(mitad)

export default function Home() {
    return (
        <main className="mx-auto grid max-w-6xl gap-6 px-4 py-12 lg:grid-cols-[1fr_minmax(0,34rem)_1fr] lg:gap-8">
            <div className="text-center lg:col-start-2 lg:row-start-1">
                <h1 className="text-5xl font-bold sm:text-6xl">Números naturales</h1>
                <div className="mx-auto mt-8 max-w-sm">
                    <SearchBar />
                </div>
                <p className="mt-8 text-lg">
                    Escribe cualquier número natural, desde el cero hasta el mayor entero seguro de
                    JavaScript, y descubre sus propiedades: su factorización, si es primo, perfecto o
                    figurado, de qué otras formas se puede escribir y los datos curiosos que lo hacen
                    especial.
                </p>
                <h2 className="mt-8 text-xl font-semibold lg:sr-only">Números especiales</h2>
            </div>
            <EspecialesFlotantes numeros={izquierda} lado="izquierda" />
            <EspecialesFlotantes numeros={derecha} lado="derecha" />
        </main>
    )
}
