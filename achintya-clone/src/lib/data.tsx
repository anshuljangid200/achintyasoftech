import {
    Video, MonitorPlay, Terminal, UserCheck, Layers, Briefcase, MessageCircle, ClipboardList,
    MousePointerClick, FileText, CreditCard, CheckCircle, Globe, Code2, BrainCircuit, Database, Cpu
} from "lucide-react";

export const highlights = [
    { icon: <Video size={32} />, title: "300+ lectures", description: "In-depth concept lectures" },
    { icon: <MonitorPlay size={32} />, title: "Live Classes", description: "Intermittent classes" },
    { icon: <Terminal size={32} />, title: "750+ problems", description: "Handpicked problems for your practice" },
    { icon: <UserCheck size={32} />, title: "1:1 Mentorship", description: "Meet mentors whenever you need any help" },
    { icon: <Layers size={32} />, title: "Full Stack Dev Project", description: "Work on Industry level projects" },
    { icon: <Briefcase size={32} />, title: "Placements", description: "Performance based Referrals" },
    { icon: <MessageCircle size={32} />, title: "Doubt Resolution", description: "1:1 Doubt Resolution" },
    { icon: <ClipboardList size={32} />, title: "Personalised plans", description: "Tailored for your needs" }
];

export const registrationSteps = [
    { title: "Select Course", icon: <MousePointerClick size={24} /> },
    { title: "Choose A Plan", icon: <ClipboardList size={24} /> },
    { title: "Fill Basic Information", icon: <FileText size={24} /> },
    { title: "Make Payment", icon: <CreditCard size={24} /> },
    { title: "Done", icon: <CheckCircle size={24} /> }
];

export const trendingPrograms = [
    {
        title: "Full Stack Web Development",
        slug: "full-stack-web-development",
        icon: <Globe size={40} />,
        description: "Learn HTML, CSS, Bootstrap, Tailwind CSS, Javascript, React JS, Node JS, Express JS, Angular JS, Mongo DB, Mysql",
        color: "#ED9529"
    },
    {
        title: "Data Structures & Algorithms",
        slug: "data-structures-algorithms",
        icon: <Code2 size={40} />,
        description: "Learn Arrays, Stack, Queue, Lists, Searching, Sorting, Trees, Graphs, Algorithms, DBMS, Computer Networks, Operationg Systems",
        color: "green"
    },
    {
        title: "Machine Learning",
        slug: "machine-learning",
        icon: <BrainCircuit size={40} />,
        description: "Learn Python Programming, R Programming, Jupyter Notebook, Statistics, Data Preprocessiong, Decision Tree, Regression",
        color: "#C6C1EA"
    },
    {
        title: "Data Science",
        slug: "data-science",
        icon: <Database size={40} />,
        description: "Learn Python Programming, MySql, Data Analytics Generative AI, Data Visualization, Pandas, Numpy",
        color: "yellow"
    },
    {
        title: "Artificial Intelligence",
        slug: "artificial-intelligence",
        icon: <Cpu size={40} />,
        description: "Learn AI Tools, Generative AI, Prompt Engineering, LLM, Long Chain, RAG, Denoising, Ethical Principles",
        color: "red"
    }
];

export const pricingPlans = [
    {
        title: "Starter",
        duration: "1 Month",
        price: "₹ 6999",
        originalPrice: "₹ 8299",
        perMonth: "₹ 6999/month",
        popular: false,
        features: [
            "Try The Course",
            "Free 7 Days",
            "250+ Hours of Content",
            "Free 1:1 Doubt Sessions",
            "Free Placement Support",
            "Learn at Your Own Pace",
            "Access to Recorded Sessions"
        ]
    },
    {
        title: "Most Popular",
        duration: "6 Months",
        price: "₹ 35499",
        originalPrice: "₹ 44599",
        perMonth: "₹ 5916/month",
        popular: true,
        features: [
            "Free 7 Days",
            "250+ Hours of Content",
            "Free 1:1 Doubt Sessions",
            "Free Placement Support",
            "Learn at Your Own Pace",
            "Access to Recorded Sessions",
            "45 Days of FREE Subscription Pause",
            "Free Basic Interview Preparation Kit"
        ]
    },
    {
        title: "Best Value",
        duration: "12 Months",
        price: "₹ 63499",
        originalPrice: "₹ 99399",
        perMonth: "₹ 5291/month",
        popular: false,
        features: [
            "Free 7 Days",
            "250+ Hours of Content",
            "Free 1:1 Doubt Sessions",
            "Free Placement Support",
            "Learn at Your Own Pace",
            "Access to Recorded Sessions",
            "90 Days of FREE Subscription Pause",
            "Free Premium Interview Preparation Kit"
        ]
    }
];

export const otherPrograms = [
    { title: "Salesforce", slug: "salesforce", description: "Learn Cloud Computing, Data Mangement, Security & Data Access, Object Builder, Wrokflow, Visulaforce, Apex Programming", color: "blue" },
    { title: "Azure", slug: "azure", description: "Learn Networking, Visual Machines, Subnet, DNS, Disk Encryption, Hybrid Connectivity, Security, Migration", color: "#C6C1EA" },
    { title: "AWS", slug: "aws", description: "Learn AWS Infrastructure, Amazon EC2, EFS, EBS, DynamoDB, Hibernation, Route, Migration, Automation", color: "orange" },
    { title: "Business Analytics", slug: "business-analytics", description: "Learn Marketing, Python Programming, R Programming, Tableau, Power BI, Excel, MySql, Analytics, AI Tools, LLM", color: "yellow" },
    { title: "Data Analytics", slug: "data-analytics", description: "Learn Tableau, Power BI, Excel, MySql, Analytics, AI Tools, LLM, Python Programming, R Programming", color: "green" },
    { title: "Digital Marketing", slug: "digital-marketing", description: "Marketing Objective, Brand Development, SEO, SMO, Content Marketing, Wordpress, Automation, AI", color: "#C6C1EA" },
    { title: "C Programming", slug: "c-programming", description: "Learn C Fundamentals, Functions, Structure, Union, Pointers, File Handling, Exception Handling, DSA", color: "#ED9529" },
    { title: "C++ Programming", slug: "cpp-programming", description: "Learn C++ Fundamentals, Functions, Object Oriented Programming, File Handling, Excetion Handling, DSA", color: "#ED9529" },
    { title: "Java Programming", slug: "java-programming", description: "Learn Java Fundamentals, Functions, Object Oriented Programming, Wrapper Class, Exception Handling, DSA", color: "red" },
    { title: "Python Programming", slug: "python-programming", description: "Learn Python Fundamentals, Functions, Object Oriented Programming, Sets, Dictionary, List, Tuple, DSA, DBMS", color: "yellow" },
    { title: "Django Programming", slug: "django-programming", description: "Learn Python Fundamentals, Functions, Django Basics, MySql, Views, Templates, Models, Django Admin, Query Sets", color: "green" },
    { title: "C# Programming", slug: "csharp-programming", description: "Learn C# Fundamentals, Functions, Strings, Object Oriented Programminng, File Handling, Exception Handling, DSA", color: "#C6C1EA" },
    { title: ".NET Core", slug: "dotnet-core", description: "Learn C# Programming, Object Oriented Programming, File Handling, Exception Handling, .Net Core Fundamentals", color: "#C6C1EA" },
    { title: ".NET MVC", slug: "dotnet-mvc", description: "Learn C# Programming, Object Oriented Programming, File Handling, Exception Handling, .Net MVC Fundamentals", color: "#ED9529" },
    { title: "PHP Laravel", slug: "php-laravel", description: "Learn PHP Fundamentals, Stings, PHP Forms, MySql, Laravel Fundamentals, Sessions, Cookies, Authentication", color: "red" },
    { title: "Database Management Systems", slug: "dbms", description: "Learn MySql, NoSql, Mongo DB, CRUD Operations, Operators, Keys, Joins, Functions, Data Types", color: "orange" },
    { title: "Interview Preparation Kit", slug: "interview-prep", description: "Technical & Non-Technical Interview Preparation, Mock Interviews, English Speaking, Personality Development", color: "green" }
];

export const faqs = [
    { question: "When can I start my classes?", answer: "New batches start every week. You can choose a slot that fits your schedule upon registration." },
    { question: "What is the course duration?", answer: "Course duration varies depending on the program, typically ranging from 3 to 6 months including project work." },
    { question: "Can I register for any upcoming batch?", answer: "Yes, you can pre-register for upcoming batches to secure your spot in advance." },
    { question: "What are the prerequisites for taking the course?", answer: "Most courses start from basics and require no prior coding experience. Just a laptop and zeal to learn!" },
    { question: "How does Doubt Support work?", answer: "We provide 1:1 doubt resolution support where you can schedule sessions with mentors to clear your queries." },
    { question: "What is free Pause feature?", answer: "If you need a break due to exams or personal reasons, you can pause your course and resume later without any extra cost." },
    { question: "When can I avail Mock Interviews?", answer: "Mock interviews are conducted towards the end of the course to prepare you for real placement drives." },
    { question: "Will there be any placement assistance?", answer: "Yes, we provide 100% placement assistance including resume building, referrals, and interview prep." },
    { question: "What is recorded session feature?", answer: "All live classes are recorded and available in your dashboard for lifetime access so you can revise anytime." },
    { question: "Is there any free trial?", answer: "We offer a demo class for you to experience our teaching methodology before committing to the full course." },
    { question: "When will I get the course curriculum?", answer: "You can download the detailed syllabus brochure from our website or get it from our counselors." },
    { question: "Do you provide scholarship?", answer: "Yes, merit-based scholarships are available for deserving candidates based on a screening test." },
    { question: "How to get scholarship?", answer: "You can apply for a scholarship by taking our entrance assessment test available on the portal." }
];
