'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Project, Task, ProjectImage } from '@/types/database'
import { ArrowLeft, Calendar, DollarSign, MapPin, Phone, Mail, ExternalLink } from 'lucide-react'
import { format } from 'date-fns'
import TaskList from './TaskList'
import ImageGallery from './ImageGallery'
import Timeline from './Timeline'

interface ProjectDetailsProps {
  project: Project
  tasks: Task[]
  images: ProjectImage[]
}

export default function ProjectDetails({ project, tasks, images }: ProjectDetailsProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'tasks' | 'images' | 'timeline'>('overview')

  const overallProgress = tasks.length > 0
    ? Math.round(tasks.reduce((sum, task) => sum + task.progress, 0) / tasks.length)
    : 0

  const publicUrl = `${process.env.NEXT_PUBLIC_APP_URL || window.location.origin}/public/${project.public_token}`

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-6">
        <Link
          href="/dashboard"
          className="inline-flex items-center text-indigo-600 hover:text-indigo-700"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Dashboard
        </Link>
      </div>

      {/* Project Header */}
      <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
        <div className="flex justify-between items-start mb-4">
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
                : project.status === 'on-hold'
                ? 'bg-yellow-100 text-yellow-800'
                : 'bg-gray-100 text-gray-800'
            }`}
          >
            {project.status}
          </span>
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-gray-700">Overall Progress</span>
            <span className="text-sm font-medium text-gray-700">{overallProgress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3">
            <div
              className="bg-indigo-600 h-3 rounded-full transition-all duration-300"
              style={{ width: `${overallProgress}%` }}
            />
          </div>
        </div>

        {/* Project Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="flex items-start">
            <MapPin className="w-5 h-5 text-gray-400 mr-2 mt-0.5" />
            <div>
              <p className="text-sm text-gray-500">Address</p>
              <p className="text-sm text-gray-900">{project.address}</p>
            </div>
          </div>

          <div className="flex items-start">
            <Calendar className="w-5 h-5 text-gray-400 mr-2 mt-0.5" />
            <div>
              <p className="text-sm text-gray-500">Duration</p>
              <p className="text-sm text-gray-900">
                {format(new Date(project.start_date), 'MMM dd, yyyy')} - {format(new Date(project.end_date), 'MMM dd, yyyy')}
              </p>
            </div>
          </div>

          {project.budget && (
            <div className="flex items-start">
              <DollarSign className="w-5 h-5 text-gray-400 mr-2 mt-0.5" />
              <div>
                <p className="text-sm text-gray-500">Budget</p>
                <p className="text-sm text-gray-900">${project.budget.toLocaleString()}</p>
              </div>
            </div>
          )}

          <div>
            <p className="text-sm text-gray-500 mb-1">Public Link</p>
            <a
              href={publicUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center text-sm text-indigo-600 hover:text-indigo-700"
            >
              <ExternalLink className="w-4 h-4 mr-1" />
              View Public Portal
            </a>
          </div>
        </div>

        {/* Contact Info */}
        {(project.contact_name || project.contact_email || project.contact_phone) && (
          <div className="mt-6 pt-6 border-t border-gray-200">
            <h3 className="text-sm font-medium text-gray-700 mb-3">Contact Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {project.contact_name && (
                <div>
                  <p className="text-sm text-gray-500">Name</p>
                  <p className="text-sm text-gray-900">{project.contact_name}</p>
                </div>
              )}
              {project.contact_email && (
                <div className="flex items-start">
                  <Mail className="w-4 h-4 text-gray-400 mr-2 mt-0.5" />
                  <div>
                    <p className="text-sm text-gray-500">Email</p>
                    <a href={`mailto:${project.contact_email}`} className="text-sm text-indigo-600 hover:text-indigo-700">
                      {project.contact_email}
                    </a>
                  </div>
                </div>
              )}
              {project.contact_phone && (
                <div className="flex items-start">
                  <Phone className="w-4 h-4 text-gray-400 mr-2 mt-0.5" />
                  <div>
                    <p className="text-sm text-gray-500">Phone</p>
                    <a href={`tel:${project.contact_phone}`} className="text-sm text-indigo-600 hover:text-indigo-700">
                      {project.contact_phone}
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className="bg-white rounded-lg shadow-lg mb-6">
        <div className="border-b border-gray-200">
          <nav className="flex -mb-px">
            {[
              { id: 'overview', label: 'Overview' },
              { id: 'tasks', label: 'Tasks' },
              { id: 'images', label: 'Photos' },
              { id: 'timeline', label: 'Timeline' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-6 py-3 text-sm font-medium border-b-2 transition ${
                  activeTab === tab.id
                    ? 'border-indigo-600 text-indigo-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">Quick Stats</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-500">Total Tasks</p>
                    <p className="text-2xl font-semibold text-gray-900">{tasks.length}</p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-500">Completed Tasks</p>
                    <p className="text-2xl font-semibold text-gray-900">
                      {tasks.filter(t => t.status === 'done').length}
                    </p>
                  </div>
                  <div className="bg-gray-50 rounded-lg p-4">
                    <p className="text-sm text-gray-500">Photos Uploaded</p>
                    <p className="text-2xl font-semibold text-gray-900">{images.length}</p>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4">Recent Activity</h3>
                <div className="space-y-3">
                  {images.slice(0, 3).map((image) => (
                    <div key={image.id} className="flex items-center text-sm text-gray-600">
                      <div className="w-2 h-2 bg-indigo-600 rounded-full mr-3"></div>
                      Photo uploaded: {image.caption || 'No caption'}
                      <span className="ml-auto text-gray-400">
                        {format(new Date(image.uploaded_at), 'MMM dd, yyyy')}
                      </span>
                    </div>
                  ))}
                  {tasks.filter(t => t.status === 'done').slice(0, 3).map((task) => (
                    <div key={task.id} className="flex items-center text-sm text-gray-600">
                      <div className="w-2 h-2 bg-green-600 rounded-full mr-3"></div>
                      Task completed: {task.title}
                      <span className="ml-auto text-gray-400">
                        {format(new Date(task.updated_at), 'MMM dd, yyyy')}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'tasks' && <TaskList projectId={project.id} initialTasks={tasks} />}
          {activeTab === 'images' && <ImageGallery projectId={project.id} initialImages={images} />}
          {activeTab === 'timeline' && <Timeline tasks={tasks} project={project} />}
        </div>
      </div>
    </div>
  )
}
