import { Component } from 'react'

// If any page breaks, show this message instead of a white screen.
class ErrorBoundary extends Component {
    state = { broken: false }

    static getDerivedStateFromError() {
        return { broken: true }
    }

    render() {
        if (!this.state.broken) return this.props.children

        return (
            <div className='grid min-h-screen place-content-center gap-4 p-6 text-center'>
                <h1 className='text-2xl font-semibold'>This page stopped working</h1>
                <p className='text-soft'>Your saved creations are safe. Load the page again to continue.</p>
                <button onClick={() => window.location.reload()} className='mx-auto rounded-leaf bg-brand px-5 py-3 font-medium text-white'>
                    Load again
                </button>
            </div>
        )
    }
}

export default ErrorBoundary
