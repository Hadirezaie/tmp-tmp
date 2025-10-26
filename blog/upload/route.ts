import { NextRequest, NextResponse } from 'next/server';
import { uploadImage } from '@/lib/upload';


export async function POST(request: NextRequest) {
    try {
        const formData = await request.formData();
        const file = formData.get('file') as File;

        if (!file) {
            return NextResponse.json({ error: 'No file provided' }, { status: 400 });
        }

        // Validate file type
        if (!file.type.startsWith('image/')) {
            return NextResponse.json(
                { error: 'File must be an image' },
                { status: 400 }
            );
        }

        // Validate file size (max 5MB)
        if (file.size > 5 * 1024 * 1024) {
            return NextResponse.json(
                { error: 'File size must be less than 5MB' },
                { status: 400 }
            );
        }

        // Upload to cloudinary or storage
        const uploadResult = await uploadImage(file, 'blog');

        return NextResponse.json({
            url: uploadResult.url,
            publicId: uploadResult.publicId
        });
    } catch (error) {
        console.error('Error uploading image:', error);
        return NextResponse.json(
            { error: 'Error uploading image' },
            { status: 500 }
        );
    }
}