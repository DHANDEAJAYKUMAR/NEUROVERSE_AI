import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useAuth, useClerk } from '@clerk/clerk-react'
import { useApi } from './useApi'

const START = { loading: false, error: '', limitOver: false, content: '', freeUsesLeft: null }

// Runs one AI tool and remembers its state: loading, error or content. All six tool pages use this.
export const useTool = (path) => {
    const [state, setState] = useState(START)
    const { isSignedIn } = useAuth()
    const { openSignIn } = useClerk()
    const { pathname } = useLocation()
    const request = useApi()

    const run = async (data, text = '') => {
        if (!isSignedIn) {
            // After login the visitor comes back to this page, with the same text in the box.
            const comeBack = `${pathname}?text=${encodeURIComponent(text)}`
            return openSignIn({ fallbackRedirectUrl: comeBack, signUpFallbackRedirectUrl: comeBack })
        }

        setState({ ...START, loading: true })
        try {
            const { content, freeUsesLeft } = await request('post', path, data)
            setState({ ...START, content, freeUsesLeft })
        } catch (error) {
            setState({ ...START, error: error.message, limitOver: error.status === 403 })
        }
    }

    return { ...state, run }
}
