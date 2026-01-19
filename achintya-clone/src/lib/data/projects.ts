export const projects = [
    {
        id: 1,
        title: "Project Alpha",
        category: "Web",
        description: "A full-stack e-commerce platform built with Next.js and Stripe integration.",
        tech: ["Next.js", "TypeScript", "Stripe", "Prisma"],
        image: "https://placehold.co/400x320/png",
        links: { demo: "#", github: "#" },
        features: [
            "Real-time inventory tracking",
            "Stripe payment gateway integration",
            "User authentication with NextAuth",
            "Admin dashboard with analytics"
        ],
        stats: { stars: 124, forks: 45, users: "10k+" }
    },
    {
        id: 2,
        title: "NeuroMind",
        category: "AI/ML",
        description: "AI-powered task management assistant that learns from your habits.",
        tech: ["Python", "TensorFlow", "React", "FastAPI"],
        image: "https://placehold.co/400x320/png",
        links: { demo: "#", github: "#" },
        features: [
            "Machine learning behavior analysis",
            "Cross-platform mobile app",
            "Smart push notifications",
            "Weekly productivity reports"
        ],
        stats: { stars: 89, forks: 12, users: "2k+" }
    },
    // Add more as needed
];
