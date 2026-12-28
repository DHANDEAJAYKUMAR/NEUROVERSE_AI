import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { ClerkProvider } from '@clerk/clerk-react'
import './index.css'
import App from './App.jsx'
import { CLERK_KEY } from './config.js'

const clerkLook = {
    variables: { colorPrimary: '#3565fe', fontFamily: '"Rubik Variable", sans-serif', borderRadius: '8px' },
}

createRoot(document.getElementById('root')).render(
    <ClerkProvider publishableKey={CLERK_KEY} afterSignOutUrl='/' appearance={clerkLook}>
        <BrowserRouter>
            <App />
        </BrowserRouter>
    </ClerkProvider>
)
