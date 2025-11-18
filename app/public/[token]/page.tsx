import { createClient } from '@/lib/supabase-server'
import { notFound } from 'next/navigation'
import PublicPortal from '@/components/PublicPortal'

export default async function PublicProjectPage({ params }: { params: { token: string } }) {
  const supabase = await createClient()

  // Fetch project by public token
  const { data: project } = await supabase
    .from('projects')
    .select('*')
    .eq('public_token', params.token)
    .single()

  if (!project) {
    notFound()
  }

  const { data: tasks } = await supabase
    .from('tasks')
    .select('*')
    .eq('project_id', project.id)
    .order('sort_order', { ascending: true })

  const { data: images } = await supabase
    .from('project_images')
    .select('*')
    .eq('project_id', project.id)
    .order('uploaded_at', { ascending: false })

  return (
    <PublicPortal
      project={project}
      tasks={tasks || []}
      images={images || []}
    />
  )
}
