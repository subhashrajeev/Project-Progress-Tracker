'use client'

import { useState } from 'react'
import { Task } from '@/types/database'
import { supabase } from '@/lib/supabase'
import { Plus, Trash2, Calendar } from 'lucide-react'
import { format } from 'date-fns'

interface TaskListProps {
  projectId: string
  initialTasks: Task[]
}

export default function TaskList({ projectId, initialTasks }: TaskListProps) {
  const [tasks, setTasks] = useState(initialTasks)
  const [showNewTask, setShowNewTask] = useState(false)
  const [newTaskTitle, setNewTaskTitle] = useState('')
  const [loading, setLoading] = useState(false)

  const handleAddTask = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!newTaskTitle.trim()) return

    setLoading(true)
    try {
      const { data, error } = await supabase
        .from('tasks')
        .insert([{
          project_id: projectId,
          title: newTaskTitle,
          status: 'todo',
          progress: 0,
          sort_order: tasks.length,
        }])
        .select()
        .single()

      if (error) throw error

      setTasks([...tasks, data])
      setNewTaskTitle('')
      setShowNewTask(false)
    } catch (error) {
      console.error('Error adding task:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleUpdateTask = async (taskId: string, updates: Partial<Task>) => {
    try {
      const { error } = await supabase
        .from('tasks')
        .update(updates)
        .eq('id', taskId)

      if (error) throw error

      setTasks(tasks.map(task =>
        task.id === taskId ? { ...task, ...updates } : task
      ))
    } catch (error) {
      console.error('Error updating task:', error)
    }
  }

  const handleDeleteTask = async (taskId: string) => {
    if (!confirm('Are you sure you want to delete this task?')) return

    try {
      const { error } = await supabase
        .from('tasks')
        .delete()
        .eq('id', taskId)

      if (error) throw error

      setTasks(tasks.filter(task => task.id !== taskId))
    } catch (error) {
      console.error('Error deleting task:', error)
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-medium text-gray-900">Tasks</h3>
        <button
          onClick={() => setShowNewTask(true)}
          className="inline-flex items-center px-3 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition text-sm"
        >
          <Plus className="w-4 h-4 mr-1" />
          Add Task
        </button>
      </div>

      {showNewTask && (
        <form onSubmit={handleAddTask} className="bg-gray-50 rounded-lg p-4 mb-4">
          <input
            type="text"
            value={newTaskTitle}
            onChange={(e) => setNewTaskTitle(e.target.value)}
            placeholder="Task title..."
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 text-gray-900 mb-3"
            autoFocus
          />
          <div className="flex gap-2">
            <button
              type="submit"
              disabled={loading || !newTaskTitle.trim()}
              className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 disabled:opacity-50 text-sm"
            >
              Add
            </button>
            <button
              type="button"
              onClick={() => {
                setShowNewTask(false)
                setNewTaskTitle('')
              }}
              className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300 text-sm"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <div className="space-y-3">
        {tasks.map((task) => (
          <div key={task.id} className="bg-white border border-gray-200 rounded-lg p-4">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <input
                  type="text"
                  value={task.title}
                  onChange={(e) => handleUpdateTask(task.id, { title: e.target.value })}
                  className="font-medium text-gray-900 border-none focus:outline-none focus:ring-2 focus:ring-indigo-500 rounded px-2 -ml-2 w-full"
                />
                {task.description && (
                  <p className="text-sm text-gray-600 mt-1">{task.description}</p>
                )}
              </div>
              <button
                onClick={() => handleDeleteTask(task.id)}
                className="ml-2 text-red-600 hover:text-red-700"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-3">
              <div>
                <label className="block text-xs text-gray-500 mb-1">Assignee</label>
                <input
                  type="text"
                  value={task.assignee || ''}
                  onChange={(e) => handleUpdateTask(task.id, { assignee: e.target.value })}
                  placeholder="Assign to..."
                  className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-indigo-500 text-gray-900"
                />
              </div>

              <div>
                <label className="block text-xs text-gray-500 mb-1">Due Date</label>
                <input
                  type="date"
                  value={task.due_date || ''}
                  onChange={(e) => handleUpdateTask(task.id, { due_date: e.target.value })}
                  className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-indigo-500 text-gray-900"
                />
              </div>

              <div>
                <label className="block text-xs text-gray-500 mb-1">Status</label>
                <select
                  value={task.status}
                  onChange={(e) => handleUpdateTask(task.id, {
                    status: e.target.value as any,
                    progress: e.target.value === 'done' ? 100 : task.progress
                  })}
                  className="w-full px-2 py-1 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-indigo-500 text-gray-900"
                >
                  <option value="todo">To Do</option>
                  <option value="in-progress">In Progress</option>
                  <option value="done">Done</option>
                </select>
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="text-xs text-gray-500">Progress</label>
                <span className="text-xs font-medium text-gray-700">{task.progress}%</span>
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={task.progress}
                  onChange={(e) => handleUpdateTask(task.id, {
                    progress: parseInt(e.target.value),
                    status: parseInt(e.target.value) === 100 ? 'done' : task.status
                  })}
                  className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                />
              </div>
            </div>
          </div>
        ))}

        {tasks.length === 0 && !showNewTask && (
          <div className="text-center py-12 text-gray-500">
            No tasks yet. Add your first task to get started!
          </div>
        )}
      </div>
    </div>
  )
}
