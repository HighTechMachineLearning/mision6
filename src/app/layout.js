import './globals.css'
import Toolbar from '../components/Toolbar'

export const metadata = {
    title: 'Números naturales',
    description: 'Explora las propiedades de cualquier número natural.',
}

// Se ejecuta antes de pintar, para evitar el parpadeo del tema.
// Clave de localStorage: 'tema' con valor 'dark' o 'light'.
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

export default function RootLayout({ children }) {
    return (
        <html lang="es" suppressHydrationWarning>
            <head>
                <script dangerouslySetInnerHTML={{ __html: scriptTema }} />
            </head>
            <body className="min-h-screen bg-white text-black antialiased dark:bg-black dark:text-white">
                <Toolbar />
                {children}
            </body>
        </html>
    )
}
