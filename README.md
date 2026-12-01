# Puja Sharma — Developer Portfolio

A responsive dark-theme portfolio built with React, Vite, Framer Motion and Lucide icons.

## 1. Requirements
- Node.js 18 or newer
- npm

## 2. Run locally
```bash
npm install
npm run dev
```
Open the local URL printed by Vite (usually http://localhost:5173).

## 3. Personalize before publishing
Open `src/App.jsx` and update the `profile` object:
- Replace `YOUR_EMAIL@example.com` with your professional email.
- Replace the GitHub placeholder URL with your real GitHub profile.
- Check the LinkedIn URL.
- Add your PDF resume to `public/Puja-Sharma-Resume.pdf` (create the `public` folder if needed).

Also review:
- Employment dates and exact job titles in the `experience` array.
- Project names, descriptions, technologies and your precise contribution in the `projects` array.
- Confirm the listed company names and technologies match your final resume.

The project cards are intentionally written as project-domain summaries, not claims of independently owned products. Add only details you can substantiate and are permitted to share. Do not upload confidential source code, customer data, internal screenshots or credentials.

## 4. Build for production
```bash
npm run build
npm run preview
```
The production site is generated in `dist/`.

## 5. Deploy to Vercel
1. Push this folder to a GitHub repository.
2. Sign in to Vercel and choose **Add New → Project**.
3. Import your GitHub repository.
4. Keep the framework preset as **Vite**.
5. Build command: `npm run build`
6. Output directory: `dist`
7. Select **Deploy**.

## 6. Suggested next improvements
- Add real, approved project screenshots.
- Add project case studies with problem, role, solution and verified outcome.
- Add a custom domain.
- Add a contact form service only if you want submissions handled outside email links.
