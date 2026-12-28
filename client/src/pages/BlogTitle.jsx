import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { tools } from '../tools'
import { useTool } from '../lib/useTool'
import ToolLayout from '../components/ToolLayout'
import TextBox from '../components/TextBox'
import Choices from '../components/Choices'
import { CopyButton } from '../components/ActionButtons'

const categories = ['General', 'Technology', 'Business', 'Health', 'Lifestyle', 'Education', 'Travel', 'Food']
    .map((name) => ({ value: name, text: name }))

const BlogTitle = () => {
    const [params] = useSearchParams()
    const [keyword, setKeyword] = useState(params.get('text') || '')
    const [category, setCategory] = useState('General')
    const state = useTool('/api/ai/generate-blog-title')

    // The server sends "1. First title", one title on each line.
    const titles = state.content.split('\n').map((line) => line.replace(/^\d+\. /, ''))

    return (
        <ToolLayout
            tool={tools.titles}
            state={state}
            canSubmit={keyword.trim()}
            onSubmit={() => state.run({ keyword, category }, keyword)}
            result={
                <ul className='divide-y divide-line'>
                    {titles.map((title) => (
                        <li key={title} className='flex items-center justify-between gap-4 py-4 first:pt-0'>
                            <span className='font-reading text-lg leading-snug font-semibold'>{title}</span>
                            <CopyButton text={title} />
                        </li>
                    ))}
                </ul>
            }
        >
            <TextBox label={tools.titles.question} value={keyword} onChange={setKeyword} examples={tools.titles.examples} maxLength={100} />
            <Choices label='Category' options={categories} value={category} onChange={setCategory} />
        </ToolLayout>
    )
}

export default BlogTitle
