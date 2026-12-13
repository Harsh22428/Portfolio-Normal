import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon } from "lucide-react";

export const DATA = {
  name: "Harsh Sharma",
  initials: "HS",
  url: "https://sharmaji.cv",
  location: "Gurugram, India",
  // locationLink: "https://www.google.com/maps/place/sanfrancisco",
  description:
    "Software Developer,Transforming ideas into smart, scalable solutions — across web, mobile, and intelligent systems using AI/ML and Agentic AI.",
  summary:
    "I’m an AI Software Engineer focused on building intelligent, scalable software systems. From backend architecture and APIs to web and mobile applications, I create AI-powered products designed for real-world impact. I specialize in leveraging AI/ML, LLMs, and Agentic AI to enhance user experiences and streamline workflows. My work spans multiple domains, including web development, mobile applications, and cloud-based solutions, all aimed at delivering innovative and efficient software products.",
  avatarUrl: "/me.png",
  skills: [
    "JavaScript",
    "TypeScript",
    "Python",
    "SQL",
    "C++",
    "React.js",
    "Next.js",
    "React Native",
    "Expo",
    "Tailwind CSS",
    "GSAP",
    "Framer Motion",
    "Node.js",
    "Express.js",
    "NestJS",
    "FastAPI",
    "REST APIs",
    "tRPC",
    "Firebase",
    "Supabase",
    "PostgreSQL",
    "MySQL",
    "MongoDB",
    "Prisma ORM",
    "Redis",
    "BullMQ",
    "Domain-Driven Design",
    "Hexagonal Architecture",
    "Docker",
    "AWS",
    "Azure",
    "Google Cloud Platform",
    "DigitalOcean",
    "Git",
    "GitHub",
    "GitHub Actions",
    "CI/CD",
    "Postman",
    "Unit Testing",
    "End-to-End Testing",
    "Jest",
    "JUnit",
    "pytest",
    "AI/ML",
    "Generative AI",
    "LLMs",
    "LangChain",
    "AI Agents",
    "RAG",
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/blog", icon: NotebookIcon, label: "Blog" },
  ],
  contact: {
    email: "harsh639284@gmail.com",
    tel: "6392847684",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://dub.sh/Harsh-github",
        icon: Icons.github,

        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://dub.sh/Harsh-linkedin",
        icon: Icons.linkedin,

        navbar: true,
      },
      X: {
        name: "X",
        url: "https://dub.sh/Harsh-X",
        icon: Icons.x,

        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "#",
        icon: Icons.email,

        navbar: false,
      },
    },
  },

  work: [
    {
      company: "Vaatun Technologies Private Limited",
      href: "https://www.vaatun.com/",
      badges: [],
      location: "Gurugram, India",
      title: "Software Engineer",
      logoUrl: "https://vaatunwebsiteassets.blob.core.windows.net/vaatun-production/content-media/63965605c2642088d0b480229258a85cd4e15be59d978475868e7f3446606a5f.svg",
      start: "Apr 2026",
      end: "Present",
      description:
        "Architected a multi-tenant ONDC health insurance platform using React, TypeScript, and Node.js with domain-driven design and hexagonal architecture. Configuration-driven onboarding cut tenant go-live time from two weeks to one day. Built LLM-powered claim summaries and quote comparisons with domain events, BullMQ, and Redis, reducing manual processing by 60%. Improved reliability across three products through audit logs, role-based access control, and Redis Cluster fixes, and shipped over 100 production changes with zero downtime. Built an AI browser automation agent with human review as a fallback, reducing motor insurance quote turnaround by 70%.",
    },
    {
      company: "Mittal Alliance Industries Private Limited",
      href: "https://mittalalliance.com/",
      badges: [],
      location: "Remote, India",
      title: "Backend Developer Intern",
      logoUrl: "/mittal-alliance.png",
      start: "Nov 2025",
      end: "Dec 2025",
      description:
        "Built real-time Firebase Firestore pipelines to keep the UI in sync with backend changes. Improved application performance by 60% through Cloudinary media compression and optimized delivery. Refactored backend logic and added indexes to reduce database query latency.",
    },
    {
      company: "Google Developer Groups, KNIT Sultanpur",
      href: "https://gdg.community.dev/gdg-on-campus-kamla-nehru-institute-of-technology-sultanpur-india/",
      badges: [],
      location: "Sultanpur",
      title: "GDG On Campus Lead",
      logoUrl: "/gdg-knit.png",
      start: "Aug 2025",
      end: "Present",
      description: "Led the Google Developer Groups on Campus chapter at KNIT Sultanpur.",
    },
    {
      company: "The PROEDUCATOR",
      href: "",
      badges: [],
      location: "REMOTE",
      title: "SDE Intern",
      logoUrl: "/the-proeducator.png",
      start: "June 2025",
      end: "Sept 2025",
      description:
        "",
    },
    {
      company: "Hindustan Aeronautics Limited",
      href: "https://www.hal-india.co.in/",
      badges: [],
      location: "HAL Korwa",
      title: "Summer Intern",
      logoUrl: "/hal.jpg",
      start: "June 2025",
      end: "July 2025",
      description:
        "During my time at Hindustan Aeronautics Limited (HAL), Korwa, I got the opportunity to work in the A&T Russian Department, specifically in the Unmanned Aerial Vehicle (UAV) Shop,Where I gained practical insights into advanced aerospace systems, avionics, and defense technology,",
    },
    {
      company: "GSSOC'24",
      badges: [],
      href: "https://gssoc.girlscript.tech/",
      location: "Remote",
      title: "Open Source Contributor",
      logoUrl: "/gssoc.jpg",
      start: "May 2024",
      end: "Aug 2024",
      description: "Contributed to open source through GSSoC and SSOC in 2024.",
    },
    {
      company: "IneuBytes",
      badges: [],
      href: "https://ineubytes.com/",
      location: "Remote",
      title: "Web Developer",
      logoUrl: "/ineubyte.png",
      start: "Aug 2023",
      end: "Oct 2023",
      description:
        "As web Developer I worked on real projects where I developed the landing page of the company and many different projects.",
    },
    {
      company: "Freelancer",
      href: "",
      badges: [],
      location: "Remote",
      title: " Helping Founders Build Fast, Scalable & Stunning Web + Mobile Apps",
      logoUrl: "",
      start: " Sep 2024",
      end: "Present",
      description:
        "I'm not just a developer — I’m your tech partner. I work with founders, startups, and businesses to transform their ideas into fully functional web and mobile apps that are fast, scalable, and user-loved.  ",
    },
  ],
  education: [
    {
      school: "Kamla Nehru Institute of Technology, Sultanpur",
      href: "https://knit.ac.in/en",
      degree: "Bachelor of Technology in Electronics Engineering",
      logoUrl: "/knit.png",
      start: "Nov 2022",
      end: "Jul 2026",
    },
    {
      school: "Vidyut Parishad Inter College Panki Power House, Kanpur Nagar",
      href: "",
      degree: "Higher Secondary",
      logoUrl: "/vpic.jpg",
      start: "2017",
      end: "2021",
    },
  ],
  projects: [
    {
      title: "Newsodaya",
      href: "https://newsodaya.com/",
      dates: "Oct 2026",
      active: true,
      description:
        "Built a Hindi-first news platform covering local, state, and national stories. The reader site supports district feeds, 60-word news flashes, Hindi search, daily Rashifal, and citizen submissions. The newsroom uses Payload CMS to manage editorial content and moderate submissions.",
      technologies: [
        "Next.js",
        "TypeScript",
        "Payload CMS",
        "NestJS",
        "PostgreSQL",
        "Expo",
      ],
      links: [
        {
          type: "Website",
          href: "https://newsodaya.com/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/Harsh22428/Newsodaya",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/Newsodaya.png",
      video: "",
    },
    {
      title: "Jobodaya",
      href: "https://workistoindia.com/",
      dates: "Mar 2026",
      active: true,
      description:
        "Built an India-focused hiring platform for candidates, employers, and referral partners. The English and Hindi Android app lets candidates browse jobs, apply, and track applications. Employers can post jobs, screen applicants, and schedule interviews through the web portal.",
      technologies: [
        "Next.js",
        "TypeScript",
        "React Native",
        "Expo",
        "Express.js",
        "Supabase",
        "PostgreSQL",
        "Redis",
      ],
      links: [
        {
          type: "Website",
          href: "https://workistoindia.com/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/Harsh22428/WorkistoIndia",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/Workistoindia.png",
      video: "",
    },
    {
      title: "Print Studio",
      href: "https://github.com/Harsh22428/Print-Studio",
      dates: "Nov 2026",
      active: true,
      description:
        "Built a web-to-print application with customer quotes, artwork uploads, proof revisions, approvals, and a staff production queue. Customers can reorder past jobs, and staff can generate PDFs, PNGs, and ZIP archives for bulk orders such as personalized race bibs.",
      technologies: [
        "Next.js",
        "TypeScript",
        "PostgreSQL",
        "pdf-lib",
        "Sharp",
        "Playwright",
      ],
      links: [
         {
          type: "Website",
          href: "https://digital-heroes-print-five.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/Harsh22428/Print-Studio",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/print-studio.png",
      video: "",
    },
    {
      title: "StudySurf AI",
      href: "https://github.com/Harsh22428/StudySurf",
      dates: "Oct 2025 - Nov 2025",
      active: true,
      description:
        "Built an AI learning platform that converts educational videos into six formats: analogies, visualizations, quizzes, summaries, code sheets, and real-world examples. Seven Gemini agents run in parallel through FastAPI, resulting in 70% faster conversion and 95% accuracy. Reached 90% test coverage with pytest. The MVP won first place at Hack O’Gravity 2025.",
      technologies: [
        "React",
        "FastAPI",
        "Python",
        "Google Gemini",
        "FFmpeg",
        "Firestore",
        "ElevenLabs",
        "pytest",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/Harsh22428/StudySurf",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "https://github.com/user-attachments/assets/ecbf0671-e31e-436f-aac8-2441b8009bb6",
    },
    {
      title: "InsureAgent",
      href: "https://github.com/Harsh22428/Insurance_Agent",
      dates: "Apr 2026",
      active: true,
      description:
        "Built an AI document assistant that extracts data from insurance and finance PDFs and spreadsheets, answers natural-language questions, and returns structured insights using Claude and Gemini.",
      technologies: [
        "Next.js",
        "Vercel AI SDK",
        "FastAPI",
        "Python",
        "Claude",
        "Google Gemini",
        "SQLite",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/Harsh22428/Insurance_Agent",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "CloudKit",
      href: "https://github.com/Harsh22428/Cloud-kit",
      dates: "Oct 2025",
      active: true,
      description:
        "Built a deployment platform that builds React apps from GitHub repositories and serves build artifacts from Amazon S3. Redis queues and concurrent workers handle build and release jobs. Added CI/CD with GitHub Actions and AWS CodePipeline, monitoring with CloudWatch, and unit tests with over 85% coverage.",
      technologies: [
        "React",
        "TypeScript",
        "Node.js",
        "Express.js",
        "Redis",
        "Amazon S3",
        "GitHub Actions",
        "AWS CodePipeline",
        "Amazon CloudWatch",
        "Jest",
        "JUnit",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/Harsh22428/Cloud-kit",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "SliceHub",
      href: "https://github.com/Harsh22428/SliceHub",
      dates: "Aug 2025",
      active: true,
      description:
        "Built a pizza ordering app with menu browsing, a cart, live order status, and push notifications. The admin dashboard lets staff manage the menu, track orders, and send updates.",
      technologies: [
        "React Native",
        "Expo",
        "React",
        "TypeScript",
        "Supabase",
        "Expo Notifications",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/Harsh22428/SliceHub",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "",
    },
    {
      title: "Disposable",
      href: "https://luxidevilott.com",
      dates: "July 2025 - Present",
      active: true,
      description:
        "Disposable Email Service.",
      technologies: [
        "React js",
        "Typescript",
        "TailwindCSS",
        "Node js",
        "Express js",
        "Google API",
        "Magic UI",
      ],
      links: [
        {
          type: "Website",
          href: "https://luxidevilott.com",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/Harsh22428/disposable_email_ui",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/luxidevilott.png",
      video: "",
    },
    {
      title: "TrueFeedback",
      href: "https://truefeedback.sharmaji.me/",
      dates: "May 2025 - June 2025",
      active: true,
      description:
        "Built an anonymous feedback platform where users can receive messages, manage feedback in a dashboard, and control whether they accept new messages.",
      technologies: [
        "Next.js",
        "Next-Auth",
        "Typescript",
        "MongoDB",
        "Resend Mail",
        "TailwindCSS",
        "Magic UI",
      ],
      links: [
        {
          type: "Website",
          href: "https://truefeedback.sharmaji.me/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/Harsh22428/TrueFeedback",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/truefeedback.png",
      video:"",
    },
    {
      title: "Job-Portal",
      href: "https://www.sharmaji.codes",
      dates: "Nov 2024 - Dec 2024",
      active: true,
      description:
        "A full-stack platform where [students] can apply for jobs and recruiters can post openings. Implemented secure authentication (JWT), resume uploads, job filtering, and dashboards for both users. Enabled real-time application tracking and admin job/user management",
      technologies: [
        "React js",
        "Javascript",
        "MongoDB",
        "Node js",
        "Express js",
        "Cloudinary",
      ],
      links: [
        {
          type: "Website",
          href: "https://www.sharmaji.codes",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/Harsh22428/Jobportal",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/jobportal.png",
      video: "",
    },
    {
      title: "ICEVET'24",
      href: "https://eceweb.vercel.app/",
      dates: "Sep 2024 - Oct 2024",
      active: true,
      description:
        " It is International Conference Departmental website. The main goal of this site is to make a suttle and focused platform so that the participating researchers could easily upload their papers and may even get the support from our side as possible.",
      technologies: [
        "React js",
        "Javascript",
        "Framer Motion",
        "TailwindCSS",
        "GSAP",
      ],
      links: [
        {
          type: "Website",
          href: "https://icevet.sharmaji.cv/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/icevet.png",
      video:"",
    },
  ],
  hackathons: [
    
    {
      title: "Hack O’Gravity",
      dates: "Oct 2025",
      location: "KNIT Sultanpur",
      description:
        "Won first place with StudySurf, an AI platform that turns educational videos into six personalized learning formats.",
      image:
        "/studysurf.png",
      links: [
        {
          title: "Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/Harsh22428/StudySurf",
        },
        {
          title: "Linkedin",
          icon: <Icons.linkedin className="h-4 w-4" />,
          href: "https://www.linkedin.com/posts/cdc-knit_hackogravity-hackathon-knitsultanpur-activity-7394009748347613189-7RvK",
        },
      ],
    },
    {
      title: "HackTU 6.0",
      dates: "Feb 8th - 9th, 2025",
      location: "Thapar Institute of Engineering and Technology , Patiala(Punjab)",
      description:
        "Reached the finals with InfiLend, a platform that connects loan applicants with government programs and helps administrators monitor providers and applicants.",
      image:
        "/hacktu.jpg",
      links: [
        {
          title: "Source",
          icon: <Icons.github className="h-4 w-4" />,
          href: "https://github.com/Harsh22428/hackquick",
        },
        {
          title: "Linkedin",
          icon: <Icons.linkedin className="h-4 w-4" />,
          href: "https://www.linkedin.com/posts/harsh-sharma-6b9824253_experienced-the-thrill-of-hacktu-60-activity-7299801984528728064-2O3r?utm_source=share&utm_medium=member_desktop&rcm=ACoAAD6XkO0BIJSSt5ouztJMs9FSnZ4h2XtoypE",
        },
      ],
    },
    {
      title: "Smart India Hackathon(SIH)",
      dates: "Aug 23–30, 2024",
      location: "KNIT Sultanpur",
      description:
        "Qualified through KNIT Sultanpur's internal round with MEDGUARD, a hospital operations application designed to streamline administrative workflows.",
      image:
        "/sih.png",
      win: "Internal hackathon winner",
      links: [
        {
          title: "Source (Mobile)",
          icon: <Icons.googleDrive className="h-4 w-4" />,
          href: "https://drive.google.com/file/d/1LDLt0mAtP2eb-Vna2A91jirnqhClTnhk/view",
        },
      ],
    },
   
  ],
} as const;
