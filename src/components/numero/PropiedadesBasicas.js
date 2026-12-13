const ETIQUETA_TIPO = {
    primo: 'Primo',
    compuesto: 'Compuesto',
    neutro: 'Ni primo ni compuesto',
}

const ETIQUETA_PARIDAD = {
    par: 'Par',
    impar: 'Impar',
}

export default function PropiedadesBasicas({ tipo, paridad }) {
    return (
        <section aria-label="Propiedades" className="mt-8 border-t border-black/15 pt-6 dark:border-white/15">
            <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-lg">
                <li>{ETIQUETA_TIPO[tipo]}</li>
                <li>{ETIQUETA_PARIDAD[paridad]}</li>
            </ul>
        </section>
    )
}
