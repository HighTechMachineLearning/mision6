import Enlace from './Enlace'
import { formatearNumero } from '@/lib/numero'

// Todo número que se muestre en la app pasa por aquí.
export default function NumeroLink({ numero, ...resto }) {
    return (
        <Enlace href={`/${numero}`} {...resto}>
            {formatearNumero(numero)}
        </Enlace>
    )
}
