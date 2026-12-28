import Logo from './Logo'

const Footer = () => (
    <footer className='mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-4 py-10 sm:px-8'>
        <Logo />
        <p className='text-soft'>Built by Ajay Kumar Dhande</p>
        <a href='https://github.com/DHANDEAJAYKUMAR/NEUROVERSE_AI' target='_blank' rel='noreferrer' className='font-medium text-brand underline underline-offset-4'>
            See the code on GitHub
        </a>
    </footer>
)

export default Footer
