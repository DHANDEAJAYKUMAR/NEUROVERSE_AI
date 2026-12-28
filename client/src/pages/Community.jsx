import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '@clerk/clerk-react'
import toast from 'react-hot-toast'
import { Heart } from 'lucide-react'
import { useApi } from '../lib/useApi'
import SignInNote from '../components/SignInNote'
import Working from '../components/Working'

const Community = () => {
    const { isLoaded, isSignedIn } = useAuth()
    const request = useApi()
    const [images, setImages] = useState(null)
    const [error, setError] = useState('')

    useEffect(() => {
        if (!isSignedIn) return
        request('get', '/api/user/get-published-creations')
            .then((data) => setImages(data.creations), (problem) => setError(problem.message))
    }, [isSignedIn, request])

    const toggleLike = async (id) => {
        try {
            const { likes, liked } = await request('post', '/api/user/toggle-like-creation', { id })
            setImages((old) => old.map((image) => (image.id === id ? { ...image, likes, liked } : image)))
        } catch (problem) {
            toast.error(problem.message)
        }
    }

    return (
        <div className='mx-auto max-w-6xl px-4 py-6 sm:px-8 sm:py-9'>
            <h1 className='text-2xl font-semibold tracking-tight'>Community</h1>
            <p className='mb-6 text-soft'>Images that people made here and chose to share.</p>

            {isLoaded && !isSignedIn && <SignInNote text='Sign in to see the shared images and like them.' />}
            {error && <p role='alert' className='rounded-petal border border-line bg-white p-8 text-center font-medium'>{error}</p>}
            {(!isLoaded || (isSignedIn && !images && !error)) && <Working text='Opening the gallery' />}

            {images?.length === 0 && (
                <p className='rounded-petal border border-line bg-white p-8 text-center'>
                    No shared images yet. <Link to='/ai/generate-images' className='font-medium text-brand underline underline-offset-4'>Make the first one</Link>
                </p>
            )}

            <div className='columns-1 gap-5 sm:columns-2 xl:columns-3'>
                {images?.map((image) => (
                    <figure key={image.id} className='mb-5 break-inside-avoid overflow-hidden rounded-petal border border-line bg-white'>
                        <img src={image.content} alt={image.prompt} loading='lazy' className='w-full' />
                        <figcaption className='flex items-center justify-between gap-4 px-4 py-3'>
                            <span className='text-sm'>{image.prompt.replace(/^Image: /, '')}</span>
                            <button
                                onClick={() => toggleLike(image.id)}
                                aria-pressed={image.liked}
                                aria-label={image.liked ? 'Remove like' : 'Like this image'}
                                className='flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 font-medium tabular-nums hover:bg-paper'
                            >
                                <Heart className={`size-5 transition ${image.liked ? 'scale-110 fill-[#e11d48] text-[#e11d48]' : 'text-soft'}`} />
                                {image.likes}
                            </button>
                        </figcaption>
                    </figure>
                ))}
            </div>
        </div>
    )
}

export default Community
