'use client'

import { Task, Project } from '@/types/database'
import { format, differenceInDays, parseISO } from 'date-fns'

interface TimelineProps {
  tasks: Task[]
  project: Project
}

export default function Timeline({ tasks, project }: TimelineProps) {
  const startDate = parseISO(project.start_date)
  const endDate = parseISO(project.end_date)
  const totalDays = differenceInDays(endDate, startDate)
  const today = new Date()
  const daysElapsed = Math.min(differenceInDays(today, startDate), totalDays)
  const progressPercentage = Math.max(0, Math.min(100, (daysElapsed / totalDays) * 100))

  const getTaskPosition = (task: Task) => {
    if (!task.due_date) return null

    const taskDate = parseISO(task.due_date)
    const daysFromStart = differenceInDays(taskDate, startDate)
    const position = (daysFromStart / totalDays) * 100

    return Math.max(0, Math.min(100, position))
  }

  const sortedTasks = tasks
    .filter(task => task.due_date)
    .sort((a, b) => {
      if (!a.due_date || !b.due_date) return 0
      return parseISO(a.due_date).getTime() - parseISO(b.due_date).getTime()
    })

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-medium text-gray-900 mb-4">Project Timeline</h3>

        {/* Timeline header */}
        <div className="flex justify-between text-sm text-gray-600 mb-2">
          <span>{format(startDate, 'MMM dd, yyyy')}</span>
          <span>{format(endDate, 'MMM dd, yyyy')}</span>
        </div>

        {/* Main timeline */}
        <div className="relative h-12 bg-gray-200 rounded-full overflow-hidden mb-8">
          {/* Progress bar */}
          <div
            className="absolute top-0 left-0 h-full bg-indigo-600 transition-all duration-300"
            style={{ width: `${progressPercentage}%` }}
          />

          {/* Today marker */}
          {daysElapsed >= 0 && daysElapsed <= totalDays && (
            <div
              className="absolute top-0 bottom-0 w-1 bg-red-500"
              style={{ left: `${progressPercentage}%` }}
            >
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-xs text-red-600 font-medium whitespace-nowrap">
                Today
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Task timeline */}
      <div>
        <h4 className="text-md font-medium text-gray-900 mb-4">Task Schedule</h4>

        {sortedTasks.length === 0 ? (
          <p className="text-sm text-gray-500">No tasks with due dates yet.</p>
        ) : (
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gray-300" />

            {/* Tasks */}
            <div className="space-y-4">
              {sortedTasks.map((task) => {
                const position = getTaskPosition(task)
                const taskDate = task.due_date ? parseISO(task.due_date) : null
                const isPast = taskDate ? taskDate < today : false
                const isFuture = taskDate ? taskDate > today : false

                return (
                  <div key={task.id} className="relative pl-10">
                    {/* Timeline dot */}
                    <div
                      className={`absolute left-2.5 top-2 w-3 h-3 rounded-full border-2 ${
                        task.status === 'done'
                          ? 'bg-green-500 border-green-500'
                          : task.status === 'in-progress'
                          ? 'bg-blue-500 border-blue-500'
                          : isPast
                          ? 'bg-red-100 border-red-500'
                          : 'bg-gray-100 border-gray-400'
                      }`}
                    />

                    {/* Task card */}
                    <div
                      className={`bg-white border rounded-lg p-3 ${
                        task.status === 'done'
                          ? 'border-green-200'
                          : task.status === 'in-progress'
                          ? 'border-blue-200'
                          : isPast
                          ? 'border-red-200'
                          : 'border-gray-200'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <h5 className="font-medium text-gray-900">{task.title}</h5>
                          {task.assignee && (
                            <p className="text-sm text-gray-600 mt-1">
                              Assigned to: {task.assignee}
                            </p>
                          )}
                          <div className="flex items-center gap-3 mt-2 text-sm">
                            <span className="text-gray-500">
                              Due: {taskDate ? format(taskDate, 'MMM dd, yyyy') : 'No date'}
                            </span>
                            <span
                              className={`px-2 py-0.5 rounded-full text-xs font-medium ${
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
                        <div className="ml-4 text-right">
                          <div className="text-sm font-medium text-gray-900">
                            {task.progress}%
                          </div>
                          <div className="w-16 h-2 bg-gray-200 rounded-full mt-1 overflow-hidden">
                            <div
                              className="h-full bg-indigo-600 rounded-full transition-all"
                              style={{ width: `${task.progress}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        )}
      </div>

      {/* Project milestones */}
      <div className="mt-8 pt-6 border-t border-gray-200">
        <h4 className="text-md font-medium text-gray-900 mb-4">Project Milestones</h4>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-sm text-gray-500">Project Start</p>
            <p className="text-lg font-semibold text-gray-900">
              {format(startDate, 'MMM dd, yyyy')}
            </p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-sm text-gray-500">Days Elapsed</p>
            <p className="text-lg font-semibold text-gray-900">
              {Math.max(0, daysElapsed)} / {totalDays} days
            </p>
          </div>
          <div className="bg-gray-50 rounded-lg p-4">
            <p className="text-sm text-gray-500">Project End</p>
            <p className="text-lg font-semibold text-gray-900">
              {format(endDate, 'MMM dd, yyyy')}
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
