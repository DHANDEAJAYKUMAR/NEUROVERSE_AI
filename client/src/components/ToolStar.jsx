import { PETAL, TURN } from './Star'

// The logo as a menu. Each petal is one option, and the chosen petal takes the colour of its tool.
const ToolStar = ({ options, chosen, onChoose }) => (
    <svg viewBox='-172 -172 344 344' role='radiogroup' aria-label='Choose a tool' className='w-[30rem] max-w-full'>
        {options.map((option, index) => {
            const isChosen = option === chosen

            return (
                <g
                    key={option.path}
                    role='radio'
                    aria-checked={isChosen}
                    aria-label={option.name}
                    tabIndex={0}
                    onClick={() => onChoose(option)}
                    onKeyDown={(event) => [' ', 'Enter'].includes(event.key) && (event.preventDefault(), onChoose(option))}
                    transform={`rotate(${index * TURN})`}
                    className='group outline-none'
                >
                    <g className='transition-transform duration-300' style={{ transform: isChosen ? 'scale(1.12)' : 'scale(1)' }}>
                        <path
                            d={PETAL}
                            style={{ fill: isChosen ? option.color : '#3565fe' }}
                            className='stroke-ink stroke-0 transition-colors duration-300 group-hover:brightness-90 group-focus-visible:stroke-[4]'
                        />
                        <option.Icon x={-10.5} y={-81} width={21} height={21} color='white' transform={`rotate(${-index * TURN} 0 -70.5)`} />
                    </g>
                </g>
            )
        })}
    </svg>
)

export default ToolStar
