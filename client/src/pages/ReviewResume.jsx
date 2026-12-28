import { useState } from 'react'
import Markdown from 'react-markdown'
import { tools } from '../tools'
import { useTool } from '../lib/useTool'
import { toForm } from '../lib/toForm'
import ToolLayout from '../components/ToolLayout'
import FilePicker from '../components/FilePicker'
import { CopyButton } from '../components/ActionButtons'

const ReviewResume = () => {
    const [resume, setResume] = useState(null)
    const state = useTool('/api/ai/resume-review')

    return (
        <ToolLayout
            tool={tools.resume}
            state={state}
            canSubmit={resume}
            onSubmit={() => state.run(toForm({ resume }))}
            actions={<CopyButton text={state.content} />}
            result={<div className='reading mx-auto max-w-2xl'><Markdown>{state.content}</Markdown></div>}
        >
            <FilePicker kind='pdf' file={resume} onPick={setResume} />
        </ToolLayout>
    )
}

export default ReviewResume
