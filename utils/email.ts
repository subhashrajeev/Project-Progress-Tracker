import nodemailer from 'nodemailer'

interface EmailOptions {
  to: string
  subject: string
  html: string
}

export async function sendEmail({ to, subject, html }: EmailOptions) {
  // Check if email is configured
  if (!process.env.SMTP_HOST || !process.env.SMTP_USER) {
    console.warn('Email not configured. Skipping email send.')
    return
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: parseInt(process.env.SMTP_PORT || '587'),
    secure: process.env.SMTP_PORT === '465',
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASSWORD,
    },
  })

  await transporter.sendMail({
    from: process.env.SMTP_USER,
    to,
    subject,
    html,
  })
}

export function createMilestoneEmail(
  projectName: string,
  milestoneName: string,
  publicUrl: string
): string {
  return `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background-color: #4F46E5; color: white; padding: 20px; text-align: center; }
        .content { background-color: #f9f9f9; padding: 20px; }
        .button { display: inline-block; padding: 12px 24px; background-color: #4F46E5; color: white; text-decoration: none; border-radius: 5px; margin-top: 20px; }
        .footer { text-align: center; margin-top: 20px; font-size: 12px; color: #666; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>Milestone Completed!</h1>
        </div>
        <div class="content">
          <h2>Great news!</h2>
          <p>A milestone has been completed for your project: <strong>${projectName}</strong></p>
          <p><strong>Milestone:</strong> ${milestoneName}</p>
          <p>You can view the latest progress and photos on your project portal:</p>
          <a href="${publicUrl}" class="button">View Project Progress</a>
        </div>
        <div class="footer">
          <p>Project Progress Tracker - Keep track of your interior projects</p>
        </div>
      </div>
    </body>
    </html>
  `
}
