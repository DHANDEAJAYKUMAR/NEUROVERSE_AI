// A labelled text box with a few examples that fill it with one click.
const TextBox = ({ label, value, onChange, examples = [], maxLength, big }) => {
    const Box = big ? 'textarea' : 'input'

    return (
        <div>
            <label className='grid gap-2 font-medium'>
                {label}
                <Box
                    value={value}
                    onChange={(event) => onChange(event.target.value)}
                    maxLength={maxLength}
                    rows={big ? 4 : undefined}
                    required
                    className='w-full rounded-lg border border-line bg-white px-3.5 py-2.5 font-normal outline-none focus:border-brand focus:ring-3 focus:ring-brand/20'
                />
            </label>

            {examples.length > 0 && (
                <div className='mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-sm'>
                    <span className='text-soft'>Try:</span>
                    {examples.map((example) => (
                        <button type='button' key={example} onClick={() => onChange(example)} className='text-brand underline decoration-brand/30 underline-offset-4 hover:decoration-brand'>
                            {example}
                        </button>
                    ))}
                </div>
            )}
        </div>
    )
}

export default TextBox
