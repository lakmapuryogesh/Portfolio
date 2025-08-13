// Portfolio Configuration
// Edit this file to customize your portfolio content

const PORTFOLIO_CONFIG = {
    // Personal Information
    personal: {
        name: "LAKMAPUR YOGESH",
        title: "Computer Science Student & Developer",
        description: "Passionate about data structures, algorithms, and building innovative solutions. Currently pursuing B.Tech in Computer Science with strong foundation in programming and problem-solving.",
        email: "lakmapuryogesh@gmail.com",
        phone: "+91-8688864383",
        location: "Nizamabad, Telangana",
        profileImage: "assets/images/profile.png",
        about: [
            "I'm a dedicated Computer Science student at Gokaraju Rangaraju Institute of Engineering and Technology with a strong academic background and passion for technology. My journey in tech started with curiosity and has evolved into a focused pursuit of software development and problem-solving.",
            "With expertise in Java, C, SQL, and web technologies, I enjoy creating applications that solve real-world problems. I'm always eager to learn new technologies and collaborate on exciting projects."
        ],
        stats: [
            { number: "8.45", label: "B.Tech CGPA" },
            { number: "300+", label: "Problems Solved" },
            { number: "319", label: "TS ECET Rank" }
        ]
    },

    // Social Media Links
    social: {
        github: "https://github.com/lakmapuryogesh",
        linkedin: "https://linkedin.com/in/lakmapuryogesh",
        twitter: "#",
        instagram: "#"
    },

    // Education & Experience
    experience: [
        {
            title: "B.Tech - Computer Science and Engineering",
            company: "Gokaraju Rangaraju Institute of Engineering and Technology",
            period: "2022 - 2025",
            location: "Hyderabad, Telangana",
            responsibilities: [
                "CGPA: 8.45",
                "Studying core computer science concepts including DSA, Operating Systems, OOPs",
                "Learning Computer Networks, DBMS, and advanced programming concepts"
            ]
        },
        {
            title: "Diploma - Computer Engineering",
            company: "Mahaveer Institute of Science And Technology",
            period: "2019 - 2022",
            location: "Hyderabad, Telangana",
            responsibilities: [
                "CGPA: 7.96",
                "Developed strong foundation in computer engineering principles",
                "Gained practical experience in programming and system design"
            ]
        },
        {
            title: "Secondary School",
            company: "Vivekananda High School",
            period: "upto - 2019",
            location: "Nizamabad, Telangana",
            responsibilities: [
                "CGPA: 8.8",
                "Built strong academic foundation in science and mathematics",
                "Developed problem-solving and analytical thinking skills"
            ]
        }
    ],

    // Skills by Category
    skills: {
        languages: ["Java", "C", "SQL"],
        technologies: ["HTML5", "CSS3"],
        concepts: ["DSA", "Operating Systems", "OOPs Concepts", "Computer Networks", "DBMS"],
        tools: ["VS Code", "Git"],
        platforms: ["Smart Interviews"]
    },

    // Projects
    projects: [
        {
            name: "Customer Kaleidoscope",
            description: "A machine learning project that categorizes datasets into clusters, utilizing data analytics and technology to understand and predict consumer behavior. Identifies and analyzes clusters to gain insights into various customer behaviors using datasets gathered from online websites.",
            technologies: ["Machine Learning", "Python", "Data Analytics"],
            demoLink: "#",
            codeLink: "#",
            icon: "fas fa-chart-pie"
        },
        {
            name: "Application Form",
            description: "A front-end application using HTML and CSS framework for entering user details. Includes various input fields like name, email, and other user information with responsive design.",
            technologies: ["HTML", "CSS", "Frontend Development"],
            demoLink: "#",
            codeLink: "#",
            icon: "fas fa-file-alt"
        }
    ],

    // Contact Form Configuration
    contact: {
        title: "Let's work together!",
        description: "I'm always interested in new opportunities and exciting projects. Feel free to reach out if you'd like to collaborate or just want to say hello.",
        // For EmailJS integration
        emailjs: {
            serviceId: "YOUR_SERVICE_ID",
            templateId: "YOUR_TEMPLATE_ID",
            userId: "YOUR_USER_ID"
        }
    },

    // Theme Configuration
    theme: {
        primaryColor: "#2563eb",
        secondaryColor: "#fbbf24",
        gradientStart: "#667eea",
        gradientEnd: "#764ba2",
        fontFamily: "'Inter', sans-serif"
    },

    // SEO Configuration
    seo: {
        title: "LAKMAPUR YOGESH - Portfolio",
        description: "Computer Science student portfolio showcasing programming projects, DSA skills, and academic achievements",
        keywords: "computer science student, java developer, DSA, programming, portfolio, projects",
        author: "LAKMAPUR YOGESH",
        ogImage: "path/to/your/og-image.jpg"
    }
};

// Export configuration for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = PORTFOLIO_CONFIG;
}
