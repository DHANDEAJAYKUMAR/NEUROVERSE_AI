import { useEffect, useState } from 'react'
import Star from './Star'

// Shown while the AI is working. The seconds tell the user that it is not stuck.
const Working = ({ text }) => {
    const [seconds, setSeconds] = useState(0)

    useEffect(() => {
        const timer = setInterval(() => setSeconds((old) => old + 1), 1000)
        return () => clearInterval(timer)
    }, [])

    return (
        <div className='grid place-items-center gap-4 py-16 text-center'>
            <Star className='turn size-16 text-brand' />
            <p className='font-medium'>{text}</p>
            <p className='text-sm text-soft tabular-nums'>
                {seconds} seconds. {seconds < 20 ? 'It usually takes 5 to 20 seconds.' : 'Taking a little longer than usual, please wait.'}
            </p>
        </div>
    )
}

export default Working
