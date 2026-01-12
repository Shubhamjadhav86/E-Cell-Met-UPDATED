// TEAM DIRECTORY DATA
// ============================================

export interface TeamMember {
    name: string
    role: string
    email: string      // Required - Gmail for contact
    linkedin: string   // Required - LinkedIn URL
    image?: string     // Optional - Profile image URL
}

// ============================================
// TEAM LEGACY (2025-26 Current Team)
// ============================================
export const LEGACY_TEAM_2025: TeamMember[] = [
    // === LEADERSHIP ===
    { name: 'Vidhi Belani', role: 'President', email: 'vidhib.btech_iot@met.bkc.edu', linkedin: 'https://www.linkedin.com/in/vidhi-belani-b89a85323/', image: '/assets/Vidhi.jpeg' },
    { name: 'Roshan Bhagat', role: 'Vice President', email: 'roshanbhagatbusiness2005@gmail.com', linkedin: 'https://www.linkedin.com/in/roshanbhagat2005/', image: '/assets/Roshan dada.jpeg' },
    { name: 'Rutuja Gavali', role: 'General Secretary', email: 'gavalirutuja2005@gmail.com', linkedin: 'https://www.linkedin.com/in/rutujagavali/', image: '/assets/Rutuja.jpeg' },


    // === CORE TEAM === (13 members: Leads + Senior Members)
    { name: 'Kavita Borade', role: 'Events Lead', email: 'kavitaboradee@gmail.com', linkedin: 'https://www.linkedin.com/in/kavita-borade', image: '/assets/kavita.jpg' },
    { name: 'Shubham Jadhav', role: 'Technical Lead', email: 'shubhamja9863@gmail.com', linkedin: 'https://www.linkedin.com/in/shubham-jadhav-b209a6307/', image: '/assets/Shubham.png' },
    { name: 'Yash Patil', role: 'Design Lead', email: 'yashpatil76317@gmail.com', linkedin: 'https://www.linkedin.com/in/yash-patil-4a4aa329a', image: '/assets/yash.jpeg' },
    { name: 'Bhushan Bhusare', role: 'Operations Lead', email: 'bbhusarephotos73@gmail.com', linkedin: 'https://www.linkedin.com/in/bhushan-bhusare-581972318', image: '/assets/Bhushan.jpeg' },
    { name: 'Kapil Jadhav', role: 'Media Team Lead', email: 'kapiljadhav1008@gmail.com', linkedin: 'https://in.linkedin.com/in/kapil-jadhav-b9589b3a2', image: '/assets/Kapil dada.jpeg' },
    { name: 'Vaishnavi Kumavat', role: 'Outreach Lead', email: 'vnkumavat05@gmail.com', linkedin: 'https://www.linkedin.com/in/vaishnavi-kumavat-459228253', image: '/assets/Vaishnavi.jpg' },
    { name: 'Rohan Patil', role: 'Marketing Lead', email: 'rohanp.btech_iot@blc.met.edu', linkedin: 'https://www.linkedin.com/in/rohansaschinpatil', image: '/assets/Rohan Patil.jpeg' },
    { name: 'Abhishek Pawar', role: 'Senior Member', email: 'abhishekpawar2005@gmail.com', linkedin: 'https://linkedin.com/in/pawar-abhishek17', image: '/assets/Abhishek dada.jpeg' },
    { name: 'Tanmay Hirodkar', role: 'Senior Member', email: 'tanmayhirodkar@gmail.com', linkedin: 'https://linkedin.com/in/hirodkar', image: '/assets/tanmay.jpg' },
    { name: 'Aditya Sonje', role: 'Senior Member', email: 'adityasonje2006@gmail.com', linkedin: 'https://www.linkedin.com/in/aditya-sonje/', image: '/assets/sonje.jpg' },
    { name: 'Darshan Mali', role: 'Senior Member', email: 'darshanmali2005@gmail.com', linkedin: 'https://www.linkedin.com/in/darshan-mali-6a740728b/', image: '/assets/darshan.jpg' },
    { name: 'Siddharth Perkar', role: 'Senior Member', email: 'siddharbtech_iot@blc.met.edu', linkedin: 'https://www.linkedin.com/in/siddharth-perkar/', image: '/assets/siddharth.png' },
    { name: 'Samarth Kuwar', role: 'Senior Member', email: 'samarthkuwar2005@gmail.com', linkedin: 'https://linkedin.com/in/samarth-kuwar-96993422b', image: '/assets/samarth.jpeg' },

    // === TECHNICAL TEAM ===
    { name: 'Sneha Dagwar', role: 'Technical Team', email: 'sneha@ecellmet.in', linkedin: 'https://www.linkedin.com/in/sneha-dagwar-69142a338' },
    { name: 'Vaishnavi Kumavat', role: 'Technical Team', email: 'vnkumavat05@gmail.com', linkedin: 'https://www.linkedin.com/in/vaishnavi-kumavat-459228253' },
    { name: 'Rahul', role: 'Technical Team', email: 'rahul@ecellmet.in', linkedin: '#' },
    { name: 'Eklavya Hire', role: 'Technical Team', email: 'eklavya@ecellmet.in', linkedin: 'https://www.linkedin.com/in/eklavya-hire-88333a387' },
    { name: 'Khushi Pal', role: 'Technical Team', email: 'khushi@ecellmet.in', linkedin: '#' },
    { name: 'Rohan Patil', role: 'Technical Team', email: 'rohanp.btech_iot@blc.met.edu', linkedin: 'https://www.linkedin.com/in/rohansaschinpatil' },
    { name: 'Yash Patil', role: 'Technical Team', email: 'yashpatil76317@gmail.com', linkedin: 'https://www.linkedin.com/in/yash-patil-4a4aa329a' },

    // === DESIGN TEAM ===
    { name: 'Mohit Borse', role: 'Design Team', email: 'mohit@ecellmet.in', linkedin: 'https://www.linkedin.com/in/mohit-borse-8306a1333' },
    { name: 'Sneha Dagwar', role: 'Design Team', email: 'sneha@ecellmet.in', linkedin: 'https://www.linkedin.com/in/sneha-dagwar-69142a338' },
    { name: 'Sakshi Wasaikar', role: 'Design Team', email: 'sakshi@ecellmet.in', linkedin: '#' },
    { name: 'Rushikesh Saskar', role: 'Design Team', email: 'rushikesh@ecellmet.in', linkedin: 'https://www.linkedin.com/in/rushikesh-saskar-a079212a4' },
    { name: 'Bhagya Patil', role: 'Design Team', email: 'bhagya@ecellmet.in', linkedin: '#' },
    { name: 'Harshal Wadge', role: 'Design Team', email: 'harshal@ecellmet.in', linkedin: 'https://www.linkedin.com/in/harshal-vadge-0540992aa' },
    { name: 'Purva Dhamne', role: 'Design Team', email: 'purva@ecellmet.in', linkedin: 'https://www.linkedin.com/in/purva-dhamne-4489a3262' },
    { name: 'Komal Mogal', role: 'Design Team', email: 'komal@ecellmet.in', linkedin: '#' },
    { name: 'Kaif Kazi', role: 'Design Team', email: 'kaif@ecellmet.in', linkedin: 'https://www.linkedin.com/in/kaif-kazi-58187b280' },
    { name: 'Kanchan Kawale', role: 'Design Team', email: 'kanchan@ecellmet.in', linkedin: '#' },
    { name: 'Bhavika Raichura', role: 'Design Team', email: 'bhauka@ecellmet.in', linkedin: 'https://www.linkedin.com/in/bhavika-raichura-a82033396' },

    // === GRAPHIC DESIGN ===
    { name: 'Rutuja Gavali', role: 'Graphic Designer', email: 'gavalirutuja2005@gmail.com', linkedin: 'https://www.linkedin.com/in/rutujagavali/' },

    // === EVENTS TEAM ===
    { name: 'Eklavya Hire', role: 'Events Team', email: 'eklavya@ecellmet.in', linkedin: 'https://www.linkedin.com/in/eklavya-hire-88333a387' },
    { name: 'Sneha Dagwar', role: 'Events Team', email: 'sneha@ecellmet.in', linkedin: 'https://www.linkedin.com/in/sneha-dagwar-69142a338' },
    { name: 'Khushi Pal', role: 'Events Team', email: 'khushi@ecellmet.in', linkedin: '#' },
    { name: 'Purva Dhamne', role: 'Events Team', email: 'purva@ecellmet.in', linkedin: 'https://www.linkedin.com/in/purva-dhamne-4489a3262' },
    { name: 'Priyanka Ripate', role: 'Events Team', email: 'priyanka@ecellmet.in', linkedin: 'https://www.linkedin.com/in/priyanka-ripote-6046a1386' },
    { name: 'Vaishnavi Nikam', role: 'Events Team', email: 'vaishnavi.n@ecellmet.in', linkedin: '#' },

    // === DOCUMENTATION TEAM ===
    { name: 'Tanisha Bablani', role: 'Documentation Team', email: 'tanisha@ecellmet.in', linkedin: 'https://www.linkedin.com/in/tanisha-bablani' },
    { name: 'Khushi Pal', role: 'Documentation Team', email: 'khushi@ecellmet.in', linkedin: '#' },
    { name: 'Rushikesh Saskar', role: 'Documentation Team', email: 'rushikesh@ecellmet.in', linkedin: 'https://www.linkedin.com/in/eklavya-hire-88333a387' },
    { name: 'Priyanka Ripote', role: 'Documentation Team', email: 'priyanka@ecellmet.in', linkedin: 'https://www.linkedin.com/in/priyanka-ripote-6046a1386' },

    // === MEDIA TEAM ===
    { name: 'Rohan Patil', role: 'Media Team', email: 'rohanp.btech_iot@blc.met.edu', linkedin: 'https://www.linkedin.com/in/rohansaschinpatil' },
    { name: 'Purva Dhamne', role: 'Media Team', email: 'purva@ecellmet.in', linkedin: 'https://www.linkedin.com/in/purva-dhamne-4489a3262' },
    { name: 'Tanvi Wagh', role: 'Media Team', email: 'tanvi@ecellmet.in', linkedin: 'https://www.linkedin.com/in/tanvi-wagh-bab793391' },
    { name: 'Harshal Wadge', role: 'Media Team', email: 'harshal@ecellmet.in', linkedin: 'https://www.linkedin.com/in/harshal-vadge-0540992aa' },
    { name: 'Ishwar Rathod', role: 'Media Team', email: 'ishwar@ecellmet.in', linkedin: 'https://www.linkedin.com/in/ishwar-rathod-9b3b56386' },
    { name: 'Priyanka Ripote', role: 'Media Team', email: 'priyanka@ecellmet.in', linkedin: 'https://www.linkedin.com/in/priyanka-ripote-6046a1386' },
    { name: 'Kaif Kazi', role: 'Media Team', email: 'kaif@ecellmet.in', linkedin: 'https://www.linkedin.com/in/kaif-kazi-58187b280' },

    // === OPERATIONS TEAM ===
    { name: 'Kaif Kazi', role: 'Operations Team', email: 'kaif@ecellmet.in', linkedin: 'https://www.linkedin.com/in/kaif-kazi-58187b280' },
    { name: 'Krishna Khode', role: 'Operations Team', email: 'krishna@ecellmet.in', linkedin: '#' },
    { name: 'Eklavya Hire', role: 'Operations Team', email: 'eklavya@ecellmet.in', linkedin: 'https://www.linkedin.com/in/eklavya-hire-88333a387' },
    { name: 'Srushti Sali', role: 'Operations Team', email: 'srushti@ecellmet.in', linkedin: 'https://www.linkedin.com/in/srushti-sali-81937628b' },
    { name: 'Rushikesh Saskar', role: 'Operations Team', email: 'rushikesh@ecellmet.in', linkedin: 'https://www.linkedin.com/in/rushikesh-saskar-a079212a4' },

    // === MARKETING TEAM ===
    { name: 'Purva Dhamne', role: 'Marketing Team', email: 'purva@ecellmet.in', linkedin: 'https://www.linkedin.com/in/purva-dhamne-4489a3262' },
    { name: 'Eklavya Hire', role: 'Marketing Team', email: 'eklavya@ecellmet.in', linkedin: 'https://www.linkedin.com/in/eklavya-hire-88333a387' },
    { name: 'Amit Pande', role: 'Marketing Team', email: 'amit@ecellmet.in', linkedin: 'https://www.linkedin.com/in/amit-pande-556787330' },
    { name: 'Khushi Pal', role: 'Marketing Team', email: 'khushi@ecellmet.in', linkedin: '#' },
    { name: 'Kaif Kazi', role: 'Marketing Team', email: 'kaif@ecellmet.in', linkedin: 'https://www.linkedin.com/in/kaif-kazi-58187b280' },

    // === VOLUNTEERS ===
    { name: 'Rakhi Mahale', role: 'Volunteer', email: 'rakhi@ecellmet.in', linkedin: '#' },
    { name: 'Maithili Patil', role: 'Volunteer', email: 'maithili@ecellmet.in', linkedin: '#' },
    { name: 'Gupta Shravani', role: 'Volunteer', email: 'guptashravani1308@gmail.in', linkedin: 'https://www.linkedin.com/in/shravani-gupta-49475a398' },
    { name: 'Pal Bhamare', role: 'Volunteer', email: 'pal@ecellmet.in', linkedin: 'https://www.linkedin.com/in/pal-bhamare-1610b52b1' },
    { name: 'Gauri Mishra ', role: 'Volunteer', email: 'gaurim2910@gmail.in', linkedin: '#' },
    { name: 'Shubham Pal', role: 'Volunteer', email: 'shubham.pal@ecellmet.in', linkedin: '#' }
]

// ============================================
// TEAM ELITE (2023-24) - Based on Handwritten Notes
// ============================================
export const ELITE_TEAM: TeamMember[] = [
    // === LEADERSHIP ===
    { name: 'Abhishek Pawar', role: 'President', email: 'abhishekpawar2005@gmail.com', linkedin: 'https://linkedin.com/in/pawar-abhishek17', image: '/assets/Abhishek dada.jpeg' },
    { name: 'Tanmay Hirodkar', role: 'Vice President', email: 'tanmayhirodkar@gmail.com', linkedin: 'https://linkedin.com/in/hirodkar', image: '/assets/tanmay.jpg' },
    { name: 'Aditya Sonje', role: 'General Secretary', email: 'adityasonje2006@gmail.com', linkedin: 'https://www.linkedin.com/in/aditya-sonje/', image: '/assets/sonje.jpg' },
    { name: 'Darshan Mali', role: 'Treasurer', email: 'darshanmali2005@gmail.com', linkedin: 'https://www.linkedin.com/in/darshan-mali-6a740728b/', image: '/assets/darshan.jpg' },

    // === DESIGN TEAM ===
    { name: 'Ashwin Shinde', role: 'Design Lead', email: 'ashwin@ecellmet.in', linkedin: 'https://www.linkedin.com/in/ashwin-shinde-00541b329', image: '/assets/ashwin.jpg' },
    { name: 'Adney Sangale', role: 'Design Team', email: 'adney@ecellmet.in', linkedin: 'https://www.linkedin.com/in/adney-sangale-97811b326' },
    { name: 'Manas Shirude', role: 'Design Team', email: 'manas@ecellmet.in', linkedin: 'https://www.linkedin.com/in/manasshirude' },
    { name: 'Rutuja Gavali', role: 'Design Team', email: 'rutuja@ecellmet.in', linkedin: 'https://www.linkedin.com/in/rutujagavali/' },
    { name: 'Shubham Jadhav', role: 'Design Team', email: 'shubham@ecellmet.in', linkedin: 'https://www.linkedin.com/in/shubham-jadhav-b209a6307/' },
    { name: 'Yash Patil', role: 'Design Team', email: 'yash@ecellmet.in', linkedin: 'https://www.linkedin.com/in/yash-patil-4a4aa329a' },
    { name: 'Mohit Borse', role: 'Design Team', email: 'mohit@ecellmet.in', linkedin: 'https://www.linkedin.com/in/mohit-borse-8306a1333' },
    { name: 'Bhushan Bhusare', role: 'Design Team', email: 'bhushan@ecellmet.in', linkedin: 'https://www.linkedin.com/in/bhushan-bhusare-581972318' },

    // === EVENTS TEAM ===
    { name: 'Vidhi Belani', role: 'Events Lead', email: 'vidhib.btech_iot@met.bkc.edu', linkedin: 'https://www.linkedin.com/in/vidhi-belani-b89a85323/', image: '/assets/Vidhi.jpeg' },
    { name: 'Kavita Borade', role: 'Events Team', email: 'kavitaboradee@gmail.com', linkedin: 'https://www.linkedin.com/in/kavita-borade' },
    { name: 'Pratik Bhand', role: 'Events Team', email: 'pratik@ecellmet.in', linkedin: '#' },
    { name: 'Vaishnavi Kumavat', role: 'Events Team', email: 'vnkumavat05@gmail.com', linkedin: 'https://www.linkedin.com/in/vaishnavi-kumavat' },

    // === MARKETING TEAM ===
    { name: 'Siddharth Perkar', role: 'Marketing Lead', email: 'siddharbtech_iot@blc.met.edu', linkedin: 'https://www.linkedin.com/in/siddharth-perkar/', image: '/assets/siddharth.png' },
    { name: 'Rohan Patil', role: 'Marketing Team', email: 'rohan@ecellmet.in', linkedin: 'https://www.linkedin.com/in/rohansaschinpatil' },
    { name: 'Abhay Shukla', role: 'Marketing Team', email: 'abhay@ecellmet.in', linkedin: 'https://www.linkedin.com/in/abhay-shukla-852b54242' },

    // === OPERATIONS TEAM ===
    { name: 'Samarth Kuwar', role: 'Operations Lead', email: 'samarthkuwar2005@gmail.com', linkedin: 'https://linkedin.com/in/samarth-kuwar-96993422b', image: '/assets/samarth.jpeg' },
    { name: 'Pallavi Thoke', role: 'Operations Team', email: 'pallavi@ecellmet.in', linkedin: 'https://www.linkedin.com/in/pallavithoke' },
    { name: 'Roshan Bhagat', role: 'Operations Team', email: 'roshanbhagatbusiness2005@gmail.com', linkedin: 'https://www.linkedin.com/in/roshanbhagat2005/' }
]

// ============================================
// TEAM SEED (Founding Team) - Based on Handwritten Notes
// ============================================
export const SEED_TEAM: TeamMember[] = [
    // === LEADERSHIP ===
    { name: 'Siddharth Perkar', role: 'President', email: 'siddharbtech_iot@blc.met.edu', linkedin: 'https://www.linkedin.com/in/siddharth-perkar/', image: '/assets/seed team/Sidhhart P.png' },
    { name: 'Shyam Nair', role: 'Vice President', email: 'shyambtech_iot@blc.met.edu', linkedin: 'https://linkedin.com/in/shyam-nair-410192292', image: '/assets/seed team/Shyam VP.png' },
    { name: 'Samarth Kuwar', role: 'Secretary', email: 'samarthkuar2005@gmail.com', linkedin: 'https://linkedin.com/in/samarth-kuwar-96993422b', image: '/assets/seed team/Samarth secretory.png' },
    { name: 'Tanmay Hirodkar', role: 'Treasurer', email: 'tanmayhirodkar@gmail.com', linkedin: 'https://linkedin.com/in/hirodkar', image: '/assets/seed team/Tanmay T.png' },

    // === OPERATIONS TEAM ===
    { name: 'Hitesh Patil', role: 'Operations Lead', email: 'hitesh@ecellmet.in', linkedin: 'https://www.linkedin.com/in/hiteshpatil26', image: '/assets/seed team/Hitesh O.png' },
    { name: 'Mariya Ghasletwala', role: 'Operations Team', email: 'mariya@ecellmet.in', linkedin: 'https://www.linkedin.com/in/mariya-ghasletwala-1a41b628a' },
    { name: 'Tanvi Shinde', role: 'Operations Team', email: 'tanvi.s@ecellmet.in', linkedin: '#' },

    // === MARKETING TEAM ===
    { name: 'Abhishek Pawar', role: 'Marketing Lead', email: 'abhishekpawar2005@gmail.com', linkedin: 'https://linkedin.com/in/pawar-abhishek17', image: '/assets/seed team/Abhishek M.png' },
    { name: 'Darshan Mali', role: 'Marketing Team', email: 'darshanmali2005@gmail.com', linkedin: 'https://www.linkedin.com/in/darshan-mali-6a740728b/' },
    { name: 'Harsh Shukla', role: 'Marketing Team', email: 'harsh@ecellmet.in', linkedin: '#' },

    // === EVENTS TEAM ===
    { name: 'Snehal Deshmukh', role: 'Events Lead', email: 'snehal@ecellmet.in', linkedin: 'https://www.linkedin.com/in/snehal-deshmukh-aa5666275', image: '/assets/seed team/Snehal E.png' },
    { name: 'Gayatri Bhoi', role: 'Events Team', email: 'gayatri@ecellmet.in', linkedin: 'https://www.linkedin.com/in/gayatri-bhoi-a67749377' },
    { name: 'Shruti Bagul', role: 'Events Team', email: 'shruti@ecellmet.in', linkedin: 'https://www.linkedin.com/in/shruti-bagul' },
    { name: 'Vidhi Belani', role: 'Events Team', email: 'vidhib.btech_iot@met.bkc.edu', linkedin: 'https://www.linkedin.com/in/vidhi-belani-b89a85323/' },

    // === DESIGN TEAM ===
    { name: 'Aditya Sonje', role: 'Design Lead', email: 'aditysonje2006@gmail.com', linkedin: 'https://www.linkedin.com/in/aditya-sonje/', image: '/assets/seed team/Aditya D.png' },
    { name: 'Neha Kulkarni', role: 'Design Team', email: 'neha@ecellmet.in', linkedin: 'https://www.linkedin.com/in/neha-kulkarni-62a6942a5' },
    { name: 'Ashwin Shinde', role: 'Design Team', email: 'ashwin@ecellmet.in', linkedin: 'https://www.linkedin.com/in/ashwin-shinde-00541b329' },
    { name: 'Janhvi Mhase', role: 'Design Team', email: 'janhvi@ecellmet.in', linkedin: 'https://www.linkedin.com/in/janhvi-mhase-a99b43258' }
]