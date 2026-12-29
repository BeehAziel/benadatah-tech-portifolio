// ==========================================
// BENADATAH MAINA - TECH PORTFOLIO
// ==========================================


// 1. SKILLS
const skills = [
    {
        title: "IT Support",
        items: [
            "Hardware Troubleshooting",
            "Software Installation",
            "User Account Support",
            "Data Backups",
            "Ticket Tracking"
        ]
    },
    {
        title: "Web Development",
        items: [
            "HTML",
            "CSS",
            "JavaScript",
            "Firebase",
            "Responsive Design",
            "Git & GitHub"
        ]
    },
    {
        title: "Networking & Security",
        items: [
            "CCNA Training",
            "Cisco Packet Tracer",
            "Network Troubleshooting",
            "VLAN Concepts",
            "Web Security"
        ]
    },
    {
        title: "Data & Programming",
        items: [
            "Python",
            "Pandas",
            "Microsoft Excel",
            "Data Analysis",
            "Data Visualization"
        ]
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
        title: "AfyaLink",
        category: "Web Development",
        description:
            "A live web development project showcasing my practical experience in building digital solutions.",
        tags: ["HTML", "CSS", "JavaScript"],
        link: "https://afyalink-xi.vercel.app/"
    },
    {
        title: "Mshauri",
        category: "Web Development",
        description:
            "A practical web project demonstrating my continued exploration of website development and digital experiences.",
        tags: ["Web Development", "Frontend"],
        link: "https://mshauri-six.vercel.app/"
    },
    {
        title: "Sisi",
        category: "Web Development",
        description:
            "A website project that forms part of my growing collection of practical software development work.",
        tags: ["Web Development", "Frontend"],
        link: "https://sisi-proj.vercel.app/"
    },
    {
        title: "Sleek Shop",
        category: "E-Commerce / Web Development",
        description:
            "An online shopping website project demonstrating my interest in user interfaces and digital shopping experiences.",
        tags: ["HTML", "CSS", "JavaScript", "UI/UX"],
        link: "https://sleek-shop-five.vercel.app/"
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

    if (!container) {
        console.warn(`Container not found: ${containerId}`);
        return;
    }

    container.innerHTML = items.map(template).join("");
}


// 6. RENDER SKILLS
renderList("skills-container", skills, skill => `

    <article class="skill-card">

        <h3>${skill.title}</h3>

        <div class="skill-tags">

            ${skill.items.map(item => `
                <span class="skill-tag">${item}</span>
            `).join("")}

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

            ${job.details.map(detail => `
                <li>${detail}</li>
            `).join("")}

        </ul>

    </article>

`);


// 8. RENDER PROJECTS
renderList("projects-container", projects, project => `

    <article class="project-card">

        <span class="project-category">
            ${project.category}
        </span>

        <h3>${project.title}</h3>

        <p>${project.description}</p>

        <div class="project-tags">

            ${project.tags.map(tag => `
                <span>${tag}</span>
            `).join("")}

        </div>

        <div class="project-links">

            <a
                href="${project.link}"
                target="_blank"
                rel="noopener noreferrer"
                class="project-link"
            >
                Live Website ↗
            </a>

        </div>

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


// 10. INITIALIZE ICONS
function initializeIcons() {

    if (window.lucide) {
        window.lucide.createIcons();
    }

}

// Initialise after all dynamic content is rendered
initializeIcons();


// 11. SUCCESS MESSAGE
console.log("Benadatah's portfolio loaded successfully!");
console.log(`${projects.length} projects loaded successfully!`);