import { useLocation } from 'react-router-dom'
import { SignInButton } from '@clerk/clerk-react'
import Star from './Star'

// Shown on Dashboard and Community when the visitor is not signed in.
const SignInNote = ({ text }) => {
    const { pathname } = useLocation()

    return (
        <div className='grid place-items-center gap-5 rounded-petal border border-line bg-white px-6 py-16 text-center'>
            <Star className='size-14 text-brand' />
            <p className='max-w-sm'>{text}</p>
            <SignInButton mode='modal' forceRedirectUrl={pathname}>
                <button className='rounded-leaf bg-brand px-6 py-3 font-medium text-white hover:brightness-90'>Sign in</button>
            </SignInButton>
        </div>
    )
}

export default SignInNote
