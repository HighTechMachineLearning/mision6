import NumeroLink from '../NumeroLink'
import { formatearNumero } from '@/lib/numero'

// Recibe el número grande como children y pone anterior y siguiente a los lados.
export default function Vecinos({ anterior, siguiente, children }) {
    return (
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-4">
            <div className="text-left text-xl">
                {anterior !== null && (
                    <NumeroLink numero={anterior} aria-label={`Número anterior: ${formatearNumero(anterior)}`} />
                )}
            </div>
            {children}
            <div className="text-right text-xl">
                {siguiente !== null && (
                    <NumeroLink numero={siguiente} aria-label={`Número siguiente: ${formatearNumero(siguiente)}`} />
                )}
            </div>
        </div>
    )
}
