import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { RotateCcw, TriangleAlert } from 'lucide-react'
import Star from './Star'
import Working from './Working'

// Same design for all six tools: the form on the left, the result on the right.
//   tool     - one item from tools.js
//   state    - what useTool() returned (loading, error, content)
//   children - the input boxes of this tool
//   result   - how to show the content
//   actions  - buttons above the result (Copy, Download)
const ToolLayout = ({ tool, state, onSubmit, canSubmit, children, result, actions }) => {
    const { loading, error, limitOver, content, freeUsesLeft } = state
    const resultBox = useRef(null)

    // On a phone the result is below the form, so move the screen down to it.
    useEffect(() => {
        const somethingToShow = loading || error || content
        if (somethingToShow && window.innerWidth < 1024) resultBox.current.scrollIntoView({ behavior: 'smooth' })
    }, [loading, error, content])

    const submit = (event) => {
        event?.preventDefault()
        onSubmit()
    }

    return (
        <div className='mx-auto max-w-6xl px-4 py-6 sm:px-8 sm:py-9'>
            <header className='mb-6 flex items-center gap-4'>
                <span className='grid size-12 shrink-0 place-items-center rounded-leaf text-white' style={{ background: tool.color }}>
                    <tool.Icon className='size-6' />
                </span>
                <div>
                    <h1 className='text-2xl leading-tight font-semibold tracking-tight'>{tool.name}</h1>
                    <p className='text-soft'>{tool.about}</p>
                </div>
            </header>

            <div className='grid items-start gap-5 lg:grid-cols-[22rem_minmax(0,1fr)]'>
                <form onSubmit={submit} className='grid gap-6 rounded-petal border border-line bg-white p-5'>
                    {children}
                    <button
                        disabled={loading || !canSubmit}
                        style={{ background: tool.color }}
                        className='flex items-center justify-center gap-2 rounded-leaf px-5 py-3 font-medium text-white transition hover:brightness-90 disabled:cursor-not-allowed disabled:opacity-45'
                    >
                        <tool.Icon className='size-5' />
                        {loading ? 'Please wait' : tool.button}
                    </button>
                </form>

                <section ref={resultBox} aria-live='polite' className='min-h-80 scroll-mt-20 rounded-petal border border-line bg-white p-5 sm:p-8'>
                    {loading && <Working text={tool.working} />}

                    {error && (
                        <div className='grid place-items-center gap-4 py-14 text-center'>
                            <TriangleAlert className='size-10 text-[#c2410c]' />
                            <p className='max-w-sm font-medium'>{error}</p>
                            {limitOver ? (
                                <Link to='/#plans' className='rounded-leaf bg-brand px-5 py-2.5 font-medium text-white hover:brightness-90'>See Premium</Link>
                            ) : (
                                <button onClick={submit} className='flex items-center gap-2 rounded-leaf border border-line px-4 py-2 font-medium hover:bg-paper'>
                                    <RotateCcw className='size-4' /> Try again
                                </button>
                            )}
                        </div>
                    )}

                    {content && (
                        <>
                            <div className='mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4'>
                                <p className='text-sm text-soft'>
                                    Saved in your dashboard.
                                    {typeof freeUsesLeft === 'number' && ` ${freeUsesLeft} free uses left today.`}
                                </p>
                                <div className='flex gap-2'>{actions}</div>
                            </div>
                            {result}
                        </>
                    )}

                    {!loading && !error && !content && (
                        <div className='grid place-items-center gap-4 py-16 text-center text-soft'>
                            <Star className='size-16 text-line' />
                            <p>Your result will appear here.</p>
                        </div>
                    )}
                </section>
            </div>
        </div>
    )
}

export default ToolLayout
