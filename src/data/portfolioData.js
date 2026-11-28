import {
  Braces,
  Globe,
  Server,
  Database,
  Terminal,
  Smartphone,
  Wrench,
  ListTodo,
  Bus,
  CalendarClock,
  KeyRound,
  Building2,
  Users,
  UserCog,
  LayoutDashboard,
  PlugZap,
  DatabaseZap,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Personal information — edit here to update the whole portfolio    */
/* ------------------------------------------------------------------ */

export const personal = {
  name: "Thanish Mohamed K",
  initials: "TM",
  title: "Software Developer",
  tagline:
    "Building practical software solutions through frontend development, backend APIs, and database technologies.",
  email: "thanishmohamed3110@gmail.com",
  phoneDisplay: "+91 95978 08966",
  phoneHref: "tel:+919597808966",
  linkedin: "https://www.linkedin.com/in/thanishmohamedk",
  github: "https://github.com/thanish3110",
  resumeUrl: "/resume.pdf",
  resumeFileName: "Thanish-Mohamed-K-Resume.pdf",
  heroStack: ["JavaScript", "AngularJS", "ASP.NET C# Web API", "MS SQL Server"],
  aboutParagraphs: [
    "I'm a Software Developer with hands-on experience in developing and maintaining business applications using JavaScript, AngularJS, ASP.NET C# Web API, and Microsoft SQL Server.",
    "My work involves building frontend functionalities, integrating backend APIs, developing database-driven features, writing SQL queries and stored procedures, and troubleshooting application issues.",
    "Along with my professional experience in business application development, I have a foundation in Java and Android development, with experience building mobile and desktop applications.",
    "I enjoy solving technical problems, learning new technologies, and building practical software solutions.",
  ],
  quickFacts: [
    { label: "Current Role", value: "Software Developer — Fragua Technologies" },
    { label: "Primary Stack", value: "JavaScript · AngularJS · ASP.NET · MS SQL Server" },
    { label: "Also Experienced In", value: "Java · Android · Firebase" },
    { label: "Education", value: "B.Sc. Information Technology (2022–2025)" },
  ],
  highlights: [
    { value: "4", label: "Projects Built" },
    { value: "3", label: "Certifications" },
    { value: "2", label: "Internships" },
    { value: "7", label: "Professional Areas" },
  ],
  focusAreas: [
    {
      title: "Frontend Development",
      detail: "JavaScript & AngularJS — building interactive, responsive interfaces.",
    },
    {
      title: "Backend API Development",
      detail: "ASP.NET C# Web API — reliable backend services and API integration.",
    },
    {
      title: "Database Engineering",
      detail: "MS SQL Server — queries, stored procedures, and data-driven features.",
    },
    {
      title: "Java & Android",
      detail: "Mobile and desktop applications built with Java and Android.",
    },
  ],
};

/* ------------------------- Navigation ------------------------------ */

export const navLinks = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

/* --------------------------- Skills -------------------------------- */
/* Levels: "primary" | "working" | "familiar" — no fake percentages.  */

export const skillLevelLabels = {
  primary: "Primary",
  working: "Working Experience",
  familiar: "Familiar",
};

export const skillCategories = [
  {
    title: "Primary Professional Skills",
    icon: Braces,
    skills: [
      { name: "JavaScript", level: "primary" },
      { name: "AngularJS", level: "primary" },
      { name: "ASP.NET C# Web API", level: "primary" },
      { name: "Microsoft SQL Server", level: "primary" },
      { name: "SQL Queries", level: "primary" },
      { name: "Stored Procedures", level: "primary" },
    ],
  },
  {
    title: "Web Technologies",
    icon: Globe,
    skills: [
      { name: "HTML5", level: "working" },
      { name: "CSS3", level: "working" },
      { name: "JavaScript", level: "primary" },
      { name: "Tailwind CSS", level: "familiar" },
    ],
  },
  {
    title: "Backend & Frameworks",
    icon: Server,
    skills: [
      { name: "ASP.NET C# Web API", level: "primary" },
      { name: "Spring Boot", level: "familiar" },
    ],
  },
  {
    title: "Database Technologies",
    icon: Database,
    skills: [
      { name: "Microsoft SQL Server", level: "primary" },
      { name: "MySQL", level: "working" },
      { name: "SQLite", level: "familiar" },
      { name: "Firebase Firestore", level: "working" },
      { name: "Firebase Realtime Database", level: "working" },
    ],
  },
  {
    title: "Programming Languages",
    icon: Terminal,
    skills: [
      { name: "Java", level: "working" },
      { name: "JavaScript", level: "primary" },
      { name: "SQL", level: "primary" },
      { name: "Python", level: "familiar" },
      { name: "C#", level: "working" },
    ],
  },
  {
    title: "Mobile Development",
    icon: Smartphone,
    skills: [
      { name: "Android Development", level: "working" },
      { name: "Java", level: "working" },
      { name: "XML", level: "working" },
      { name: "Firebase", level: "working" },
    ],
  },
  {
    title: "Development Tools",
    icon: Wrench,
    skills: [
      { name: "Visual Studio", level: "working" },
      { name: "Visual Studio Code", level: "working" },
      { name: "Android Studio", level: "working" },
    ],
  },
];

/* ------------------------- Experience ------------------------------ */

export const experience = [
  {
    role: "Software Developer",
    company: "Fragua Technologies",
    period: "15 Dec 2025 – Present",
    current: true,
    technologies: ["JavaScript", "AngularJS", "ASP.NET C# Web API", "Microsoft SQL Server"],
    responsibilities: [
      "Developing and maintaining business application modules.",
      "Building frontend functionalities using JavaScript and AngularJS.",
      "Working with ASP.NET C# Web API for backend functionality and API integration.",
      "Writing and maintaining SQL Server stored procedures and queries.",
      "Debugging and resolving application issues.",
      "Working with ERP, CRM, and HRMS-style business applications.",
    ],
  },
  {
    role: "Java Development Intern",
    company: "Cognifyz Technologies",
    period: "June 2025 – August 2025",
    current: false,
    technologies: ["Java", "Java Swing", "JDBC", "MySQL"],
    responsibilities: [
      "Developed a Password Generator desktop application using Java Swing.",
      "Built a Bus Booking System using JDBC and MySQL.",
      "Applied Core Java concepts, OOP, Collections, and Exception Handling.",
      "Gained practical exposure to SDLC, debugging, and testing.",
    ],
  },
  {
    role: "R Programming Intern",
    company: "ASTA Systech",
    period: "September 2023 – October 2023",
    current: false,
    technologies: ["R Programming"],
    responsibilities: [
      "Learned R programming fundamentals.",
      "Implemented a Number Guessing Game.",
      "Practiced loops, conditional statements, and coding logic.",
    ],
  },
];

/* --------------------------- Projects ------------------------------ */
/* GitHub links below are verified public repositories. Leave a link   */
/* as null if a project has no public repository.                      */

export const projects = [
  {
    id: "todoflow",
    title: "ToDoFlow — Task Management Android App",
    short:
      "A task management Android application with voice input, push notifications, and a visual analytics dashboard.",
    description:
      "ToDoFlow is an Android task management application built with Java and Firebase Firestore. It lets users create and edit tasks, add tasks hands-free with voice input, receive push notifications, and understand their productivity through a dashboard with Pie, Bar, and Doughnut charts powered by MPAndroidChart. Data syncs in real time through Firestore, and a navigation drawer keeps the interface simple and friendly.",
    technologies: ["Java", "Android Studio", "Firebase Firestore", "MPAndroidChart"],
    features: [
      "Task creation and editing",
      "Voice input for hands-free task entry",
      "Push notifications and reminders",
      "Dashboard with Pie, Bar, and Doughnut charts",
      "Firebase Firestore integration with real-time data updates",
      "Navigation drawer and user-friendly interface",
    ],
    github: "https://github.com/thanish3110/todoflow",
    demo: null,
    icon: ListTodo,
    gradient: "from-blue-500/25 via-indigo-500/15 to-transparent",
    iconColor: "text-blue-400",
  },
  {
    id: "bus-booking",
    title: "Bus Booking System",
    short:
      "A database-driven bus booking application with seat reservation, ticket cancellation, and passenger management.",
    description:
      "A Java desktop application built with JDBC and MySQL that handles complete bus booking operations. It supports seat reservation, ticket cancellation, and passenger management with database-driven booking flows, SQL transactions for data integrity, and exception handling for reliable operation.",
    technologies: ["Java", "JDBC", "MySQL"],
    features: [
      "Seat reservation",
      "Ticket cancellation",
      "Passenger management",
      "Database-driven booking operations",
      "SQL transactions",
      "Exception handling",
    ],
    github: "https://github.com/thanish3110/Bus-Booking-System",
    demo: null,
    icon: Bus,
    gradient: "from-violet-500/25 via-purple-500/15 to-transparent",
    iconColor: "text-violet-400",
  },
  {
    id: "appointment-app",
    title: "Appointment Booking Application",
    short:
      "An Android app for scheduling doctor appointments with dynamic doctor details, date and time slot selection.",
    description:
      "An Android application for booking doctor appointments, built with Java and Firebase Realtime Database. It features dynamic doctor and category details, date and time slot selection, RecyclerView adapters for smooth lists, Glide image loading, bottom navigation, and a splash screen for a polished user experience.",
    technologies: ["Java", "Android Studio", "Firebase Realtime Database"],
    features: [
      "Doctor appointment scheduling",
      "Dynamic doctor and category details",
      "Date and time slot selection",
      "RecyclerView adapters",
      "Glide image loading",
      "Bottom navigation and splash screen",
    ],
    github: "https://github.com/thanish3110/Appointment_app",
    demo: null,
    icon: CalendarClock,
    gradient: "from-cyan-500/25 via-sky-500/15 to-transparent",
    iconColor: "text-cyan-400",
  },
  {
    id: "password-generator",
    title: "Password Generator",
    short:
      "A desktop password generator built with Java Swing, featuring an interactive user interface and core Java implementation.",
    description:
      "A desktop password generator application developed using Java Swing during the Java Development Internship at Cognifyz Technologies. It provides an interactive user interface for generating passwords, implemented with core Java concepts.",
    technologies: ["Java", "Java Swing"],
    features: [
      "Desktop password generator",
      "Interactive user interface",
      "Core Java implementation",
    ],
    github: "https://github.com/thanish3110/PasswordGeneratorApp",
    demo: null,
    icon: KeyRound,
    gradient: "from-fuchsia-500/25 via-pink-500/15 to-transparent",
    iconColor: "text-fuchsia-400",
  },
];

/* ------------------ Professional Development Areas ----------------- */

export const professionalAreas = [
  {
    title: "ERP Application Development",
    description: "Building and maintaining modules for enterprise resource planning systems.",
    icon: Building2,
  },
  {
    title: "CRM Application Development",
    description: "Developing customer relationship management features and workflows.",
    icon: Users,
  },
  {
    title: "HRMS Application Development",
    description: "Working on human resource management system modules and features.",
    icon: UserCog,
  },
  {
    title: "Frontend Development",
    description: "Building responsive, interactive interfaces with JavaScript and AngularJS.",
    icon: LayoutDashboard,
  },
  {
    title: "Backend API Integration",
    description: "Developing and integrating ASP.NET C# Web API services with frontend applications.",
    icon: PlugZap,
  },
  {
    title: "SQL Server Stored Procedure Development",
    description: "Writing and maintaining stored procedures that power business logic.",
    icon: DatabaseZap,
  },
  {
    title: "Database-driven Application Development",
    description: "Creating data-driven features backed by Microsoft SQL Server.",
    icon: Database,
  },
];

/* --------------------------- Education ----------------------------- */

export const education = {
  degree: "Bachelor of Science — Information Technology",
  college: "Sadakathullah Appa College",
  location: "Tirunelveli, Tamil Nadu",
  duration: "2022 – 2025",
  gpa: "8.0",
};

/* ------------------------- Certifications -------------------------- */

export const certifications = [
  { name: "Programming in Java", issuer: "Infosys", date: "March 2024" },
  { name: "Career Essentials in Data Analysis", issuer: "Microsoft & LinkedIn", date: "May 2024" },
  { name: "MongoDB Basics", issuer: "MongoDB University", date: "April 2024" },
];
