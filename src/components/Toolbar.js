import Link from 'next/link'
import SearchBar from './SearchBar'
import ThemeToggle from './ThemeToggle'

export default function Toolbar() {
    return (
        <header className="border-b border-black/15 dark:border-white/15">
            <div className="mx-auto grid max-w-5xl grid-cols-[auto_1fr_auto] items-center gap-3 px-4 py-3">
                <Link
                    href="/"
                    className="font-semibold hover:text-oro hover:underline dark:hover:text-oro-claro"
                >
                    Inicio
                </Link>
                <div className="mx-auto w-full max-w-sm">
                    <SearchBar />
                </div>
                <ThemeToggle />
            </div>
        </header>
    )
}
