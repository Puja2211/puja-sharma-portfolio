# Puja Sharma — Full Stack Developer Portfolio

A responsive, dark-theme developer portfolio built with **React.js, Vite, Framer Motion, and Lucide Icons**. The portfolio showcases my professional experience, technical skills, projects, and contact information.

## 1. About Me

**Puja Sharma**  
Full Stack Software Developer  
Indore, India

Full Stack Developer with **7+ years of experience** building responsive web applications using React.js, Node.js, Vue.js, Laravel, and PHP.

Experienced in REST API development, frontend and backend integration, relational databases, payment gateway integration, AWS S3, and CI/CD pipelines.

## 2. Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, Redux, Vue.js, JavaScript (ES6+), HTML5, CSS3 |
| Backend | Node.js, Express.js, PHP, Laravel |
| Database | MySQL, SQL Server, MongoDB (Basic) |
| Cloud & DevOps | AWS S3, Lyve Cloud, GitHub Actions, CI/CD, Jenkins, Docker |
| Tools | Git, GitHub, Postman, VS Code |
| Payment Integration | Stripe, PayPal |

## 3. Portfolio Features

- Modern responsive dark-theme design
- Professional introduction and profile section
- Technical skills and technology overview
- Professional work experience
- Featured project portfolio
- Project technology stack and descriptions
- LinkedIn and GitHub profile links
- Downloadable PDF resume
- Contact information
- Smooth animations using Framer Motion
- Responsive layout for desktop, tablet, and mobile

## 4. Requirements

- Node.js 18 or newer
- npm
- Git

## 5. Project Setup

Clone the repository:

```bash
git clone https://github.com/Puja2211/puja-sharma-portfolio.git
```

Navigate to the project directory:

```bash
cd puja-sharma-portfolio
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL printed by Vite, usually:

```text
http://localhost:5173
```

## 6. Resume Setup

The portfolio provides a public resume download.

Place the PDF file in:

```text
public/uploads/Puja_Sharma_Resume.pdf
```

Configure the resume path in `src/App.jsx`:

```javascript
resume: "/uploads/Puja_Sharma_Resume.pdf"
```

After deployment, the resume will be accessible at:

```text
https://your-domain.vercel.app/uploads/Puja_Sharma_Resume.pdf
```

## 7. Personalization

Open `src/App.jsx` to update the profile information:

```javascript
const profile = {
  name: "Puja Sharma",
  role: "Full Stack Software Developer",
  location: "Indore, India",
  email: "puja02sharma@gmail.com",
  linkedin: "https://www.linkedin.com/in/puja-sharma-a67820102/",
  github: "https://github.com/Puja2211",
  resume: "/uploads/Puja_Sharma_Resume.pdf",
};
```

You can also customize:

- Professional experience and employment dates
- Project descriptions and contributions
- Technology stacks for individual projects
- Contact details and social links
- Portfolio colors, layout, and animations

Ensure all project descriptions and professional details accurately represent your experience and do not disclose confidential client information.

## 8. Production Build

Create an optimized production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

The production-ready files are generated inside the `dist/` directory.

## 9. Deployment on Vercel

This portfolio can be deployed using Vercel with GitHub integration.

1. Push the project to your GitHub repository.
2. Sign in to [Vercel](https://vercel.com/).
3. Select **Add New → Project**.
4. Import the `puja-sharma-portfolio` GitHub repository.
5. Select **Vite** as the framework preset.
6. Configure the build settings:

| Setting | Value |
|---|---|
| Framework Preset | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm install` |

7. Click **Deploy**.

After deployment, Vercel provides a public URL for your portfolio.

Future changes pushed to the connected GitHub production branch can automatically trigger a new deployment.

## 10. Future Improvements

- Add verified project screenshots and demonstrations.
- Include detailed project case studies.
- Add a custom domain.
- Integrate a contact form if required.
- Improve accessibility and performance.
- Add additional project details and technical documentation.

## 11. Contact & Profiles

**Puja Sharma — Full Stack Software Developer**

- Email: puja02sharma@gmail.com
- LinkedIn: https://www.linkedin.com/in/puja-sharma-a67820102/
- GitHub: https://github.com/Puja2211
- Location: Indore, India

---

**Built with React.js, Vite, Framer Motion, and Lucide Icons.**
