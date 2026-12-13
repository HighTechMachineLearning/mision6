// Botón con borde tenue que se vuelve dorado al pasar el ratón.
export default function Boton({ className = '', ...resto }) {
    return (
        <button
            type="button"
            className={`rounded-md border border-current/30 hover:border-acento hover:text-acento ${className}`}
            {...resto}
        />
    )
}
