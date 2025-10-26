import { NextRequest, NextResponse } from 'next/server'
import { writeFile, mkdir } from 'fs/promises'
import { join } from 'path'
import { existsSync } from 'fs'

export async function POST(request: NextRequest) {
    try {
        const formData = await request.formData()
        const files = formData.getAll('files') as File[]

        if (!files || files.length === 0) {
            return NextResponse.json(
                { error: 'No files provided' },
                { status: 400 }
            )
        }

        // Create uploads directory if it doesn't exist
        const uploadsDir = join(process.cwd(), 'public/uploads')
        if (!existsSync(uploadsDir)) {
            await mkdir(uploadsDir, { recursive: true })
        }

        const uploadedUrls: string[] = []

        for (const file of files) {
            if (!file.type.startsWith('image/')) {
                continue // Skip non-image files
            }

            const bytes = await file.arrayBuffer()
            const buffer = Buffer.from(bytes)

            // Generate unique filename
            const timestamp = Date.now()
            const randomString = Math.random().toString(36).substring(2, 15)
            const fileExtension = file.name.split('.').pop()
            const fileName = `vehicle-${timestamp}-${randomString}.${fileExtension}`

            // Save file to disk
            const filePath = join(uploadsDir, fileName)
            await writeFile(filePath, buffer)

            // Generate public URL
            const publicUrl = `/uploads/${fileName}`
            uploadedUrls.push(publicUrl)
        }

        return NextResponse.json({
            success: true,
            urls: uploadedUrls,
            message: `${uploadedUrls.length} files uploaded successfully`
        })
    } catch (error) {
        console.error('Error uploading files:', error)
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        )
    }
}