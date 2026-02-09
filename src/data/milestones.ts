// [ARCHIVED] This file is an example/backup. Real data is fetched from the MongoDB database via /api/milestones.

export const MILESTONES = [
    {
        id: 'inception-2016',
        year: '28 Aug 2023',
        title: 'Inception 2016',
        description: ' Birth of E‑Cell MET, the campus launchpad for innovation.',
        images: [
            "/assets/tanmay.jpg",
            "/assets/tanmay.jpg",
            "/assets/tanmay.jpg",
            "/assets/tanmay.jpg",
            "/assets/tanmay.jpg"
        ],
        themeColor: '#FF1744',
        details: {
            aboutHeading: 'About Inception',
            fullDescription: 'The Entrepreneurship Cell was founded with a vision to foster innovation.\n\nYou can add more custom text here for 2016 specifically.',
            highlightsHeading: '2016 Highlights',
            stats: [
                { value: '100+', label: 'Members' }
            ]
        }
    },
    {
        id: 'first-mega-event-2017',
        year: '18 Sep 2023',
        title: 'First Mega Event 2017',
        description: 'Associated with IIT Bombay E‑Cell, joining India’s biggest network.',
        images: [
            "https://picsum.photos/seed/2017-1/800/600",
            "https://picsum.photos/seed/2017-2/800/600",
            "https://picsum.photos/seed/2017-3/800/600",
            "https://picsum.photos/seed/2017-4/800/600",
            "https://picsum.photos/seed/2017-5/800/600"
        ],
        themeColor: '#FF1744',
        details: {
            aboutHeading: 'Mega Event Highlights',
            fullDescription: 'Hosted our first state-level hackathon with over 500 participants.\n\nIt was a massive success involving multiple colleges.',
            highlightsHeading: 'Stats',
            stats: [
                { value: '500+', label: 'Participants' }
            ]
        }
    },
    {
        id: 'incubation-center-2018',
        year: 'Feb 2024',
        title: 'Incubation Center 2018',
        description: 'Launched our dedicated incubation center to support early-stage startups.',
        images: [
            "https://picsum.photos/seed/2018-1/800/600",
            "https://picsum.photos/seed/2018-2/800/600",
            "https://picsum.photos/seed/2018-3/800/600",
            "https://picsum.photos/seed/2018-4/800/600",
            "https://picsum.photos/seed/2018-5/800/600"
        ],
        themeColor: '#4caf50',
        details: {
            aboutHeading: 'Incubation Hub',
            fullDescription: 'Launched our dedicated incubation center to support early-stage startups.\n\nProviding mentorship, resources, and workspace.',
            highlightsHeading: 'Details',
            stats: [
                { value: '50+', label: 'Startups' }
            ]
        }
    },
    {
        id: 'national-recognition-2019',
        year: '22 Nov 2024',
        title: 'National Recognition 2019',
        description: 'Recognized as one of the top 10 E-Cells in the region.',
        images: [
            "https://picsum.photos/seed/2019-1/800/600",
            "https://picsum.photos/seed/2019-2/800/600",
            "https://picsum.photos/seed/2019-3/800/600",
            "https://picsum.photos/seed/2019-4/800/600"
        ],
        themeColor: '#ffd700',
        details: {
            aboutHeading: 'National Recognition',
            fullDescription: 'Recognized as one of the top 10 E-Cells in the region.\n\nAwarded by prestigious organizations for our impactful work.'
        }
    },
    {
        id: 'virtual-transition-2020',
        year: '2nd Feb 2025',
        title: 'Virtual Transition 2020',
        description: 'Successfully transitioned all operations online during the pandemic.',
        images: [
            "https://picsum.photos/seed/2020-1/800/600",
            "https://picsum.photos/seed/2020-2/800/600",
            "https://picsum.photos/seed/2020-3/800/600",
            "https://picsum.photos/seed/2020-4/800/600",
            "https://picsum.photos/seed/2020-5/800/600"
        ],
        themeColor: '#2196f3',
        details: {
            aboutHeading: 'Digital Era',
            fullDescription: 'Successfully transitioned all operations online during the pandemic.\n\nWe hosted webinars, online workshops, and virtual networking sessions.'
        }
    },
    {
        id: 'seed-funding-2021',
        year: '28 Feb 2025',
        title: 'Seed Funding 2021',
        description: 'Facilitated seed funding for 5 student startups.',
        images: [
            "https://picsum.photos/seed/2021-1/800/600",
            "https://picsum.photos/seed/2021-2/800/600",
            "https://picsum.photos/seed/2021-3/800/600",
            "https://picsum.photos/seed/2021-4/800/600"
        ],
        themeColor: '#00e676',
        details: {
            aboutHeading: 'Investment Milestone',
            fullDescription: 'Facilitated seed funding for 5 student startups.\n\nConnecting investors with student innovators.',
            highlightsHeading: 'Impact',
            stats: [
                { value: '5', label: 'Funded Startups' }
            ]
        }
    },
    {
        id: 'corporate-partnerships-2022',
        year: '8 Apr 2025',
        title: 'Corporate Partnerships 2022',
        description: 'Partnered with major industry players.',
        images: [
            "https://picsum.photos/seed/2022-1/800/600",
            "https://picsum.photos/seed/2022-2/800/600",
            "https://picsum.photos/seed/2022-3/800/600",
            "https://picsum.photos/seed/2022-4/800/600",
            "https://picsum.photos/seed/2022-5/800/600"
        ],
        themeColor: '#9c27b0',
        details: {
            aboutHeading: 'Industry Connection',
            fullDescription: 'Partnered with major industry players.\n\nBridging the gap between academia and industry.'
        }
    },
    {
        id: 'global-summit-2023',
        year: '29 Apr 2025',
        title: 'Global Summit 2023',
        description: 'Hosted an international entrepreneurship summit.',
        images: [
            "https://picsum.photos/seed/2023-1/800/600",
            "https://picsum.photos/seed/2023-2/800/600",
            "https://picsum.photos/seed/2023-3/800/600",
            "https://picsum.photos/seed/2023-4/800/600"
        ],
        themeColor: '#00bcd4',
        details: {
            aboutHeading: 'Going Global',
            fullDescription: 'Hosted an international entrepreneurship summit.\n\nDelegates from over 10 countries participated.'
        }
    },
    {
        id: 'sustainability-drive-2024',
        year: 'Sep 2025',
        title: 'Sustainability Drive 2024',
        description: 'Launching clean-tech initiatives.',
        images: [
            "https://picsum.photos/seed/2024-1/800/600",
            "https://picsum.photos/seed/2024-2/800/600",
            "https://picsum.photos/seed/2024-3/800/600",
            "https://picsum.photos/seed/2024-4/800/600"
        ],
        themeColor: '#dc2626',
        details: {
            aboutHeading: 'Green Initiatives',
            fullDescription: 'Starting our journey towards a sustainable future with clean-tech startups.\n\nDedicated resources for impact-driven ventures.'
        }
    },
    {
        id: 'unicorn-pipeline-2025',
        year: '22 Nov 2025',
        title: 'Unicorn Pipeline 2025',
        description: 'Nurturing student-led unicorns.',
        images: [
            "https://picsum.photos/seed/2025-1/800/600",
            "https://picsum.photos/seed/2025-2/800/600",
            "https://picsum.photos/seed/2025-3/800/600",
            "https://picsum.photos/seed/2025-4/800/600"
        ],
        themeColor: '#dc2626',
        details: {
            aboutHeading: 'Scaling Up',
            fullDescription: 'Nurturing the next generation of billion-dollar startups from our campus.\n\nGlobal mentors and venture capital access.'
        }
    },
    {
        id: 'state-honors-2026',
        year: '11 Dec 2025',
        title: 'State Honors 2026',
        description: 'Best E-Cell in the state.',
        images: [
            "https://picsum.photos/seed/2026-1/800/600",
            "https://picsum.photos/seed/2026-2/800/600",
            "https://picsum.photos/seed/2026-3/800/600",
            "https://picsum.photos/seed/2026-4/800/600"
        ],
        themeColor: '#dc2626',
        details: {
            aboutHeading: 'Excellence Awarded',
            fullDescription: 'Recognized as the best entrepreneurship ecosystem in the entire state.\n\nA testament to the hard work of our community.'
        }
    }
]
