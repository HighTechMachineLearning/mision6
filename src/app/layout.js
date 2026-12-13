import './globals.css'
import ThemeScript from '@/components/ThemeScript'
import Toolbar from '@/components/Toolbar'

export const metadata = {
    title: 'Números naturales',
    description: 'Explora las propiedades de cualquier número natural.',
}

export default function RootLayout({ children }) {
    return (
        <html lang="es" suppressHydrationWarning>
            <body className="min-h-screen bg-white text-black antialiased dark:bg-black dark:text-white">
                <ThemeScript />
                <Toolbar />
                {children}
            </body>
        </html>
    )
}
