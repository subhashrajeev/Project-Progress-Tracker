# Project Progress Tracker

A full-stack web application for tracking interior project progress with client portals, task management, photo galleries, and automated notifications.

## Features

- **Project Management**: Create and manage interior projects with client details, budgets, timelines
- **Task Tracking**: Organize tasks with assignees, due dates, status tracking, and progress percentages
- **Photo Gallery**: Upload daily progress photos with captions and timestamps
- **Client Portal**: Shareable public links for clients to view project progress (read-only)
- **Timeline Visualization**: Gantt-like timeline showing project milestones and task schedules
- **Notifications**: Email and WhatsApp notifications for milestone completions
- **Beautiful UI**: Modern, responsive interface with smooth animations using Framer Motion

## Tech Stack

- **Frontend**: Next.js 14 (App Router), TypeScript, TailwindCSS
- **Backend**: Next.js API Routes
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Storage**: Supabase Storage (for project images)
- **Animations**: Framer Motion
- **Email**: Nodemailer (SMTP)
- **WhatsApp**: Twilio API (optional)

## Prerequisites

- Node.js 18+ and npm
- A Supabase account (free tier works)
- SMTP credentials for email notifications (optional)
- Twilio account for WhatsApp notifications (optional)

## Installation

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd project-progress-tracker
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Go to **SQL Editor** and run the migration script from `supabase/migrations/001_initial_schema.sql`
3. Go to **Storage** and create a new public bucket named `project-images`
4. Configure storage policies:

```sql
-- Allow authenticated users to upload
CREATE POLICY "Authenticated users can upload images"
ON storage.objects FOR INSERT
TO authenticated
WITH CHECK (bucket_id = 'project-images');

-- Allow public read access
CREATE POLICY "Public can view images"
ON storage.objects FOR SELECT
TO public
USING (bucket_id = 'project-images');

-- Allow users to delete their own images
CREATE POLICY "Users can delete their images"
ON storage.objects FOR DELETE
TO authenticated
USING (bucket_id = 'project-images');
```

5. Get your project credentials:
   - Go to **Settings** > **API**
   - Copy the `Project URL` and `anon public` key

### 4. Configure environment variables

Create a `.env.local` file in the root directory:

```bash
cp .env.example .env.local
```

Edit `.env.local` with your credentials:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=your-supabase-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key

# Email Configuration (Optional - for notifications)
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=your-app-password

# WhatsApp Configuration (Optional - using Twilio)
TWILIO_ACCOUNT_SID=your-twilio-account-sid
TWILIO_AUTH_TOKEN=your-twilio-auth-token
TWILIO_WHATSAPP_FROM=whatsapp:+14155238886

# App Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

#### Gmail SMTP Setup (Optional)

If using Gmail for notifications:
1. Enable 2-factor authentication on your Google account
2. Generate an App Password: [myaccount.google.com/apppasswords](https://myaccount.google.com/apppasswords)
3. Use the generated password as `SMTP_PASSWORD`

#### Twilio WhatsApp Setup (Optional)

1. Sign up at [twilio.com](https://www.twilio.com)
2. Get a WhatsApp-enabled phone number
3. Configure your Twilio sandbox or approved sender
4. Copy Account SID and Auth Token from the console

### 5. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Usage

### For Project Managers

1. **Sign Up/Login**: Create an account or log in at `/login`
2. **Create Project**: Click "New Project" and fill in client details, budget, timeline
3. **Add Tasks**: Navigate to a project and add tasks with assignees and due dates
4. **Upload Photos**: Upload progress photos with captions in the Photos tab
5. **Share with Client**: Copy the public portal link and send to your client
6. **Track Progress**: View timeline and overall progress on the dashboard

### For Clients (Public Portal)

1. Receive a unique link from your project manager (format: `/public/[token]`)
2. View project progress, tasks, and photos (read-only)
3. No login required - protected by unique token

## Deployment on Vercel

### 1. Push to GitHub

```bash
git add .
git commit -m "Initial commit"
git push origin main
```

### 2. Deploy to Vercel

1. Go to [vercel.com](https://vercel.com) and sign in
2. Click "New Project"
3. Import your GitHub repository
4. Configure environment variables:
   - Add all variables from `.env.local` in the Vercel dashboard
   - Update `NEXT_PUBLIC_APP_URL` to your Vercel deployment URL (e.g., `https://your-app.vercel.app`)
5. Click "Deploy"

### 3. Post-deployment

1. Once deployed, update `NEXT_PUBLIC_APP_URL` in Vercel environment variables to your actual domain
2. Redeploy the application
3. Update Supabase authentication settings:
   - Go to **Authentication** > **URL Configuration**
   - Add your Vercel URL to "Site URL"
   - Add `https://your-app.vercel.app/**` to "Redirect URLs"

## Project Structure

```
project-progress-tracker/
├── app/
│   ├── api/
│   │   └── notifications/       # API routes for notifications
│   ├── dashboard/
│   │   ├── projects/
│   │   │   ├── new/            # Create new project
│   │   │   └── [id]/           # Project details
│   │   ├── layout.tsx          # Dashboard layout with auth
│   │   └── page.tsx            # Dashboard home
│   ├── login/                  # Login page
│   ├── signup/                 # Signup page
│   ├── public/
│   │   └── [token]/            # Public client portal
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── ImageGallery.tsx        # Photo upload and gallery
│   ├── Navigation.tsx          # Main navigation
│   ├── ProjectDetails.tsx      # Project detail view
│   ├── PublicPortal.tsx        # Client-facing portal
│   ├── TaskList.tsx            # Task management
│   └── Timeline.tsx            # Gantt-like timeline
├── lib/
│   ├── supabase.ts             # Supabase client
│   ├── supabase-server.ts      # Server-side Supabase client
│   └── supabase-middleware.ts  # Auth middleware
├── types/
│   └── database.ts             # TypeScript types
├── utils/
│   ├── email.ts                # Email utilities
│   └── whatsapp.ts             # WhatsApp utilities
├── supabase/
│   └── migrations/
│       └── 001_initial_schema.sql
├── middleware.ts               # Next.js middleware
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── README.md
```

## Database Schema

### Projects
- `id`: UUID (primary key)
- `name`: Project name
- `client`: Client name
- `address`: Project address
- `start_date`, `end_date`: Timeline
- `budget`: Project budget
- `status`: active | completed | on-hold | cancelled
- `contact_name`, `contact_email`, `contact_phone`: Client contact info
- `public_token`: Unique token for public access
- `created_by`: User ID
- Timestamps: `created_at`, `updated_at`

### Tasks
- `id`: UUID (primary key)
- `project_id`: Foreign key to projects
- `title`, `description`: Task details
- `assignee`: Person assigned
- `due_date`: Due date
- `status`: todo | in-progress | done
- `progress`: 0-100 percentage
- `sort_order`: For ordering
- Timestamps: `created_at`, `updated_at`

### Project Images
- `id`: UUID (primary key)
- `project_id`: Foreign key to projects
- `url`: Supabase storage URL
- `caption`: Optional caption
- `uploaded_by`: User ID
- `uploaded_at`: Timestamp

### Milestones
- `id`: UUID (primary key)
- `project_id`: Foreign key to projects
- `title`, `description`: Milestone details
- `target_date`: Target completion date
- `completed`: Boolean
- `completed_at`: Completion timestamp
- `notify_client`: Whether to send notification

### Notifications
- `id`: UUID (primary key)
- `project_id`, `milestone_id`: Foreign keys
- `type`: email | whatsapp
- `recipient`: Email or phone number
- `message`: Notification content
- `status`: sent | failed | pending
- `sent_at`: Timestamp

## API Endpoints

### POST /api/notifications/send

Send email or WhatsApp notification.

**Request Body:**
```json
{
  "projectId": "uuid",
  "milestoneId": "uuid",
  "type": "email" | "whatsapp",
  "recipient": "email@example.com" | "+1234567890",
  "message": "Notification message"
}
```

**Response:**
```json
{
  "success": true
}
```

## Security

- **Authentication**: Supabase Auth with JWT tokens
- **Row Level Security (RLS)**: Enabled on all tables
- **Public Portal**: Token-based access (no authentication required)
- **API Routes**: Protected with authentication middleware
- **Environment Variables**: Sensitive data stored securely

## Features in Detail

### Task Management
- Create, update, delete tasks
- Set assignees and due dates
- Track progress with percentage slider
- Status tracking (todo, in-progress, done)
- Real-time updates

### Photo Gallery
- Upload multiple photos at once
- Add/edit captions
- Full-screen image viewer with navigation
- Chronological ordering
- Responsive grid layout

### Timeline Visualization
- Visual project timeline with progress bar
- Task scheduling with due dates
- "Today" marker
- Milestone tracking
- Color-coded task status

### Public Client Portal
- No login required
- Unique, shareable URL per project
- Real-time progress updates
- View tasks and photos
- Beautiful, mobile-responsive design
- Animated UI with Framer Motion

### Notifications
- Email notifications for milestones
- WhatsApp notifications (optional)
- Customizable message templates
- Notification history tracking

## Customization

### Styling
- Edit `tailwind.config.ts` for theme customization
- Modify `app/globals.css` for global styles
- Components use TailwindCSS utility classes

### Email Templates
- Customize email HTML in `utils/email.ts`
- Modify `createMilestoneEmail` function

### WhatsApp Messages
- Edit message format in `utils/whatsapp.ts`
- Modify `createMilestoneWhatsApp` function

## Troubleshooting

### Supabase Connection Issues
- Verify `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` are correct
- Check Supabase project is active
- Ensure RLS policies are properly configured

### Image Upload Fails
- Verify storage bucket `project-images` exists
- Check storage policies allow uploads
- Ensure bucket is set to public

### Email Not Sending
- Verify SMTP credentials
- Check firewall/network settings
- For Gmail, ensure App Password is used (not account password)
- Test with a simple SMTP testing tool

### Authentication Issues
- Clear browser cookies/cache
- Check Supabase Auth settings
- Verify redirect URLs are configured

## License

MIT

## Support

For issues and questions, please open an issue on GitHub or contact support.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
