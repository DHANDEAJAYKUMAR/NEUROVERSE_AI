// Small buttons where only one can be selected, like article length or image style.
const Choices = ({ label, options, value, onChange }) => (
    <fieldset>
        <legend className='mb-2.5 font-medium'>{label}</legend>
        <div className='flex flex-wrap gap-2'>
            {options.map((option) => (
                <label key={option.value} className='cursor-pointer'>
                    <input
                        type='radio'
                        name={label}
                        checked={value === option.value}
                        onChange={() => onChange(option.value)}
                        className='peer sr-only'
                    />
                    <span className='block rounded-full border border-line px-3.5 py-1.5 text-sm transition peer-checked:border-ink peer-checked:bg-ink peer-checked:text-white peer-focus-visible:ring-3 peer-focus-visible:ring-brand/40'>
                        {option.text}
                    </span>
                </label>
            ))}
        </div>
    </fieldset>
)

export default Choices
