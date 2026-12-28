import { useState } from 'react'
import Markdown from 'react-markdown'
import { ChevronDown, Trash2 } from 'lucide-react'
import { CopyButton, DownloadButton } from './ActionButtons'

const TYPES = {
    article: { text: 'Article', color: '#3565fe' },
    'blog-title': { text: 'Titles', color: '#b0208f' },
    image: { text: 'Image', color: '#0b7a53' },
    'resume-review': { text: 'Resume review', color: '#0e7490' },
}

// One saved result in the dashboard. Click the title to open it.
const CreationItem = ({ item, onDelete }) => {
    const [open, setOpen] = useState(false)
    const [asking, setAsking] = useState(false)
    const type = TYPES[item.type] || { text: item.type, color: '#53618b' }

    return (
        <li className='border-b border-line last:border-0'>
            <button onClick={() => setOpen(!open)} aria-expanded={open} className='flex w-full items-center gap-4 px-4 py-4 text-left hover:bg-paper sm:px-6'>
                <span className='h-9 w-1.5 shrink-0 rounded-full' style={{ background: type.color }} />
                <span className='min-w-0 flex-1'>
                    <span className='block truncate font-medium'>{item.prompt}</span>
                    <span className='text-sm text-soft'>
                        {type.text}, {new Date(item.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                        {item.publish && ', public'}
                    </span>
                </span>
                <ChevronDown className={`size-5 shrink-0 text-soft transition ${open ? 'rotate-180' : ''}`} />
            </button>

            {open && (
                <div className='px-4 pb-6 sm:px-6'>
                    {item.type === 'image'
                        ? <img src={item.content} alt={item.prompt} className='squares max-h-[28rem] rounded-petal' />
                        : <div className='reading max-w-2xl'><Markdown>{item.content}</Markdown></div>}

                    <div className='mt-5 flex flex-wrap items-center gap-2'>
                        {item.type === 'image'
                            ? <DownloadButton link={item.content} name='neuroverse' />
                            : <CopyButton text={item.content} />}

                        {asking ? (
                            <span className='flex items-center gap-2 text-sm'>
                                Delete this forever?
                                <button onClick={() => onDelete(item.id)} className='rounded-leaf bg-[#b42318] px-3.5 py-2 font-medium text-white'>Yes, delete</button>
                                <button onClick={() => setAsking(false)} className='rounded-leaf px-3 py-2 font-medium hover:bg-paper'>Keep</button>
                            </span>
                        ) : (
                            <button onClick={() => setAsking(true)} className='flex items-center gap-2 rounded-leaf px-3.5 py-2 text-sm font-medium text-[#b42318] hover:bg-[#fef3f2]'>
                                <Trash2 className='size-4' /> Delete
                            </button>
                        )}
                    </div>
                </div>
            )}
        </li>
    )
}

export default CreationItem
