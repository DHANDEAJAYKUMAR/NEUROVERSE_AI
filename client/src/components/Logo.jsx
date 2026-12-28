import { Link } from 'react-router-dom'
import Star from './Star'

const Logo = () => (
    <Link to='/' className='inline-flex items-center gap-2 text-lg font-semibold tracking-tight text-brand'>
        <Star className='size-8' />
        NeuroVerse AI
    </Link>
)

export default Logo
