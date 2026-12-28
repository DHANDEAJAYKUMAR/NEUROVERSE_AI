import { Link } from 'react-router-dom'
import { SignInButton, SignedIn, SignedOut, UserButton } from '@clerk/clerk-react'
import Logo from './Logo'

const Navbar = () => (
    <header className='sticky top-0 z-30 border-b border-line bg-white'>
        <div className='mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-8'>
            <Logo />
            <nav className='flex items-center gap-2 sm:gap-5'>
                <a href='#tools' className='px-2 py-2 hover:text-brand max-md:hidden'>What it does</a>
                <a href='#working' className='px-2 py-2 hover:text-brand max-md:hidden'>How it works</a>
                <a href='#plans' className='px-2 py-2 hover:text-brand max-md:hidden'>Plans</a>
                <SignedOut>
                    <SignInButton mode='modal' forceRedirectUrl='/ai'>
                        <button className='rounded-leaf bg-brand px-5 py-2.5 font-medium text-white hover:brightness-90'>Sign in</button>
                    </SignInButton>
                </SignedOut>
                <SignedIn>
                    <Link to='/ai' className='rounded-leaf bg-brand px-5 py-2.5 font-medium text-white hover:brightness-90'>Dashboard</Link>
                    <UserButton />
                </SignedIn>
            </nav>
        </div>
    </header>
)

export default Navbar
