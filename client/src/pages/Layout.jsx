import { Suspense, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import ErrorBoundary from '../components/ErrorBoundary'
import Logo from '../components/Logo'
import Sidebar from '../components/Sidebar'

// Frame of every page under /ai: side menu on the left, the page on the right.
const Layout = () => {
    const [menuOpen, setMenuOpen] = useState(false)
    const { pathname } = useLocation()

    return (
        <div className='min-h-screen bg-paper lg:flex'>
            <header className='sticky top-0 z-30 flex h-16 items-center justify-between border-b border-line bg-white px-4 lg:hidden'>
                <Logo />
                <button onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label={menuOpen ? 'Close menu' : 'Open menu'} className='p-2'>
                    {menuOpen ? <X /> : <Menu />}
                </button>
            </header>

            <Sidebar open={menuOpen} close={() => setMenuOpen(false)} />

            <main className='min-w-0 flex-1'>
                <ErrorBoundary key={pathname}>
                    <Suspense>
                        <Outlet />
                    </Suspense>
                </ErrorBoundary>
            </main>
        </div>
    )
}

export default Layout
