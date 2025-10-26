export async function uploadFiles(files: File[]): Promise<string[]> {
    const formData = new FormData()

    files.forEach(file => {
        formData.append('files', file)
    })

    const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
    })

    if (!response.ok) {
        const error = await response.json()
        throw new Error(error.error || 'Upload failed')
    }

    const result = await response.json()
    return result.urls
}

export function validateFiles(files: File[]): { isValid: boolean; errors: string[] } {
    const errors: string[] = []
    const maxSize = 5 * 1024 * 1024 // 5MB
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/jpg']

    files.forEach((file, index) => {
        if (!allowedTypes.includes(file.type)) {
            errors.push(`File ${index + 1}: Only JPEG, PNG, and WebP images are allowed`)
        }

        if (file.size > maxSize) {
            errors.push(`File ${index + 1}: File size must be less than 5MB`)
        }
    })

    return {
        isValid: errors.length === 0,
        errors
    }
}

export async function uploadImage(
    file: File,
    folder: 'vehicles' | 'blog' | 'services' = 'vehicles'
) {

    const mockUrl = `https://example.com/images/${folder}/${Date.now()}-${file.name}`;
    return {
        url: mockUrl,
        publicId: `${folder}-${Date.now()}`
    };
}
