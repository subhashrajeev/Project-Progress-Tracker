# Quick Setup Guide

Follow these steps to get your Project Progress Tracker up and running in 15 minutes.

## Step 1: Supabase Setup (5 minutes)

### 1.1 Create Project
1. Go to [supabase.com](https://supabase.com) and sign up/login
2. Click "New Project"
3. Fill in:
   - Name: `project-progress-tracker`
   - Database Password: (generate a strong password)
   - Region: Choose closest to you
4. Wait for project to be created (~2 minutes)

### 1.2 Run Database Migration
1. Click "SQL Editor" in left sidebar
2. Click "New Query"
3. Copy entire contents of `supabase/migrations/001_initial_schema.sql`
4. Paste into editor and click "Run"
5. Verify tables were created (check "Table Editor")

### 1.3 Create Storage Bucket
1. Click "Storage" in left sidebar
2. Click "Create a new bucket"
3. Name: `project-images`
4. Public bucket: **Yes** (toggle on)
5. Click "Create bucket"

### 1.4 Configure Storage Policies
1. Click on `project-images` bucket
2. Go to "Policies" tab
3. Click "New Policy" > "For full customization"
4. Create 3 policies (use templates below):

**Policy 1: Upload Images**
- Policy name: `Authenticated users can upload`
- Target roles: `authenticated`
- Policy command: `INSERT`
- Policy definition:
```sql
bucket_id = 'project-images'
```

**Policy 2: View Images**
- Policy name: `Public can view`
- Target roles: `public`
- Policy command: `SELECT`
- Policy definition:
```sql
bucket_id = 'project-images'
```

**Policy 3: Delete Images**
- Policy name: `Users can delete`
- Target roles: `authenticated`
- Policy command: `DELETE`
- Policy definition:
```sql
bucket_id = 'project-images'
```

### 1.5 Get API Credentials
1. Click "Settings" (gear icon) in left sidebar
2. Click "API"
3. Copy these values:
   - Project URL
   - `anon` `public` key

## Step 2: Local Setup (5 minutes)

### 2.1 Install Dependencies
```bash
npm install
```

### 2.2 Configure Environment
```bash
cp .env.example .env.local
```

Edit `.env.local`:
```env
NEXT_PUBLIC_SUPABASE_URL=https://xxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 2.3 Start Development Server
```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

## Step 3: Test the Application (5 minutes)

### 3.1 Create Account
1. Click "Sign Up"
2. Enter email and password
3. Check email for confirmation (or use email confirmation settings in Supabase)

### 3.2 Create First Project
1. Click "New Project"
2. Fill in:
   - Project Name: "Test Kitchen Renovation"
   - Client: "John Doe"
   - Address: "123 Main St"
   - Start Date: Today
   - End Date: 30 days from now
   - Budget: 50000
3. Click "Create Project"

### 3.3 Add Tasks
1. Go to "Tasks" tab
2. Click "Add Task"
3. Add a task:
   - Title: "Install cabinets"
   - Assignee: "Mike"
   - Status: "in-progress"
   - Progress: 50%

### 3.4 Upload Photo
1. Go to "Photos" tab
2. Click "Upload Photos"
3. Select an image
4. Click on image to add caption
5. Verify image displays

### 3.5 View Public Portal
1. Copy the public link from project details
2. Open in incognito/private browser window
3. Verify project displays correctly without login

## Optional: Email Notifications

### Gmail Setup
1. Go to [myaccount.google.com](https://myaccount.google.com)
2. Security > 2-Step Verification (enable if not enabled)
3. Security > App passwords
4. Create new app password for "Mail"
5. Copy 16-character password

Add to `.env.local`:
```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASSWORD=xxxx-xxxx-xxxx-xxxx
```

### Test Email
```bash
# Restart dev server
npm run dev
```

Send a test notification via the API.

## Optional: WhatsApp Notifications

### Twilio Setup
1. Sign up at [twilio.com](https://www.twilio.com/try-twilio)
2. Get Account SID and Auth Token from dashboard
3. Set up WhatsApp sandbox: Console > Messaging > Try it out > Try WhatsApp
4. Follow instructions to connect your WhatsApp

Add to `.env.local`:
```env
TWILIO_ACCOUNT_SID=ACxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
TWILIO_AUTH_TOKEN=xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
TWILIO_WHATSAPP_FROM=whatsapp:+14155238886
```

## Deployment to Vercel

### 1. Push to GitHub
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-repo-url>
git push -u origin main
```

### 2. Deploy
1. Go to [vercel.com](https://vercel.com)
2. Click "Import Project"
3. Import your GitHub repository
4. Add environment variables (same as `.env.local`)
5. Update `NEXT_PUBLIC_APP_URL` to your Vercel URL
6. Click "Deploy"

### 3. Update Supabase Settings
1. Go to Supabase > Authentication > URL Configuration
2. Site URL: `https://your-app.vercel.app`
3. Add to Redirect URLs: `https://your-app.vercel.app/**`

## Troubleshooting

### "Invalid API Key" Error
- Double-check `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- Ensure no extra spaces in `.env.local`
- Restart dev server after changing `.env.local`

### Can't Upload Images
- Verify storage bucket is public
- Check storage policies are created
- Check browser console for errors

### Email Not Sending
- For Gmail: Use App Password, not regular password
- Check spam folder
- Verify SMTP credentials

### Public Portal Shows 404
- Ensure RLS policy "Public can view projects with valid token" exists
- Check project has a `public_token` value in database
- Try regenerating token

## Next Steps

1. Customize styling in `tailwind.config.ts`
2. Add your logo to navigation
3. Set up custom domain on Vercel
4. Configure email templates
5. Add more features!

## Support

- Documentation: See README.md
- Issues: GitHub Issues
- Supabase Docs: [supabase.com/docs](https://supabase.com/docs)

Happy tracking! 🎉
