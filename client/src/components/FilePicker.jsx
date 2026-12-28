import { useState } from 'react'
import { FileText, ImageUp } from 'lucide-react'
import { checkPdf, makeSmaller } from '../lib/files'

const KINDS = {
    photo: { label: 'Your photo', accept: 'image/*', hint: 'JPG or PNG. Big photos are made smaller for you.', prepare: makeSmaller },
    pdf: { label: 'Your resume', accept: 'application/pdf', hint: 'PDF only, up to 4 MB.', prepare: checkPdf },
}

// Choose a file by clicking, or drop it on the box. The file is checked before it is used.
const FilePicker = ({ kind, file, onPick }) => {
    const { label, accept, hint, prepare } = KINDS[kind]
    const [preview, setPreview] = useState('')
    const [error, setError] = useState('')

    const pick = async (chosen) => {
        if (!chosen) return
        try {
            const ready = await prepare(chosen)
            onPick(ready)
            setPreview(kind === 'photo' ? URL.createObjectURL(ready) : '')
            setError('')
        } catch (problem) {
            onPick(null)
            setPreview('')
            setError(problem.message)
        }
    }

    const drop = (event) => {
        event.preventDefault()
        pick(event.dataTransfer.files[0])
    }

    return (
        <div>
            <p className='mb-2 font-medium'>{label}</p>
            <label
                onDragOver={(event) => event.preventDefault()}
                onDrop={drop}
                className='grid min-h-44 cursor-pointer place-items-center rounded-lg border-2 border-dashed border-line bg-paper p-4 text-center transition focus-within:border-brand hover:border-brand'
            >
                <input type='file' accept={accept} onChange={(event) => pick(event.target.files[0])} className='sr-only' />

                {preview && <img src={preview} alt='Chosen photo' className='max-h-56 rounded' />}
                {file && !preview && <span className='grid place-items-center gap-2 break-all'><FileText className='size-9 text-brand' />{file.name}</span>}
                {!file && (
                    <span className='grid place-items-center gap-2'>
                        <ImageUp className='size-8 text-brand' />
                        <span className='font-medium'>Choose a file or drop it here</span>
                        <span className='text-sm text-soft'>{hint}</span>
                    </span>
                )}
            </label>
            {file && <p className='mt-2 text-sm text-soft'>Tap the box to choose another file.</p>}
            {error && <p role='alert' className='mt-2 text-sm font-medium text-[#b42318]'>{error}</p>}
        </div>
    )
}

export default FilePicker
