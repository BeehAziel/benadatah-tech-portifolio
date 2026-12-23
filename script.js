
// ==========================================
// BENADATAH MAINA - TECH PORTFOLIO
// ==========================================

// 1. SKILLS
const skills = [
    {
        title: "IT Support",
        items: ["Hardware Troubleshooting", "Software Installation", "User Account Support", "Data Backups", "Ticket Tracking"]
    },
    {
        title: "Web Development",
        items: ["HTML", "CSS", "JavaScript", "Firebase", "Responsive Design", "Git & GitHub"]
    },
    {
        title: "Networking & Security",
        items: ["CCNA Training", "Cisco Packet Tracer", "Network Troubleshooting", "VLAN Concepts", "Web Security"]
    },
    {
        title: "Data & Programming",
        items: ["Python", "Pandas", "Microsoft Excel", "Data Analysis", "Data Visualization"]
    }
];

// 2. EXPERIENCE
const experiences = [
    {
        role: "UI/UX Designer",
        company: "Sleek Gift Shop",
        date: "June – December 2026",
        details: [
            "Worked with designers and developers to translate wireframes into interface components.",
            "Tested layouts, forms and navigation across devices.",
            "Used Git and GitHub for collaboration and code management."
        ]
    },
    {
        role: "Tutor",
        company: "Remote",
        date: "January 2025 – Present",
        details: [
            "Tutor learners individually and in small groups.",
            "Create lesson plans based on learners' needs.",
            "Assess progress through homework, tests and quizzes."
        ]
    },
    {
        role: "IT Intern",
        company: "Kenya Water Institute",
        date: "January – April 2024",
        details: [
            "Assisted users with hardware and software troubleshooting.",
            "Installed and configured software and hardware.",
            "Tracked technical issues and supported data backups.",
            "Helped resolve recurring connectivity issues."
        ]
    }
];

// 3. PROJECTS
const projects = [
    {
        title: "Library Management System",
        category: "Full-Stack Development",
        description: "A team-built library platform supporting book management, borrowing, fines and study-space reservations.",
        tags: ["React", "NestJS", "PostgreSQL", "Prisma"],
        link: "https://github.com/BeehAziel"
    },
    {
        title: "Duka Sales Analysis",
        category: "Data Analytics",
        description: "Explored sales data to identify revenue trends, branch performance and product insights.",
        tags: ["Python", "Pandas", "Excel", "Looker Studio"],
        link: "https://github.com/BeehAziel"
    },
    {
        title: "Student Performance Analysis",
        category: "Data Analytics",
        description: "Analysed student performance, attendance, study hours and school-type patterns.",
        tags: ["Python", "Pandas", "Data Visualization"],
        link: "https://github.com/BeehAziel"
    },
    {
        title: "SkillMtaani",
        category: "Web Development",
        description: "A youth skill-sharing and mentorship platform designed to connect young people with learning opportunities.",
        tags: ["HTML", "CSS", "JavaScript", "Supabase"],
        link: "https://github.com/BeehAziel"
    },
    {
        title: "AfyaLink",
        category: "Web Development",
        description: "A health-management concept connecting patients and doctors through progress tracking and wellness tools.",
        tags: ["HTML", "CSS", "JavaScript"],
        link: "https://github.com/BeehAziel"
    },
    {
        title: "Network Security Research",
        category: "Networking & Security",
        description: "A Cisco Packet Tracer simulation exploring VLAN segmentation, access controls and Python-based log analysis.",
        tags: ["Cisco Packet Tracer", "Networking", "Python"],
        link: "https://github.com/BeehAziel"
    }
];

// 4. EDUCATION
const education = [
    {
        qualification: "BSc Computer Science",
        institution: "Kiriri Women's University of Science and Technology",
        date: "Expected October 2027"
    },
    {
        qualification: "Diploma in Information Technology (Credit)",
        institution: "Kiriri Women's University of Science and Technology",
        date: "October 2024"
    }
];

// 5. HELPER FUNCTION
function renderList(containerId, items, template) {
    const container = document.getElementById(containerId);

    if (!container) return;

    container.innerHTML = items.map(template).join("");
}

// 6. RENDER SKILLS
renderList("skills-container", skills, skill => `
    <article class="skill-card">
        <h3>${skill.title}</h3>
        <div class="skill-tags">
            ${skill.items.map(item => `<span class="skill-tag">${item}</span>`).join("")}
        </div>
    </article>
`);

// 7. RENDER EXPERIENCE
renderList("experience-container", experiences, job => `
    <article class="experience-card">
        <div class="card-date">${job.date}</div>
        <h3>${job.role}</h3>
        <h4>${job.company}</h4>
        <ul class="card-details">
            ${job.details.map(detail => `<li>${detail}</li>`).join("")}
        </ul>
    </article>
`);

// 8. RENDER PROJECTS
renderList("projects-container", projects, project => `
    <article class="project-card">
        <span class="project-category">${project.category}</span>
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <div class="project-tags">
            ${project.tags.map(tag => `<span>${tag}</span>`).join("")}
        </div>
        <a href="${project.link}" target="_blank" rel="noopener noreferrer" class="project-link">
            View Project ↗
        </a>
    </article>
`);

// 9. RENDER EDUCATION
renderList("education-container", education, item => `
    <article class="education-card">
        <h3>${item.qualification}</h3>
        <h4>${item.institution}</h4>
        <p class="card-date">${item.date}</p>
    </article>
`);

// 10. INITIALIZE LUCIDE ICONS
if (window.lucide) {
    window.lucide.createIcons();
}

console.log("Benadatah's portfolio loaded successfully!");
