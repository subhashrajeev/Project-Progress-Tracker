'use client'

import { useState } from 'react'
import { Project, Task, ProjectImage } from '@/types/database'
import { Calendar, DollarSign, MapPin, CheckCircle2, Circle, Clock, ChevronLeft, ChevronRight, X } from 'lucide-react'
import { format, parseISO } from 'date-fns'
import { motion } from 'framer-motion'

interface PublicPortalProps {
  project: Project
  tasks: Task[]
  images: ProjectImage[]
}

export default function PublicPortal({ project, tasks, images }: PublicPortalProps) {
  const [selectedImage, setSelectedImage] = useState<ProjectImage | null>(null)

  const overallProgress = tasks.length > 0
    ? Math.round(tasks.reduce((sum, task) => sum + task.progress, 0) / tasks.length)
    : 0

  const completedTasks = tasks.filter(t => t.status === 'done').length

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
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{project.name}</h1>
              <p className="text-lg text-gray-600 mt-1">{project.client}</p>
            </div>
            <span
              className={`px-4 py-2 rounded-full text-sm font-medium ${
                project.status === 'active'
                  ? 'bg-green-100 text-green-800'
                  : project.status === 'completed'
                  ? 'bg-blue-100 text-blue-800'
                  : 'bg-yellow-100 text-yellow-800'
              }`}
            >
              {project.status}
            </span>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Progress Overview */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-lg shadow-lg p-6 mb-6"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Project Progress</h2>

          <div className="mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-gray-700">Overall Completion</span>
              <span className="text-2xl font-bold text-indigo-600">{overallProgress}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-4">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${overallProgress}%` }}
                transition={{ duration: 1, ease: 'easeOut' }}
                className="bg-indigo-600 h-4 rounded-full"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center">
                <CheckCircle2 className="w-8 h-8 text-green-600 mr-3" />
                <div>
                  <p className="text-sm text-gray-500">Completed Tasks</p>
                  <p className="text-2xl font-bold text-gray-900">{completedTasks} / {tasks.length}</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center">
                <Calendar className="w-8 h-8 text-blue-600 mr-3" />
                <div>
                  <p className="text-sm text-gray-500">Timeline</p>
                  <p className="text-sm font-medium text-gray-900">
                    {format(parseISO(project.start_date), 'MMM dd')} - {format(parseISO(project.end_date), 'MMM dd, yyyy')}
                  </p>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex items-center">
                <MapPin className="w-8 h-8 text-purple-600 mr-3" />
                <div>
                  <p className="text-sm text-gray-500">Location</p>
                  <p className="text-sm font-medium text-gray-900 line-clamp-2">{project.address}</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Tasks */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-lg shadow-lg p-6 mb-6"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Project Tasks</h2>

          {tasks.length === 0 ? (
            <p className="text-gray-500">No tasks available yet.</p>
          ) : (
            <div className="space-y-3">
              {tasks.map((task, index) => (
                <motion.div
                  key={task.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.1 + index * 0.05 }}
                  className="border border-gray-200 rounded-lg p-4"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-start flex-1">
                      {task.status === 'done' ? (
                        <CheckCircle2 className="w-5 h-5 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                      ) : task.status === 'in-progress' ? (
                        <Clock className="w-5 h-5 text-blue-600 mr-3 mt-0.5 flex-shrink-0" />
                      ) : (
                        <Circle className="w-5 h-5 text-gray-400 mr-3 mt-0.5 flex-shrink-0" />
                      )}
                      <div className="flex-1">
                        <h3 className="font-medium text-gray-900">{task.title}</h3>
                        {task.description && (
                          <p className="text-sm text-gray-600 mt-1">{task.description}</p>
                        )}
                        <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                          {task.assignee && <span>Assignee: {task.assignee}</span>}
                          {task.due_date && (
                            <span>Due: {format(parseISO(task.due_date), 'MMM dd, yyyy')}</span>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="ml-4 text-right">
                      <span
                        className={`inline-block px-3 py-1 rounded-full text-xs font-medium ${
                          task.status === 'done'
                            ? 'bg-green-100 text-green-800'
                            : task.status === 'in-progress'
                            ? 'bg-blue-100 text-blue-800'
                            : 'bg-gray-100 text-gray-800'
                        }`}
                      >
                        {task.status.replace('-', ' ')}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-indigo-600 h-2 rounded-full transition-all"
                        style={{ width: `${task.progress}%` }}
                      />
                    </div>
                    <span className="text-sm font-medium text-gray-700 w-12 text-right">
                      {task.progress}%
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>

        {/* Photos */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-lg shadow-lg p-6"
        >
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Project Photos</h2>

          {images.length === 0 ? (
            <p className="text-gray-500">No photos available yet.</p>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {images.map((image, index) => (
                <motion.div
                  key={image.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 + index * 0.05 }}
                  className="cursor-pointer group"
                  onClick={() => setSelectedImage(image)}
                >
                  <div className="aspect-square bg-gray-200 rounded-lg overflow-hidden">
                    <img
                      src={image.url}
                      alt={image.caption || 'Project photo'}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                    />
                  </div>
                  {image.caption && (
                    <p className="mt-2 text-sm text-gray-600 line-clamp-2">{image.caption}</p>
                  )}
                  <p className="text-xs text-gray-400 mt-1">
                    {format(parseISO(image.uploaded_at), 'MMM dd, yyyy')}
                  </p>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </main>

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
              alt={selectedImage.caption || 'Project photo'}
              className="w-full h-auto max-h-[70vh] object-contain rounded-lg mb-4"
            />
            {selectedImage.caption && (
              <div className="bg-white rounded-lg p-4">
                <p className="text-gray-900">{selectedImage.caption}</p>
                <p className="text-sm text-gray-500 mt-2">
                  {format(parseISO(selectedImage.uploaded_at), 'MMMM dd, yyyy')}
                </p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="mt-12 pb-8 text-center text-gray-600">
        <p className="text-sm">Powered by Project Progress Tracker</p>
      </footer>
    </div>
  )
}
