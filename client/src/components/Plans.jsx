import { PricingTable } from '@clerk/clerk-react'

const Plans = () => (
    <section id='plans' className='scroll-mt-16 bg-paper py-20'>
        <div className='mx-auto max-w-3xl px-4 sm:px-8'>
            <h2 className='text-3xl font-semibold tracking-[-0.02em] sm:text-4xl'>Free to start</h2>
            <p className='mt-3 mb-9 text-lg text-soft'>
                A free account can use the six tools 10 times a day. Premium removes the limit.
                Payments here run in test mode, so no real money is taken.
            </p>
            <PricingTable />
        </div>
    </section>
)

export default Plans
