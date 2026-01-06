'use client'

import { useState } from 'react'
import Image from 'next/image'

// Fallback data to avoid import issues
const fallbackTeamData = {
  faculty: [
    {
      name: "Dr. Deepak Sharma",
      role: "Faculty Advisor",
      designation: "Professor, Dept of Computer Engineering",
      image: "/assets/Deepak sir.jpg"
    },
    {
      name: "Prof. Nayan Sir",
      role: "Faculty Advisor", 
      designation: "Assistant Professor",
      image: "/assets/nayansir.jpeg"
    },
    {
      name: "Prof. Shefali Mam",
      role: "Faculty Advisor",
      designation: "Assistant Professor", 
      image: "/assets/Shefhali mam.jpg"
    },
    {
      name: "Prof. Pathak Sir",
      role: "Faculty Advisor",
      designation: "Assistant Professor",
      image: "/assets/Pathak sir .jpeg"
    }
  ],
  currentTeam: {
    leadership: [
      { name: "Vidhi Belani", role: "President", image: "/assets/Vidhi.jpeg" },
      { name: "Roshan Bhagat", role: "Vice President", image: "/assets/Roshan dada.jpeg" },
      { name: "Rutuja Gavali", role: "General Secretary", image: "/assets/Rutuja.jpeg" }
    ],
    coreTeam: [
      { name: "Rutuja Gavali", role: "Graphic Designing", image: "/assets/Rutuja.jpeg" },
      { name: "Vaishnavi Kumavat", role: "Public Relations", image: "/assets/Vaishnavi.jpg" },
      { name: "Kavita Borade", role: "Events Team Lead", image: "/assets/kavita.jpg" },
      { name: "Shubham Jadhav", role: "Technical Team Lead", image: "/assets/shubham.jpg" },
      { name: "Bhushan Bhusare", role: "Operations Team Lead", image: "/assets/Bhushan.jpeg" },
      { name: "Kapil Jadhav", role: "Media Team Lead", image: "/assets/Kapil dada.jpeg" },
      { name: "Abhishek Pawar", role: "Senior Member", image: "/assets/Abhishek dada.jpeg" },
      { name: "Tanmay Hirodkar", role: "Senior Member", image: "/assets/tanmay.jpg" },
      { name: "Aditya Sonje", role: "Senior Member", image: "/assets/sonje.jpg" }
    ],
    designTeam: {
      name: "Design Team",
      leader: { name: "Yash Patil", role: "Design Team Lead", image: "/assets/yash.jpeg" },
      members: [
        { name: "Mohit Borse", role: "Design Team" },
        { name: "Sneha Dagwar", role: "Design Team" },
        { name: "Sakshi Wasaikar", role: "Design Team" },
        { name: "Rushikesh Saskar", role: "Design Team" }
      ]
    },
    eventsTeam: {
      name: "Events Team",
      leader: { name: "Kavita Borade", role: "Events Team Lead", image: "/assets/kavita.jpg" },
      members: [
        { name: "Eklavya Hire", role: "Events Team" },
        { name: "Sneha Dagwar", role: "Events Team" },
        { name: "Khushi Pal", role: "Events Team" },
        { name: "Purva Dhamne", role: "Events Team" }
      ]
    },
    technicalTeam: {
      name: "Technical Team",
      leader: { name: "Shubham Jadhav", role: "Technical Team Lead", image: "/assets/shubham.jpg" },
      members: [
        { name: "Yash Patil", role: "Technical Team", image: "/assets/yash.jpeg" },
        { name: "Rohan Patil", role: "Technical Team", image: "/assets/Rohan Patil.jpeg" },
        { name: "Rahul", role: "Technical Team" }
      ]
    },
    mediaTeam: {
      name: "Media Team",
      leader: { name: "Kapil Jadhav", role: "Media Team Lead", image: "/assets/Kapil dada.jpeg" },
      members: [
        { name: "Rohan Patil", role: "Media Team", image: "/assets/Rohan Patil.jpeg" },
        { name: "Purva Dhamne", role: "Media Team" },
        { name: "Tanvi Wagh", role: "Media Team" }
      ]
    }
  },
  previousTeams: {
    elite: {
      leadership: [
        { name: "Abhishek Pawar", role: "President", image: "/assets/Abhishek dada.jpeg" },
        { name: "Tanmay Hirodkar", role: "Vice President", image: "/assets/tanmay.jpg" },
        { name: "Aditya Sonje", role: "General Secretary", image: "/assets/sonje.jpg" },
        { name: "Darshan Mali", role: "Treasurer", image: "/assets/darshan.jpg" }
      ],
      teams: [
        {
          name: "Design Team",
          leader: { name: "Ashwin Shinde", role: "Design Lead", image: "/assets/ashwin.jpg" },
          members: [
            { name: "Rutuja", role: "Design Member" },
            { name: "Yash", role: "Design Member", image: "/assets/yash.jpeg" },
            { name: "Mohit", role: "Design Member" }
          ]
        }
      ]
    },
    seed: {
      leadership: [
        { name: "Siddharth Perkar", role: "President", image: "/assets/siddharth.png" },
        { name: "Samarth Kuwar", role: "Secretary", image: "/assets/samarth.jpeg" },
        { name: "Tanmay Hirodkar", role: "Treasurer", image: "/assets/tanmay.jpg" }
      ],
      teams: [
        {
          name: "Operations Team",
          leader: { name: "Hitesh Patil", role: "Operations Lead" },
          members: [
            { name: "Mariya Ghasletwala", role: "Operations Member" },
            { name: "Tanvi Shinde", role: "Operations Member" }
          ]
        }
      ]
    }
  }
}

// Try to import teamData, fallback to inline data if import fails
let teamData = fallbackTeamData
try {
  // This will be replaced with actual import when the data structure is fixed
  // import { teamData } from '@/data/teamData'
} catch (error) {
  console.log('Using fallback team data')
}

type TeamCategory = 'current' | 'elite' | 'seed'

export default function Team() {
  const [activeCategory, setActiveCategory] = useState<TeamCategory>('current')

  const renderTeamMember = (member: any, index: number) => (
    <div 
      key={index}
      className="team-member glass-panel p-6 rounded-xl text-center group hover:scale-105 transition-all duration-300"
    >
      <div className="relative w-24 h-24 mx-auto mb-4 overflow-hidden rounded-full">
        {member.image ? (
          <Image
            src={member.image}
            alt={member.name}
            fill
            className="object-cover group-hover:scale-110 transition-transform duration-500"
            sizes="96px"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-primary to-primary/60 flex items-center justify-center text-white font-bold text-xl">
            {member.name.charAt(0)}
          </div>
        )}
      </div>
      <h3 className="font-bold text-lg mb-1">{member.name}</h3>
      <p className="text-primary text-sm font-medium">{member.role}</p>
      {member.designation && (
        <p className="text-gray-400 text-xs mt-1">{member.designation}</p>
      )}
    </div>
  )

  return (
    <section id="team" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Our <span className="text-primary">Team</span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto mb-8">
            Meet the dedicated individuals driving innovation and entrepreneurship at MET E-Cell
          </p>
          <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
        </div>

        {/* Team Category Tabs */}
        <div className="flex justify-center mb-12">
          <div className="glass-panel p-2 rounded-lg">
            <div className="flex gap-2">
              {[
                { key: 'current', label: 'Current Team (2025-26)' },
                { key: 'elite', label: 'Team Elite (2023-24)' },
                { key: 'seed', label: 'Team Seed (2022-23)' }
              ].map(({ key, label }) => (
                <button
                  key={key}
                  onClick={() => setActiveCategory(key as TeamCategory)}
                  className={`px-6 py-3 rounded-md font-medium transition-all duration-300 ${
                    activeCategory === key
                      ? 'bg-primary text-black'
                      : 'text-gray-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Faculty Section */}
        {activeCategory === 'current' && (
          <div className="mb-20">
            <h3 className="text-2xl font-bold text-center mb-12">
              Faculty <span className="text-primary">Advisors</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {teamData.faculty?.map((faculty, index) => renderTeamMember(faculty, index)) || []}
            </div>
          </div>
        )}

        {/* Current Team Content */}
        {activeCategory === 'current' && (
          <div className="space-y-16">
            {/* Leadership */}
            <div>
              <h3 className="text-2xl font-bold text-center mb-8">
                Student <span className="text-primary">Leadership</span>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
                {teamData.currentTeam.leadership.map((leader, index) => renderTeamMember(leader, index))}
              </div>
            </div>

            {/* Core Team */}
            <div>
              <h3 className="text-2xl font-bold text-center mb-8">
                Core <span className="text-primary">Team</span>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {teamData.currentTeam.coreTeam.map((member, index) => renderTeamMember(member, index))}
              </div>
            </div>

            {/* Team Sections */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
              {/* Design Team */}
              <div>
                <h4 className="text-xl font-bold text-center mb-6 text-primary">
                  {teamData.currentTeam.designTeam.name}
                </h4>
                <div className="space-y-4">
                  <div className="flex justify-center">
                    {renderTeamMember(teamData.currentTeam.designTeam.leader, 0)}
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {teamData.currentTeam.designTeam.members.slice(0, 6).map((member, index) => 
                      renderTeamMember(member, index)
                    )}
                  </div>
                </div>
              </div>

              {/* Events Team */}
              <div>
                <h4 className="text-xl font-bold text-center mb-6 text-primary">
                  {teamData.currentTeam.eventsTeam.name}
                </h4>
                <div className="space-y-4">
                  <div className="flex justify-center">
                    {renderTeamMember(teamData.currentTeam.eventsTeam.leader, 0)}
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {teamData.currentTeam.eventsTeam.members.map((member, index) => 
                      renderTeamMember(member, index)
                    )}
                  </div>
                </div>
              </div>

              {/* Technical Team */}
              <div>
                <h4 className="text-xl font-bold text-center mb-6 text-primary">
                  {teamData.currentTeam.technicalTeam.name}
                </h4>
                <div className="space-y-4">
                  <div className="flex justify-center">
                    {renderTeamMember(teamData.currentTeam.technicalTeam.leader, 0)}
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {teamData.currentTeam.technicalTeam.members.slice(0, 6).map((member, index) => 
                      renderTeamMember(member, index)
                    )}
                  </div>
                </div>
              </div>

              {/* Media Team */}
              <div>
                <h4 className="text-xl font-bold text-center mb-6 text-primary">
                  {teamData.currentTeam.mediaTeam.name}
                </h4>
                <div className="space-y-4">
                  <div className="flex justify-center">
                    {renderTeamMember(teamData.currentTeam.mediaTeam.leader, 0)}
                  </div>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {teamData.currentTeam.mediaTeam.members.slice(0, 6).map((member, index) => 
                      renderTeamMember(member, index)
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Elite Team Content */}
        {activeCategory === 'elite' && (
          <div className="space-y-16">
            <div>
              <h3 className="text-2xl font-bold text-center mb-8">
                Team Elite <span className="text-primary">Leadership</span>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {teamData.previousTeams.elite.leadership.map((leader, index) => renderTeamMember(leader, index))}
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
              {teamData.previousTeams.elite.teams.map((team, teamIndex) => (
                <div key={teamIndex}>
                  <h4 className="text-xl font-bold text-center mb-6 text-primary">{team.name}</h4>
                  <div className="space-y-4">
                    <div className="flex justify-center">
                      {renderTeamMember(team.leader, 0)}
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      {team.members.map((member, index) => renderTeamMember(member, index))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Seed Team Content */}
        {activeCategory === 'seed' && (
          <div className="space-y-16">
            <div>
              <h3 className="text-2xl font-bold text-center mb-8">
                Team Seed <span className="text-primary">Leadership</span>
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                {teamData.previousTeams.seed.leadership.map((leader, index) => renderTeamMember(leader, index))}
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
              {teamData.previousTeams.seed.teams.map((team, teamIndex) => (
                <div key={teamIndex}>
                  <h4 className="text-xl font-bold text-center mb-6 text-primary">{team.name}</h4>
                  <div className="space-y-4">
                    <div className="flex justify-center">
                      {renderTeamMember(team.leader, 0)}
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      {team.members.map((member, index) => renderTeamMember(member, index))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
