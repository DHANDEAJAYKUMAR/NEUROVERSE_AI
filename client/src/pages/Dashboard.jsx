import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '@clerk/clerk-react'
import toast from 'react-hot-toast'
import { useApi } from '../lib/useApi'
import { tools } from '../tools'
import CreationItem from '../components/CreationItem'
import SignInNote from '../components/SignInNote'
import Working from '../components/Working'

const Dashboard = () => {
    const { isLoaded, isSignedIn } = useAuth()
    const request = useApi()
    const [data, setData] = useState(null)
    const [error, setError] = useState('')

    useEffect(() => {
        if (!isSignedIn) return
        request('get', '/api/user/get-user-creations').then(setData, (problem) => setError(problem.message))
    }, [isSignedIn, request])

    const deleteCreation = async (id) => {
        try {
            await request('delete', `/api/user/delete-creation/${id}`)
            setData((old) => ({ ...old, creations: old.creations.filter((item) => item.id !== id) }))
            toast.success('Deleted')
        } catch (problem) {
            toast.error(problem.message)
        }
    }

    return (
        <div className='mx-auto max-w-4xl px-4 py-6 sm:px-8 sm:py-9'>
            <h1 className='mb-6 text-2xl font-semibold tracking-tight'>Dashboard</h1>

            {isLoaded && !isSignedIn && <SignInNote text='Sign in to see everything you have created with the six tools.' />}
            {error && <p role='alert' className='rounded-petal border border-line bg-white p-8 text-center font-medium'>{error}</p>}
            {(!isLoaded || (isSignedIn && !data && !error)) && <Working text='Opening your creations' />}

            {data && (
                <>
                    <Summary data={data} />

                    {data.creations.length === 0 ? (
                        <EmptyDashboard />
                    ) : (
                        <ul className='overflow-hidden rounded-petal border border-line bg-white'>
                            {data.creations.map((item) => <CreationItem key={item.id} item={item} onDelete={deleteCreation} />)}
                        </ul>
                    )}
                </>
            )}
        </div>
    )
}

const Summary = ({ data }) => {
    const used = data.freeLimit - data.freeUsesLeft

    return (
        <div className='mb-6 flex flex-wrap items-center justify-between gap-x-10 gap-y-3'>
            <p className='text-soft'>
                <strong className='font-semibold text-ink'>{data.creations.length}</strong> creations saved.
            </p>
            {data.plan === 'premium' ? (
                <p className='text-soft'>You are on <strong className='font-semibold text-ink'>Premium</strong>, with no limit.</p>
            ) : (
                <div className='flex flex-wrap items-center gap-x-4 gap-y-2 text-soft'>
                    <span><strong className='font-semibold text-ink'>{data.freeUsesLeft}</strong> of {data.freeLimit} free uses left today</span>
                    <span className='flex gap-1' aria-hidden='true'>
                        {Array.from({ length: data.freeLimit }, (_, index) => (
                            <span key={index} className={`h-4 w-2 rounded-full ${index < used ? 'bg-line' : 'bg-brand'}`} />
                        ))}
                    </span>
                    <Link to='/#plans' className='font-medium text-brand underline underline-offset-4'>See Premium</Link>
                </div>
            )}
        </div>
    )
}

const EmptyDashboard = () => (
    <div className='rounded-petal border border-line bg-white p-8'>
        <p className='mb-5 font-medium'>Nothing here yet. Start with any tool:</p>
        <ul className='grid gap-3 sm:grid-cols-2'>
            {Object.values(tools).map((tool) => (
                <li key={tool.path}>
                    <Link to={tool.path} className='flex items-center gap-3 rounded-leaf p-2 font-medium hover:bg-paper'>
                        <span className='grid size-10 place-items-center rounded-leaf text-white' style={{ background: tool.color }}><tool.Icon className='size-5' /></span>
                        {tool.name}
                    </Link>
                </li>
            ))}
        </ul>
    </div>
)

export default Dashboard
