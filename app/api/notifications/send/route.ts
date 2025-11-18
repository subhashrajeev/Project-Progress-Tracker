import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase-server'
import { sendEmail } from '@/utils/email'
import { sendWhatsApp } from '@/utils/whatsapp'

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()

    // Check authentication
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { projectId, milestoneId, type, recipient, message } = body

    if (!type || !recipient || !message) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    let success = false
    let error = null

    // Send notification based on type
    if (type === 'email') {
      try {
        await sendEmail({
          to: recipient,
          subject: 'Project Milestone Update',
          html: message,
        })
        success = true
      } catch (err: any) {
        error = err.message
      }
    } else if (type === 'whatsapp') {
      try {
        await sendWhatsApp({
          to: recipient,
          message,
        })
        success = true
      } catch (err: any) {
        error = err.message
      }
    }

    // Log notification
    await supabase.from('notifications').insert([{
      project_id: projectId,
      milestone_id: milestoneId,
      type,
      recipient,
      message,
      status: success ? 'sent' : 'failed',
    }])

    if (success) {
      return NextResponse.json({ success: true })
    } else {
      return NextResponse.json(
        { error: error || 'Failed to send notification' },
        { status: 500 }
      )
    }
  } catch (error: any) {
    console.error('Notification error:', error)
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 }
    )
  }
}
