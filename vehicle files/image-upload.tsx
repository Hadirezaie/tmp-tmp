"use client"

import { useState, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { X, Upload, Image as ImageIcon } from "lucide-react"
import { uploadFiles, validateFiles } from "@/lib/upload"
import { useToast } from "@/components/ui/use-toast"

interface ImageUploadProps {
    images: string[]
    onImagesChange: (images: string[]) => void
    mainImage: string
    onMainImageChange: (image: string) => void
    maxImages?: number
}

export function ImageUpload({
    images,
    onImagesChange,
    mainImage,
    onMainImageChange,
    maxImages = 10
}: ImageUploadProps) {
    const [isUploading, setIsUploading] = useState(false)
    const fileInputRef = useRef<HTMLInputElement>(null)
    const { toast } = useToast()

    const handleFileSelect = async (event: React.ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(event.target.files || [])

        if (files.length === 0) return

        // Validate files
        const validation = validateFiles(files)
        if (!validation.isValid) {
            toast({
                title: "❌ Validation Error",
                description: validation.errors.join(', '),
                variant: "destructive",
            })
            return
        }

        // Check total images limit
        if (images.length + files.length > maxImages) {
            toast({
                title: "❌ Too many images",
                description: `You can only upload up to ${maxImages} images`,
                variant: "destructive",
            })
            return
        }

        setIsUploading(true)

        try {
            const uploadedUrls = await uploadFiles(files)

            // Add new images to existing ones
            const newImages = [...images, ...uploadedUrls]
            onImagesChange(newImages)

            // Set first uploaded image as main if no main image is set
            if (!mainImage && uploadedUrls.length > 0) {
                onMainImageChange(uploadedUrls[0])
            }

            toast({
                title: "✅ Upload Successful",
                description: `${uploadedUrls.length} images uploaded successfully`,
            })
        } catch (error) {
            console.error('Upload error:', error)
            toast({
                title: "❌ Upload Failed",
                description: error instanceof Error ? error.message : "Failed to upload images",
                variant: "destructive",
            })
        } finally {
            setIsUploading(false)
            // Reset file input
            if (fileInputRef.current) {
                fileInputRef.current.value = ''
            }
        }
    }

    const removeImage = (imageToRemove: string) => {
        const newImages = images.filter(img => img !== imageToRemove)
        onImagesChange(newImages)

        // If removed image was main image, set a new main image
        if (mainImage === imageToRemove) {
            onMainImageChange(newImages[0] || '')
        }
    }

    const handleDragOver = (e: React.DragEvent) => {
        e.preventDefault()
    }

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault()
        const files = Array.from(e.dataTransfer.files)
        if (files.length > 0) {
            // Create a fake change event to reuse the file select logic
            const fakeEvent = {
                target: { files }
            } as any
            handleFileSelect(fakeEvent)
        }
    }

    return (
        <div className="space-y-4">
            {/* Upload Area */}
            <Card>
                <CardContent className="p-4">
                    <div
                        onDragOver={handleDragOver}
                        onDrop={handleDrop}
                        className="border-2 border-dashed border-muted-foreground/25 rounded-lg p-6 text-center hover:border-muted-foreground/50 transition-colors cursor-pointer"
                        onClick={() => fileInputRef.current?.click()}
                    >
                        <input
                            ref={fileInputRef}
                            type="file"
                            multiple
                            accept="image/jpeg,image/png,image/webp,image/jpg"
                            onChange={handleFileSelect}
                            className="hidden"
                        />

                        <Upload className="h-8 w-8 text-muted-foreground mx-auto mb-3" />
                        <h3 className="text-base font-semibold mb-2">Upload Vehicle Images</h3>
                        <p className="text-sm text-muted-foreground mb-3">
                            Drag & drop or click to browse
                        </p>
                        <p className="text-xs text-muted-foreground">
                            JPG, PNG, WebP • Max 5MB • Up to {maxImages} images
                        </p>

                        {isUploading && (
                            <div className="mt-3">
                                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-primary mx-auto"></div>
                                <p className="text-xs text-muted-foreground mt-1">Uploading...</p>
                            </div>
                        )}
                    </div>
                </CardContent>
            </Card>

            {/* Images Preview */}
            {images.length > 0 && (
                <Card>
                    <CardContent className="p-4">
                        <div className="flex items-center justify-between mb-3">
                            <h3 className="text-base font-semibold">Uploaded Images ({images.length}/{maxImages})</h3>
                            <Badge variant="secondary" className="text-xs">
                                {images.length} images
                            </Badge>
                        </div>

                        {/* Main Image Selection */}
                        <div className="mb-4">
                            <label className="text-sm font-medium mb-2 block">Main Image</label>
                            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2">
                                {images.map((image, index) => (
                                    <div
                                        key={image}
                                        className={`relative aspect-square rounded-md border-2 overflow-hidden cursor-pointer transition-all ${mainImage === image
                                            ? 'border-primary ring-1 ring-primary'
                                            : 'border-muted hover:border-muted-foreground'
                                            }`}
                                        onClick={() => onMainImageChange(image)}
                                    >
                                        <img
                                            src={image}
                                            alt={`Vehicle image ${index + 1}`}
                                            className="w-full h-full object-cover"
                                        />
                                        {mainImage === image && (
                                            <div className="absolute top-1 left-1">
                                                <Badge className="bg-primary text-xs px-1 py-0">Main</Badge>
                                            </div>
                                        )}
                                        <button
                                            type="button"
                                            onClick={(e) => {
                                                e.stopPropagation()
                                                removeImage(image)
                                            }}
                                            className="absolute top-1 right-1 bg-destructive text-destructive-foreground rounded-full p-1 hover:bg-destructive/90 transition-colors"
                                        >
                                            <X className="h-2.5 w-2.5" />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Image List - با ارتفاع محدود و اسکرول */}
                        <div>
                            <label className="text-sm font-medium mb-2 block">All Images</label>
                            <div className="space-y-1 max-h-32 overflow-y-auto border rounded-lg p-2">
                                {images.map((image, index) => (
                                    <div
                                        key={image}
                                        className="flex items-center justify-between p-2 rounded-md border bg-card hover:bg-accent transition-colors"
                                    >
                                        <div className="flex items-center gap-2 flex-1 min-w-0">
                                            <ImageIcon className="h-3.5 w-3.5 text-muted-foreground shrink-0" />
                                            <span className="text-sm font-medium shrink-0">Image {index + 1}</span>
                                            <span className="text-xs text-muted-foreground truncate flex-1">
                                                {image.split('/').pop()}
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-2 shrink-0">
                                            {mainImage === image && (
                                                <Badge variant="default" className="text-xs px-1.5 py-0">
                                                    Main
                                                </Badge>
                                            )}
                                            <Button
                                                type="button"
                                                variant="ghost"
                                                size="sm"
                                                onClick={() => removeImage(image)}
                                                className="h-6 w-6 p-0 text-destructive hover:text-destructive hover:bg-destructive/10"
                                            >
                                                <X className="h-3 w-3" />
                                            </Button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </CardContent>
                </Card>
            )}
        </div>
    )
}