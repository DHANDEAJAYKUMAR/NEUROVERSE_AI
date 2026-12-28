import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { tools } from '../tools'
import { useTool } from '../lib/useTool'
import ToolLayout from '../components/ToolLayout'
import TextBox from '../components/TextBox'
import Choices from '../components/Choices'
import ImageResult from '../components/ImageResult'
import { DownloadButton } from '../components/ActionButtons'

const styles = ['Realistic', 'Cartoon', 'Anime', 'Fantasy', '3D', 'Portrait', 'Watercolor']
    .map((name) => ({ value: name, text: name }))

const GenerateImages = () => {
    const [params] = useSearchParams()
    const [prompt, setPrompt] = useState(params.get('text') || '')
    const [style, setStyle] = useState('Realistic')
    const [publish, setPublish] = useState(false)
    const state = useTool('/api/ai/generate-image')

    return (
        <ToolLayout
            tool={tools.image}
            state={state}
            canSubmit={prompt.trim()}
            onSubmit={() => state.run({ prompt, style, publish }, prompt)}
            actions={<DownloadButton link={state.content} name='neuroverse-image' />}
            result={<ImageResult link={state.content} alt={prompt} />}
        >
            <TextBox big label={tools.image.question} value={prompt} onChange={setPrompt} examples={tools.image.examples} maxLength={400} />
            <Choices label='Style' options={styles} value={style} onChange={setStyle} />

            <label className='flex cursor-pointer items-center gap-3'>
                <input type='checkbox' checked={publish} onChange={(event) => setPublish(event.target.checked)} className='size-5 accent-[#0b7a53]' />
                <span>Show this image in Community</span>
            </label>
        </ToolLayout>
    )
}

export default GenerateImages
