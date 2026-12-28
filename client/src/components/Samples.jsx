import { Link } from 'react-router-dom'
import { tools } from '../tools'
import madeImage from '../assets/sample-image.webp'
import withoutBackground from '../assets/sample-background.webp'
import withoutObject from '../assets/sample-object.webp'

const pictures = [
    { tool: tools.image, image: madeImage, alt: 'A butterfly sitting on a pink flower', text: 'From the words "butterfly on the flower".' },
    { tool: tools.background, image: withoutBackground, alt: 'Only the butterfly, without background', text: 'Only the butterfly is kept.' },
    { tool: tools.object, image: withoutObject, alt: 'The same flower without the butterfly', text: 'The word "butterfly" was typed, and it is gone.' },
]

const ToolLink = ({ tool }) => (
    <Link to={tool.path} className='inline-flex items-center gap-2 text-lg font-semibold underline-offset-4 after:absolute after:inset-0 hover:underline' style={{ color: tool.color }}>
        <tool.Icon className='size-5' /> {tool.name}
    </Link>
)

// Shows an example of what each tool gives back.
const Samples = () => (
    <section id='tools' className='scroll-mt-16 bg-paper py-20'>
        <div className='mx-auto max-w-6xl px-4 sm:px-8'>
            <h2 className='text-3xl font-semibold tracking-[-0.02em] sm:text-4xl'>What each tool gives you</h2>
            <p className='mt-3 text-lg text-soft'>One picture, changed by three tools.</p>

            <ul className='mt-8 grid gap-6 sm:grid-cols-3'>
                {pictures.map(({ tool, image, alt, text }) => (
                    <li key={tool.path} className='relative'>
                        <img src={image} alt={alt} width='542' height='542' loading='lazy' className='squares mb-4 w-full rounded-petal' />
                        <ToolLink tool={tool} />
                        <p className='mt-1 text-soft'>{text}</p>
                    </li>
                ))}
            </ul>

            <p className='mt-16 text-lg text-soft'>Writing from a topic, and tips for a resume.</p>
            <div className='mt-8 grid items-start gap-6 lg:grid-cols-[1.35fr_1fr_1fr]'>
                <article className='relative rounded-petal bg-white p-6 sm:p-7'>
                    <ToolLink tool={tools.article} />
                    <div className='reading mt-4 text-[0.95rem]'>
                        <h3>The quiet benefits of trees</h3>
                        <p>Trees do more for a town than most people notice. They clean the air, hold the soil and cool the street.</p>
                        <h3>Cooler streets</h3>
                        <p>Shade keeps roads and walls from heating up, so people walk more and use less power for cooling.</p>
                    </div>
                </article>

                <article className='relative rounded-petal bg-white p-6 sm:p-7'>
                    <ToolLink tool={tools.titles} />
                    <ul className='mt-4 divide-y divide-line font-reading font-semibold'>
                        <li className='pb-3'>Why every street needs a tree</li>
                        <li className='py-3'>10 trees you can grow at home</li>
                        <li className='py-3'>The quiet work of roots</li>
                        <li className='pt-3'>Shade, fruit and fresh air</li>
                    </ul>
                </article>

                <article className='relative rounded-petal bg-white p-6 sm:p-7'>
                    <ToolLink tool={tools.resume} />
                    <p className='mt-3 text-5xl font-semibold tracking-tight'>7<span className='text-2xl text-soft'>/10</span></p>
                    <ul className='mt-4 grid gap-3 text-soft'>
                        <li><strong className='font-medium text-ink'>Good:</strong> two working projects with links.</li>
                        <li><strong className='font-medium text-ink'>Fix:</strong> add one number to each project point.</li>
                    </ul>
                </article>
            </div>
        </div>
    </section>
)

export default Samples
