import { NavLink, useLocation } from 'react-router-dom'
import { SignInButton, SignedIn, SignedOut, UserButton } from '@clerk/clerk-react'
import { House, Users } from 'lucide-react'
import { tools } from '../tools'
import Logo from './Logo'

const groups = [
    { title: 'Words', links: [tools.article, tools.titles, tools.resume] },
    { title: 'Pictures', links: [tools.image, tools.background, tools.object] },
    { title: 'Saved', links: [
        { name: 'Dashboard', path: '/ai', Icon: House, color: '#14204a' },
        { name: 'Community', path: '/ai/community', Icon: Users, color: '#14204a' },
    ] },
]

const Sidebar = ({ open, close }) => {
    const { pathname } = useLocation()

    return (
        <aside className={`fixed inset-x-0 top-16 bottom-0 z-20 flex flex-col overflow-y-auto border-line bg-white p-4 lg:sticky lg:top-0 lg:h-screen lg:w-64 lg:shrink-0 lg:border-r ${open ? '' : 'max-lg:hidden'}`}>
            <div className='mb-7 px-2 pt-2 max-lg:hidden'><Logo /></div>

            <nav className='grid gap-6'>
                {groups.map((group) => (
                    <div key={group.title}>
                        <p className='mb-1.5 px-3 text-sm text-soft'>{group.title}</p>
                        {group.links.map(({ name, path, Icon, color }) => (
                            <NavLink
                                key={path}
                                to={path}
                                end
                                onClick={close}
                                className={({ isActive }) => `flex items-center gap-3 rounded-leaf px-3 py-2.5 ${isActive ? 'font-medium text-white' : 'hover:bg-paper'}`}
                                style={({ isActive }) => (isActive ? { background: color } : {})}
                            >
                                {({ isActive }) => <><Icon className='size-5' style={{ color: isActive ? 'white' : color }} />{name}</>}
                            </NavLink>
                        ))}
                    </div>
                ))}
            </nav>

            <div className='mt-auto border-t border-line px-2 pt-4'>
                <SignedIn>
                    <UserButton showName appearance={{ elements: { userButtonBox: { flexDirection: 'row-reverse' } } }} />
                </SignedIn>
                <SignedOut>
                    <SignInButton mode='modal' forceRedirectUrl={pathname}>
                        <button className='w-full rounded-leaf bg-brand px-4 py-2.5 font-medium text-white hover:brightness-90'>Sign in</button>
                    </SignInButton>
                </SignedOut>
            </div>
        </aside>
    )
}

export default Sidebar
