# Careers Recruitment System — Verification Guide

This guide details all changes made to the repository and provides step-by-step instructions for verifying both client-side interfaces and backend workflows.

---

## 📂 List of Created & Modified Files

### 1. Created Files
* **Jobs Config**: [`data/jobs.json`](file:///d:/Code/Misiion-100-/data/jobs.json) — Static JSON data containing open positions.
* **Auth Helper**: [`app/lib/authHelper.js`](file:///d:/Code/Misiion-100-/app/lib/authHelper.js) — Secure HMAC-SHA256 signed-cookie session manager.
* **Careers Landing**: [`app/careers/page.js`](file:///d:/Code/Misiion-100-/app/careers/page.js) — Openings directory with search/filters.
* **Job Detail**: [`app/careers/[job-slug]/page.js`](file:///d:/Code/Misiion-100-/app/careers/[job-slug]/page.js) — Dynamic posting reader with JobPosting JSON-LD SEO tags.
* **Apply Form**: [`app/careers/apply/page.js`](file:///d:/Code/Misiion-100-/app/careers/apply/page.js) — The application form utilizing Join Us styles and validations.
* **Thank You**: [`app/careers/thank-you/page.js`](file:///d:/Code/Misiion-100-/app/careers/thank-you/page.js) — Form submission success confirmation screen.
* **Applications API**: [`app/api/careers/applications/route.js`](file:///d:/Code/Misiion-100-/app/api/careers/applications/route.js) — POST endpoint for parsing FormData, in-memory buffering, and sending Nodemailer emails.
* **Jobs API**:
  * [`app/api/careers/jobs/route.js`](file:///d:/Code/Misiion-100-/app/api/careers/jobs/route.js) — Handles job retrieval and creation.
  * [`app/api/careers/jobs/[id]/route.js`](file:///d:/Code/Misiion-100-/app/api/careers/jobs/[id]/route.js) — Handles toggling status, edits, and deletions.
* **Auth API**: [`app/api/careers/auth/route.js`](file:///d:/Code/Misiion-100-/app/api/careers/auth/route.js) — POST / DELETE / GET for login session cookies.
* **Admin Pages**:
  * [`app/admin/careers/layout.js`](file:///d:/Code/Misiion-100-/app/admin/careers/layout.js) — Shared admin panel wrapper.
  * [`app/admin/careers/page.js`](file:///d:/Code/Misiion-100-/app/admin/careers/page.js) — Admin entry component (auth gate).
  * [`app/admin/careers/DashboardClient.js`](file:///d:/Code/Misiion-100-/app/admin/careers/DashboardClient.js) — Client dashboard for toggles/deletes.
  * [`app/admin/careers/login/page.js`](file:///d:/Code/Misiion-100-/app/admin/careers/login/page.js) — Password entry screen.
  * [`app/admin/careers/jobs/JobForm.js`](file:///d:/Code/Misiion-100-/app/admin/careers/jobs/JobForm.js) — Reusable creation/editing job form.
  * [`app/admin/careers/jobs/new/page.js`](file:///d:/Code/Misiion-100-/app/admin/careers/jobs/new/page.js) — Publication page.
  * [`app/admin/careers/jobs/edit/[slug]/page.js`](file:///d:/Code/Misiion-100-/app/admin/careers/jobs/edit/[slug]/page.js) — Update page.

### 2. Modified Files
* **Footer Navigation**: [`components/Footer.js`](file:///d:/Code/Misiion-100-/components/Footer.js) — Appended Careers link in the Quick Links section.
* **Header Navigation**: [`components/Navbar.js`](file:///d:/Code/Misiion-100-/components/Navbar.js) — Added Careers links to the desktop bar and mobile menu.

---

## 🛠️ Step-by-Step Verification Instructions

Ensure your local development server is running (`npm run dev`) and visit `http://localhost:3000`.

### STEP 1: Verify Landing Page & Detail Page (Public)
1. Navigate to `http://localhost:3000/careers`.
2. Verify that the hero section loads with the heading **"Build a Healthier Future With Us."** and check that active jobs are listed under "Open Opportunities".
3. Try searching for "Developer" in the search box, and select different departments from the dropdown list.
4. Click on **"VIEW POSITION"** on the "Full Stack Developer" card to load `http://localhost:3000/careers/full-stack-developer`.
5. Check if the job details, responsibilities, and requirements are displayed.
6. Check that the **"Apply Now"** button is visible.

### STEP 2: Verify Application Page & Validations (Public)
1. Click **"Apply Now"** on the job details page. It will redirect you to `http://localhost:3000/careers/apply?job=full-stack-developer`.
2. Verify that the **"Position Applying For"** dropdown is automatically set to **"Full Stack Developer"**.
3. Try clicking **"Submit Application"** with empty fields. You should receive an alert: `"Please fix all errors before submitting"`.
4. Test validation rules:
   * **Full Name**: Enter less than 3 characters (e.g. "Jo"). Check if a red error message displays: `"Please enter valid full name"`.
   * **Email**: Enter an invalid address (e.g. "test@com"). Check if it displays: `"Please enter valid email"`.
   * **Phone**: Enter less than 10 digits or start with an invalid digit. Check if it displays: `"Enter valid 10 digit mobile number"`.
5. Check that **Date of Birth** (DOB) and age validations are completely absent from the page.
6. Fill in valid details, attach a mock PDF or Word document as your Resume (<=10MB), and click **"Submit Application"**.
7. Confirm that the button shows a loading spinner, disables input interaction, successfully submits the application, and redirects you to `/careers/thank-you`.

### STEP 3: Verify Nodemailer Email (Backend)
1. Ensure your `.env` contains:
   * `EMAIL_USER` (Gmail address sending notifications)
   * `EMAIL_PASS` (Gmail App Password)
2. Submit a test application.
3. Check the inbox of `mission100hospital@gmail.com` and `hement.pandey2121@gmail.com`. You should see an email with the subject:
   `NEW CAREER APPLICATION - [Candidate Name] - [Position]`
   containing all input details in a premium table format and the resume attached.
4. Check the inbox of the email address you entered as the candidate. You should see a confirmation email with the subject:
   `Application Received — Mission100`
   thanking you by name for applying.

### STEP 4: Verify Admin Dashboard & Job Management (Admin)
1. Configure `CAREERS_ADMIN_PASSWORD` in your `.env` file (e.g., `CAREERS_ADMIN_PASSWORD=mySecureAdminPassword123`). Restart the dev server.
2. Navigate to `http://localhost:3000/admin/careers`. You should be redirected automatically to `http://localhost:3000/admin/careers/login`.
3. Try entering an incorrect password. You should see an error message: `"Incorrect password"`.
4. Enter the correct password and submit. It should redirect you to `/admin/careers`.
5. On the dashboard:
   * **Toggle Publishing Status**: Click **"Deactivate"** on a job posting. Visit `/careers` to verify that job is hidden. Visit `/careers/[job-slug]` to verify it shows a "closed position" banner. Click **"Activate"** to restore it.
   * **Create Job**: Click **"Create New Job"** at the top. Fill in the title, details, add some responsibilities, and click save. Check if it displays instantly on the dashboard and at `/careers`.
   * **Edit Job**: Click **"Edit"** on a job card. Update some text and click save. Check if the updates are immediately reflected.
   * **Delete Job**: Click **"Delete"** on a job card. Confirm the alert popup. Verify it is permanently removed from the dashboard and `data/jobs.json`.
   * **Logout**: Click **"Logout"** at the top right. Try visiting `/admin/careers` again to verify you are locked out.

### STEP 5: Verify Join Us Forms
1. Navigate to `/join-us/medical-expert` and `/join-us/fitness-expert`.
2. Check that the expert partner forms load, validate properly, and submit details successfully without any broken UI components or JS errors.
