const MB = 1024 * 1024

// Phone photos are often 5 to 10 MB, but the server accepts only 4 MB.
// So a big photo is made smaller here, in the browser, before it is sent.
export const makeSmaller = async (file, maxSide = 1600) => {
    let picture
    try {
        picture = await createImageBitmap(file)
    } catch {
        throw new Error('This file could not be opened. Please choose a JPG or PNG photo.')
    }

    const scale = Math.min(1, maxSide / Math.max(picture.width, picture.height))
    if (scale === 1 && file.size < 3 * MB && /jpeg|png|webp/.test(file.type)) return file

    const canvas = document.createElement('canvas')
    canvas.width = Math.round(picture.width * scale)
    canvas.height = Math.round(picture.height * scale)

    const context = canvas.getContext('2d')
    context.fillStyle = 'white'
    context.fillRect(0, 0, canvas.width, canvas.height)
    context.drawImage(picture, 0, 0, canvas.width, canvas.height)

    const blob = await new Promise((done) => canvas.toBlob(done, 'image/jpeg', 0.9))
    return new File([blob], file.name.replace(/\.\w+$/, '') + '.jpg', { type: 'image/jpeg' })
}

export const checkPdf = async (file) => {
    if (file.type !== 'application/pdf') throw new Error('Please choose a PDF file.')
    if (file.size > 4 * MB) throw new Error('This PDF is above 4 MB. Please choose a smaller one.')
    return file
}

// Saves an image from a link to the user's device.
export const download = async (link, name) => {
    const blob = await fetch(link).then((response) => response.blob())
    const anchor = document.createElement('a')
    anchor.href = URL.createObjectURL(blob)
    anchor.download = `${name}.${blob.type.split('/')[1] || 'png'}`
    anchor.click()
    URL.revokeObjectURL(anchor.href)
}
