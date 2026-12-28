import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight, Users } from 'lucide-react'
import { tools } from '../tools'
import ToolStar from './ToolStar'

// The star has seven petals: six tools and the gallery.
const gallery = {
    name: 'Community',
    path: '/ai/community',
    Icon: Users,
    color: '#14204a',
    about: 'See the images that people made here and chose to share.',
    button: 'Open the gallery',
}
const options = [...Object.values(tools), gallery]

const Hero = () => {
    const [tool, setTool] = useState(tools.article)
    const [text, setText] = useState('')
    const navigate = useNavigate()

    const choose = (option) => {
        setTool(option)
        setText('')
    }

    // The typed text goes to the tool page in the address, like /ai/write-article?text=Trees
    const start = (event) => {
        event.preventDefault()
        navigate(text ? `${tool.path}?text=${encodeURIComponent(text)}` : tool.path)
    }

    return (
        <section className='mx-auto grid max-w-6xl items-start gap-x-14 px-4 pt-10 pb-20 sm:px-8 lg:min-h-[46rem] lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:pt-14'>
            <div>
                <h1 className='text-[2.5rem] leading-[1.08] font-semibold tracking-[-0.03em] text-balance sm:text-6xl'>
                    Six AI tools for your words and pictures
                </h1>
                <p className='mt-5 max-w-md text-lg text-soft'>
                    Pick a petal, say what you need, and get it in a few seconds.
                </p>
            </div>

            <div className='mt-4 max-w-full justify-self-center max-sm:w-[21rem] lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-6'>
                <ToolStar options={options} chosen={tool} onChoose={choose} />
            </div>

            <form onSubmit={start} className='mt-6 rounded-petal border-2 bg-white p-5 transition-colors duration-300 sm:p-6 lg:mt-8' style={{ borderColor: tool.color }}>
                <p className='flex items-center gap-2.5 text-lg font-semibold' style={{ color: tool.color }}>
                    <tool.Icon className='size-5' /> {tool.name}
                </p>
                <p className='mt-1 text-soft'>{tool.about}</p>

                {tool.question && (
                    <label className='mt-4 grid gap-2 font-medium'>
                        {tool.question}
                        <input
                            value={text}
                            onChange={(event) => setText(event.target.value)}
                            placeholder={tool.examples[0]}
                            maxLength={200}
                            className='w-full rounded-lg border border-line px-3.5 py-3 font-normal outline-none placeholder:text-soft/70 focus:border-ink'
                        />
                    </label>
                )}

                <button className='mt-4 flex w-full items-center justify-center gap-2 rounded-leaf px-5 py-3.5 font-medium text-white transition duration-300 hover:brightness-90' style={{ background: tool.color }}>
                    {tool.button} <ArrowRight className='size-5' />
                </button>
                <p className='mt-3 text-sm text-soft'>10 free uses every day, on any tool.</p>
            </form>
        </section>
    )
}

export default Hero
