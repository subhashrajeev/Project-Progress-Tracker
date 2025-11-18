'use client'

import { useState, useRef } from 'react'
import { ProjectImage } from '@/types/database'
import { supabase } from '@/lib/supabase'
import { Upload, X, ChevronLeft, ChevronRight } from 'lucide-react'
import { format } from 'date-fns'
import Image from 'next/image'

interface ImageGalleryProps {
  projectId: string
  initialImages: ProjectImage[]
}

export default function ImageGallery({ projectId, initialImages }: ImageGalleryProps) {
  const [images, setImages] = useState(initialImages)
  const [uploading, setUploading] = useState(false)
  const [selectedImage, setSelectedImage] = useState<ProjectImage | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (!files || files.length === 0) return

    setUploading(true)

    try {
      const { data: { user } } = await supabase.auth.getUser()

      for (const file of Array.from(files)) {
        const fileExt = file.name.split('.').pop()
        const fileName = `${projectId}/${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`

        // Upload to Supabase Storage
        const { data: uploadData, error: uploadError } = await supabase.storage
          .from('project-images')
          .upload(fileName, file)

        if (uploadError) throw uploadError

        // Get public URL
        const { data: { publicUrl } } = supabase.storage
          .from('project-images')
          .getPublicUrl(fileName)

        // Save to database
        const { data: imageData, error: dbError } = await supabase
          .from('project_images')
          .insert([{
            project_id: projectId,
            url: publicUrl,
            uploaded_by: user?.id,
          }])
          .select()
          .single()

        if (dbError) throw dbError

        setImages([imageData, ...images])
      }
    } catch (error) {
      console.error('Error uploading image:', error)
      alert('Failed to upload image. Please try again.')
    } finally {
      setUploading(false)
      if (fileInputRef.current) {
        fileInputRef.current.value = ''
      }
    }
  }

  const handleUpdateCaption = async (imageId: string, caption: string) => {
    try {
      const { error } = await supabase
        .from('project_images')
        .update({ caption })
        .eq('id', imageId)

      if (error) throw error

      setImages(images.map(img =>
        img.id === imageId ? { ...img, caption } : img
      ))
    } catch (error) {
      console.error('Error updating caption:', error)
    }
  }

  const handleDeleteImage = async (imageId: string) => {
    if (!confirm('Are you sure you want to delete this image?')) return

    try {
      const { error } = await supabase
        .from('project_images')
        .delete()
        .eq('id', imageId)

      if (error) throw error

      setImages(images.filter(img => img.id !== imageId))
      if (selectedImage?.id === imageId) {
        setSelectedImage(null)
      }
    } catch (error) {
      console.error('Error deleting image:', error)
    }
  }

  const navigateImage = (direction: 'prev' | 'next') => {
    if (!selectedImage) return
    const currentIndex = images.findIndex(img => img.id === selectedImage.id)
    if (direction === 'prev' && currentIndex > 0) {
      setSelectedImage(images[currentIndex - 1])
    } else if (direction === 'next' && currentIndex < images.length - 1) {
      setSelectedImage(images[currentIndex + 1])
    }
  }

  return (
    <div>
      <div className="mb-6">
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          onChange={handleFileUpload}
          className="hidden"
          id="image-upload"
        />
        <label
          htmlFor="image-upload"
          className="inline-flex items-center px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 cursor-pointer transition"
        >
          <Upload className="w-4 h-4 mr-2" />
          {uploading ? 'Uploading...' : 'Upload Photos'}
        </label>
      </div>

      {images.length === 0 ? (
        <div className="text-center py-12 text-gray-500">
          No photos yet. Upload your first project photo!
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {images.map((image) => (
            <div
              key={image.id}
              className="relative group cursor-pointer"
              onClick={() => setSelectedImage(image)}
            >
              <div className="aspect-square bg-gray-200 rounded-lg overflow-hidden">
                <img
                  src={image.url}
                  alt={image.caption || 'Project image'}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                />
              </div>
              {image.caption && (
                <p className="mt-2 text-sm text-gray-600 line-clamp-2">{image.caption}</p>
              )}
              <p className="text-xs text-gray-400 mt-1">
                {format(new Date(image.uploaded_at), 'MMM dd, yyyy')}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Image Modal */}
      {selectedImage && (
        <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center p-4">
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 text-white hover:text-gray-300"
          >
            <X className="w-8 h-8" />
          </button>

          <button
            onClick={() => navigateImage('prev')}
            className="absolute left-4 text-white hover:text-gray-300 disabled:opacity-30"
            disabled={images.findIndex(img => img.id === selectedImage.id) === 0}
          >
            <ChevronLeft className="w-12 h-12" />
          </button>

          <button
            onClick={() => navigateImage('next')}
            className="absolute right-4 text-white hover:text-gray-300 disabled:opacity-30"
            disabled={images.findIndex(img => img.id === selectedImage.id) === images.length - 1}
          >
            <ChevronRight className="w-12 h-12" />
          </button>

          <div className="max-w-4xl w-full">
            <img
              src={selectedImage.url}
              alt={selectedImage.caption || 'Project image'}
              className="w-full h-auto max-h-[70vh] object-contain rounded-lg mb-4"
            />
            <div className="bg-white rounded-lg p-4">
              <input
                type="text"
                value={selectedImage.caption || ''}
                onChange={(e) => handleUpdateCaption(selectedImage.id, e.target.value)}
                placeholder="Add a caption..."
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900 mb-2"
              />
              <div className="flex justify-between items-center">
                <p className="text-sm text-gray-500">
                  {format(new Date(selectedImage.uploaded_at), 'MMMM dd, yyyy')}
                </p>
                <button
                  onClick={() => handleDeleteImage(selectedImage.id)}
                  className="px-3 py-1 bg-red-600 text-white rounded-md hover:bg-red-700 text-sm"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
