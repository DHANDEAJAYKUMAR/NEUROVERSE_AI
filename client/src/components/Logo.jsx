import { Link } from 'react-router-dom'
import Star from './Star'

// The logo opens the home page. If the home page is already open, it goes back to the top.
const Logo = () => (
    <Link to='/' onClick={() => window.scrollTo(0, 0)} className='inline-flex items-center gap-2 text-lg font-semibold tracking-tight text-brand'>
        <Star className='size-8' />
        NeuroVerse AI
    </Link>
)

export default Logo
