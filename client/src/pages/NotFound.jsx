import { Link } from 'react-router-dom'
import Star from '../components/Star'

const NotFound = () => (
    <div className='grid min-h-screen place-content-center justify-items-center gap-4 p-6 text-center'>
        <Star className='size-16 text-brand' />
        <h1 className='text-2xl font-semibold'>There is no page at this address</h1>
        <Link to='/' className='rounded-leaf bg-brand px-5 py-3 font-medium text-white'>Go to the home page</Link>
    </div>
)

export default NotFound
