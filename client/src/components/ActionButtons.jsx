import { useState } from 'react'
import toast from 'react-hot-toast'
import { Check, Copy, Download } from 'lucide-react'
import { download } from '../lib/files'

const look = 'flex items-center gap-2 rounded-leaf border border-line px-3.5 py-2 text-sm font-medium hover:bg-paper disabled:opacity-50'

export const CopyButton = ({ text }) => {
    const [copied, setCopied] = useState(false)

    const copy = async () => {
        await navigator.clipboard.writeText(text)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }

    return (
        <button type='button' onClick={copy} className={look}>
            {copied ? <Check className='size-4' /> : <Copy className='size-4' />}
            {copied ? 'Copied' : 'Copy'}
        </button>
    )
}

export const DownloadButton = ({ link, name }) => {
    const [saving, setSaving] = useState(false)

    const save = async () => {
        setSaving(true)
        try {
            await download(link, name)
        } catch {
            toast.error('The image could not be downloaded. Please try again.')
        }
        setSaving(false)
    }

    return (
        <button type='button' onClick={save} disabled={saving} className={look}>
            <Download className='size-4' /> {saving ? 'Downloading' : 'Download'}
        </button>
    )
}
