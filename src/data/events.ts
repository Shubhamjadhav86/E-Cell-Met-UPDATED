export interface EventType {
    id: string;
    title: string;
    date: string;
    category: string;
    image: string;
    shortDescription: string;
    fullDescription: string;
    location: string;
}

export const EVENTS_DATA: EventType[] = [
    {
        id: "1",
        title: "E-Summit '24",
        date: "February 09, 2024",
        category: "Flagship",
        image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?q=80&w=2070&auto=format&fit=crop",
        shortDescription: "The biggest entrepreneurial summit of the year.",
        fullDescription: "E-Summit '24 brought together industry leaders, students, and startups for a 2-day extravaganza of learning, networking, and competition. Featuring keynote speakers from top unicorns and engaging workshops.",
        location: "Main Auditorium"
    },
    {
        id: "2",
        title: "IPL Auction",
        date: "December 01, 2024",
        category: "Simulation",
        image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=2070&auto=format&fit=crop",
        shortDescription: "Strategic bidding war simulation.",
        fullDescription: "A high-intensity simulation of the IPL Auction where participants managed virtual budgets to build the strongest cricket team. Tested strategic thinking, resource allocation, and negotiation skills.",
        location: "Seminar Hall 1"
    },
    {
        id: "3",
        title: "TedX MET",
        date: "March 15, 2024",
        category: "Talks",
        image: "https://images.unsplash.com/photo-1475721027187-402ad2989a38?q=80&w=2070&auto=format&fit=crop",
        shortDescription: "Ideas worth spreading.",
        fullDescription: "An independently organized TED event featuring inspiring talks from diverse fields including technology, art, and social entrepreneurship.",
        location: "Convention Centre"
    },
    {
        id: "4",
        title: "Startup Expo",
        date: "January 20, 2024",
        category: "Exhibition",
        image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?q=80&w=2070&auto=format&fit=crop",
        shortDescription: "Showcasing student innovations.",
        fullDescription: "A platform for student startups to display their prototypes and business models to investors and the general public.",
        location: "Campus Grounds"
    },
    {
        id: "5",
        title: "Hackathon 2.0",
        date: "April 05, 2024",
        category: "Competition",
        image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?q=80&w=2070&auto=format&fit=crop",
        shortDescription: "24-hour coding marathon.",
        fullDescription: "Participants raced against the clock to build innovative software solutions for real-world problems. Mentors provided guidance throughout the night.",
        location: "Tech Labs"
    },
    {
        id: "6",
        title: "Founder's Talk",
        date: "September 10, 2024",
        category: "Workshop",
        image: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2070&auto=format&fit=crop",
        shortDescription: "Insights from successful founders.",
        fullDescription: "An intimate session with the founder of a successful logistics startup, sharing the journey from idea to IPO.",
        location: "Conference Room"
    },
    {
        id: "7",
        title: "Pitch Perfect",
        date: "October 12, 2024",
        category: "Competition",
        image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=2070&auto=format&fit=crop",
        shortDescription: "Elevator pitch competition.",
        fullDescription: "Students had 3 minutes to pitch their business ideas to a panel of angel investors. The winner received seed funding.",
        location: "Lecture Hall 3"
    },
    {
        id: "8",
        title: "Marketing Workshop",
        date: "November 05, 2024",
        category: "Workshop",
        image: "https://images.unsplash.com/photo-1533750516457-a7f992034fec?q=80&w=2070&auto=format&fit=crop",
        shortDescription: "Mastering digital marketing.",
        fullDescription: "A hands-on workshop covering SEO, social media marketing, and content strategy for modern businesses.",
        location: "Computer Lab 2"
    },
    {
        id: "9",
        title: "Ideathon",
        date: "August 18, 2024",
        category: "Competition",
        image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2070&auto=format&fit=crop",
        shortDescription: "Brainstorming innovative solutions.",
        fullDescription: "A structured brainstorming session where teams generated and refined business ideas centered around sustainability.",
        location: "Innovation Hub"
    },
    {
        id: "10",
        title: "Financial Literacy",
        date: "July 22, 2024",
        category: "Seminar",
        image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?q=80&w=2070&auto=format&fit=crop",
        shortDescription: "Managing personal and business finance.",
        fullDescription: "Experts discussed investment strategies, tax planning, and how to manage cash flow for early-stage startups.",
        location: "Online Webinar"
    },
    {
        id: "11",
        title: "Women in Biz",
        date: "March 08, 2024",
        category: "Panel",
        image: "https://images.unsplash.com/photo-1573164713988-8665fc963095?q=80&w=2070&auto=format&fit=crop",
        shortDescription: "Celebrating female entrepreneurs.",
        fullDescription: "A panel discussion featuring prominent women leaders sharing their challenges and triumphs in the business world.",
        location: "Main Auditorium"
    },
    {
        id: "12",
        title: "Networking Night",
        date: "May 19, 2024",
        category: "Networking",
        image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?q=80&w=2070&auto=format&fit=crop",
        shortDescription: "Building professional connections.",
        fullDescription: "An informal evening mixer for students, alumni, and industry professionals to connect and collaborate.",
        location: "Rooftop Garden"
    },
    {
        id: "13",
        title: "Product Design",
        date: "June 14, 2024",
        category: "Workshop",
        image: "https://images.unsplash.com/photo-1586717791821-3f44a5638d48?q=80&w=2070&auto=format&fit=crop",
        shortDescription: "Designing user-centric products.",
        fullDescription: "A deep dive into UX/UI principles and design thinking methodologies for creating products that users love.",
        location: "Design Studio"
    },
    {
        id: "14",
        title: "Crisis Management",
        date: "September 25, 2024",
        category: "Simulation",
        image: "https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=80&w=2070&auto=format&fit=crop",
        shortDescription: "Navigating business crises.",
        fullDescription: "Teams were thrust into simulated PR disasters and operational failures to test their crisis response capabilities.",
        location: "Seminar Hall 2"
    },
    {
        id: "15",
        title: "Year End Gala",
        date: "December 30, 2024",
        category: "Celebration",
        image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=2070&auto=format&fit=crop",
        shortDescription: "Celebrating a year of achievements.",
        fullDescription: "A formal dinner and awards ceremony recognizing the outstanding contributions of E-Cell members throughout the year.",
        location: "Grand Ballroom"
    }
];
