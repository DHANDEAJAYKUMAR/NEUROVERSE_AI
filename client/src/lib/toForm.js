// Files cannot be sent as JSON, so they are packed in FormData.
export const toForm = (values) => {
    const form = new FormData()
    for (const name in values) form.append(name, values[name])
    return form
}
