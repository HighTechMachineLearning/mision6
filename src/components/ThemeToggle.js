'use client'

function alternarTema() {
    const oscuro = document.documentElement.classList.toggle('dark')
    try {
        localStorage.setItem('tema', oscuro ? 'dark' : 'light')
    } catch { }
}

export default function ThemeToggle() {
    return (
        <button
            type="button"
            onClick={alternarTema}
            aria-label="Cambiar entre modo claro y oscuro"
            className="rounded-md border border-black/30 p-2 hover:border-oro hover:text-oro dark:border-white/30 dark:hover:border-oro-claro dark:hover:text-oro-claro"
        >
            {/* Luna: visible en modo claro */}
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5 fill-current dark:hidden">
                <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
            </svg>
            {/* Sol: visible en modo oscuro */}
            <svg aria-hidden="true" viewBox="0 0 24 24" className="hidden size-5 fill-current dark:block">
                <circle cx="12" cy="12" r="4" />
                <path
                    d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                />
            </svg>
        </button>
    )
}
