import NumeroLink from '../NumeroLink'

// Pseudoaleatorio determinista en [0, 1): misma semilla, mismo valor.
function alea(semilla) {
    const x = Math.sin(semilla * 12.9898) * 43758.5453
    return x - Math.floor(x)
}

// Cada número ocupa su propia franja vertical (para no solaparse) y una
// posición horizontal cualquiera dentro de la zona lateral.
function parametros(indice, total, lado) {
    const semilla = (indice + 2) * 10 + (lado === 'izquierda' ? 0 : 5)
    return {
        posicion: {
            '--arriba': `${((indice + alea(semilla + 1) * 0.6) / total) * 100}%`,
            '--izq': `${alea(semilla + 2) * 100}%`,
        },
        movimiento: {
            '--giro': `${(alea(semilla + 3) - 0.5) * 16}deg`,
            '--dx': `${(alea(semilla + 4) - 0.5) * 3}rem`,
            '--dy': `${(alea(semilla + 5) - 0.5) * 3}rem`,
            animationDuration: `${5 + alea(semilla + 6) * 5}s`,
            // Negativo: cada número empieza en un punto distinto del ciclo.
            animationDelay: `-${alea(semilla + 7) * 10}s`,
        },
    }
}

// En móvil y tablet es una fila de enlaces. En lg es una zona lateral que va
// desde el contenido central hasta el borde de la pantalla, con los números
// dispersos, inclinados y a la deriva.
export default function EspecialesFlotantes({ numeros, lado }) {
    const posicionLado =
        lado === 'izquierda' ? 'lg:left-0' : 'lg:right-0'

    return (
        <ul
            className={`flex flex-wrap justify-center gap-x-6 gap-y-4 text-2xl font-semibold lg:pointer-events-none lg:absolute lg:inset-y-0 lg:block lg:w-[calc((100%-34rem)/2)] lg:text-lg xl:text-2xl ${posicionLado}`}
        >
            {numeros.map((numero, indice) => {
                const { posicion, movimiento } = parametros(indice, numeros.length, lado)
                return (
                    <li
                        key={numero}
                        style={posicion}
                        className="lg:absolute lg:top-(--arriba) lg:left-(--izq) lg:-translate-x-(--izq) lg:whitespace-nowrap"
                    >
                        <span
                            style={movimiento}
                            className="inline-block motion-safe:lg:animate-flotar lg:pointer-events-auto"
                        >
                            <NumeroLink numero={numero} className="text-acento" />
                        </span>
                    </li>
                )
            })}
        </ul>
    )
}
