import { createClient } from '@/lib/supabase-server'
import { notFound } from 'next/navigation'
import ProjectDetails from '@/components/ProjectDetails'

export default async function ProjectPage({ params }: { params: { id: string } }) {
  const supabase = await createClient()

  const { data: project } = await supabase
    .from('projects')
    .select('*')
    .eq('id', params.id)
    .single()

  if (!project) {
    notFound()
  }

  const { data: tasks } = await supabase
    .from('tasks')
    .select('*')
    .eq('project_id', params.id)
    .order('sort_order', { ascending: true })

  const { data: images } = await supabase
    .from('project_images')
    .select('*')
    .eq('project_id', params.id)
    .order('uploaded_at', { ascending: false })

  return (
    <ProjectDetails
      project={project}
      tasks={tasks || []}
      images={images || []}
    />
  )
}
