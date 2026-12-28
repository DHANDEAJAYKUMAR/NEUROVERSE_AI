// The NeuroVerse star: one petal drawn seven times.
export const PETAL = 'M0-152 22.6-64Q23.8-60 22-56L2-6H-2L-22-56Q-23.8-60-22.6-64Z'
export const TURN = 360 / 7

const Star = ({ className = '' }) => (
    <svg viewBox='-154 -154 308 308' fill='currentColor' className={className} aria-hidden='true'>
        {[0, 1, 2, 3, 4, 5, 6].map((number) => (
            <path key={number} d={PETAL} transform={`rotate(${number * TURN})`} />
        ))}
    </svg>
)

export default Star
