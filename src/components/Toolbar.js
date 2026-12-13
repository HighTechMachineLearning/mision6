import Enlace from './Enlace'
import SearchBar from './SearchBar'
import ThemeToggle from './ThemeToggle'

export default function Toolbar() {
    return (
        <header className="border-b border-current/15">
            <div className="mx-auto grid max-w-5xl grid-cols-[auto_1fr_auto] items-center gap-3 px-4 py-3">
                <Enlace href="/" className="font-semibold">
                    Inicio
                </Enlace>
                <div className="mx-auto w-full max-w-sm">
                    <SearchBar />
                </div>
                <ThemeToggle />
            </div>
        </header>
    )
}
