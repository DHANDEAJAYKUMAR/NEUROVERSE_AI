// The real path of one request, from the button to the database.
const steps = [
    { title: 'Your browser asks', with: 'React', text: 'The page sends your text or photo with your login token.' },
    { title: 'The server checks', with: 'Express and Clerk', text: 'It confirms who you are and that you have free uses left.' },
    { title: 'The right AI works', with: 'Gemini, Clipdrop, Cloudinary', text: 'Gemini writes, Clipdrop draws, and Cloudinary edits photos.' },
    { title: 'The result is saved', with: 'PostgreSQL', text: 'You see it at once, and it stays in your dashboard.' },
]

const Steps = () => (
    <section id='working' className='mx-auto max-w-6xl scroll-mt-16 px-4 py-20 sm:px-8'>
        <h2 className='text-3xl font-semibold tracking-[-0.02em] sm:text-4xl'>What happens after you press the button</h2>

        <ol className='mt-10 grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-4'>
            {steps.map((step, index) => (
                <li key={step.title} className='border-t-2 border-brand pt-5'>
                    <p className='text-4xl font-semibold text-brand tabular-nums'>{index + 1}</p>
                    <h3 className='mt-3 text-lg font-semibold'>{step.title}</h3>
                    <p className='mt-1 font-medium text-brand'>{step.with}</p>
                    <p className='mt-2 text-soft'>{step.text}</p>
                </li>
            ))}
        </ol>
    </section>
)

export default Steps
