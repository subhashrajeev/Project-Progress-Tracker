interface WhatsAppOptions {
  to: string
  message: string
}

export async function sendWhatsApp({ to, message }: WhatsAppOptions) {
  // Check if Twilio is configured
  if (!process.env.TWILIO_ACCOUNT_SID || !process.env.TWILIO_AUTH_TOKEN) {
    console.warn('WhatsApp not configured. Skipping WhatsApp send.')
    return
  }

  const accountSid = process.env.TWILIO_ACCOUNT_SID
  const authToken = process.env.TWILIO_AUTH_TOKEN
  const from = process.env.TWILIO_WHATSAPP_FROM || 'whatsapp:+14155238886'

  // Format phone number for WhatsApp
  const formattedTo = to.startsWith('whatsapp:') ? to : `whatsapp:${to}`

  const url = `https://api.twilio.com/2010-04-01/Accounts/${accountSid}/Messages.json`

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Authorization': 'Basic ' + Buffer.from(`${accountSid}:${authToken}`).toString('base64'),
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: new URLSearchParams({
      From: from,
      To: formattedTo,
      Body: message,
    }),
  })

  if (!response.ok) {
    const error = await response.text()
    throw new Error(`Failed to send WhatsApp: ${error}`)
  }

  return await response.json()
}

export function createMilestoneWhatsApp(
  projectName: string,
  milestoneName: string,
  publicUrl: string
): string {
  return `🎉 *Milestone Completed!*

Great news! A milestone has been completed for your project: *${projectName}*

*Milestone:* ${milestoneName}

View the latest progress and photos on your project portal:
${publicUrl}

_Project Progress Tracker_`
}
