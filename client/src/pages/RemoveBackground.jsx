import { useState } from 'react'
import { tools } from '../tools'
import { useTool } from '../lib/useTool'
import { toForm } from '../lib/toForm'
import ToolLayout from '../components/ToolLayout'
import FilePicker from '../components/FilePicker'
import ImageResult from '../components/ImageResult'
import { DownloadButton } from '../components/ActionButtons'

const RemoveBackground = () => {
    const [photo, setPhoto] = useState(null)
    const state = useTool('/api/ai/remove-image-background')

    return (
        <ToolLayout
            tool={tools.background}
            state={state}
            canSubmit={photo}
            onSubmit={() => state.run(toForm({ image: photo }))}
            actions={<DownloadButton link={state.content} name='no-background' />}
            result={<ImageResult link={state.content} alt='Photo without background' />}
        >
            <FilePicker kind='photo' file={photo} onPick={setPhoto} />
        </ToolLayout>
    )
}

export default RemoveBackground
