import { useState } from 'react'
import { tools } from '../tools'
import { useTool } from '../lib/useTool'
import { toForm } from '../lib/toForm'
import ToolLayout from '../components/ToolLayout'
import FilePicker from '../components/FilePicker'
import TextBox from '../components/TextBox'
import ImageResult from '../components/ImageResult'
import { DownloadButton } from '../components/ActionButtons'

const RemoveObject = () => {
    const [photo, setPhoto] = useState(null)
    const [object, setObject] = useState('')
    const state = useTool('/api/ai/remove-image-object')

    return (
        <ToolLayout
            tool={tools.object}
            state={state}
            canSubmit={photo && object.trim()}
            onSubmit={() => state.run(toForm({ image: photo, object }))}
            actions={<DownloadButton link={state.content} name='object-removed' />}
            result={<ImageResult link={state.content} alt={`Photo without ${object}`} />}
        >
            <FilePicker kind='photo' file={photo} onPick={setPhoto} />
            <TextBox label='What should be removed?' value={object} onChange={setObject} examples={['person', 'red car', 'bottle']} maxLength={40} />
        </ToolLayout>
    )
}

export default RemoveObject
