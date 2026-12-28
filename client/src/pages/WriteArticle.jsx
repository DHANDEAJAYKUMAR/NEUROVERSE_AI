import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Markdown from 'react-markdown'
import { tools } from '../tools'
import { useTool } from '../lib/useTool'
import ToolLayout from '../components/ToolLayout'
import TextBox from '../components/TextBox'
import Choices from '../components/Choices'
import { CopyButton } from '../components/ActionButtons'

const lengths = [
    { value: 'short', text: 'Short (500 to 800 words)' },
    { value: 'medium', text: 'Medium (800 to 1200)' },
    { value: 'long', text: 'Long (1200 to 1600)' },
]

const WriteArticle = () => {
    const [params] = useSearchParams()
    const [topic, setTopic] = useState(params.get('text') || '')
    const [length, setLength] = useState('short')
    const state = useTool('/api/ai/generate-article')

    return (
        <ToolLayout
            tool={tools.article}
            state={state}
            canSubmit={topic.trim()}
            onSubmit={() => state.run({ topic, length }, topic)}
            actions={<CopyButton text={state.content} />}
            result={<article className='reading mx-auto max-w-2xl'><Markdown>{state.content}</Markdown></article>}
        >
            <TextBox label={tools.article.question} value={topic} onChange={setTopic} examples={tools.article.examples} maxLength={200} />
            <Choices label='Length' options={lengths} value={length} onChange={setLength} />
        </ToolLayout>
    )
}

export default WriteArticle
