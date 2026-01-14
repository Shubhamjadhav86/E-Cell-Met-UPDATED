'use client'

import { useState, useRef, useEffect } from 'react'
import { useSearchParams } from 'next/navigation'
import TextMemberRow from './TextMemberRow'
import { LEGACY_TEAM_2025, ELITE_TEAM, SEED_TEAM, TeamMember } from '@/data/teamMembers'
import styles from './team.module.css'
import '../../styles/team.css' // Import global team styles for cards
import TeamBackground from '@/components/TeamBackground'

type TeamType = 'core2025' | 'coreElite' | 'seed'

// Helper function to organize members by hierarchy
function organizeTeamMembers(members: TeamMember[], isLegacyTeam: boolean = false) {
    const leadership: TeamMember[] = []
    const coreTeam: TeamMember[] = []
    const departments: Record<string, { lead: TeamMember | null, members: TeamMember[] }> = {}
    const volunteers: TeamMember[] = []

    members.forEach(member => {
        const role = member.role.toLowerCase()

        // Leadership positions (President, VP, Secretary) - Removed Treasurer from here
        if (role === 'president' || role === 'vice president' ||
            role.includes('secretary')) {
            leadership.push(member)
            return
        }
        // Core Team: Treasurers, Leads, Heads ONLY
        let isCore = false
        if (
            role === 'treasurer' ||
            role.includes('lead') ||
            role.includes('head')
        ) {
            coreTeam.push(member)
            isCore = true
        }
        // Volunteers - Moved to Departments as 'Outreach Team'
        if (role.includes('volunteer')) {
            if (!departments['Outreach Team']) {
                departments['Outreach Team'] = { lead: null, members: [] }
            }
            departments['Outreach Team'].members.push(member)
            return
        }
        // Department Members
        // Logic runs for everyone not returned above (allows duplicates for Leads)
        {
            let deptName = ''

            if (role.includes('technical')) deptName = 'Technical Team'
            else if (role.includes('design')) deptName = 'Design Team'
            else if (role.includes('event')) deptName = 'Events Team'
            else if (role.includes('marketing')) deptName = 'Marketing Team'
            else if (role.includes('media')) deptName = 'Media Team'
            else if (role.includes('operations')) deptName = 'Operations Team'
            else if (role.includes('documentation')) deptName = 'Documentation Team'
            else if (role.includes('outreach')) deptName = 'Outreach Team'
            else if (role.includes('senior')) return; // Skip Senior Members 
            else deptName = 'Other Team'

            // Avoid adding Treasurer/orphaned-Core-members to 'Other Team'
            if (isCore && deptName === 'Other Team') {
                // Do nothing
            } else {
                if (!departments[deptName]) {
                    departments[deptName] = { lead: null, members: [] }
                }
                departments[deptName].members.push(member)
            }
        }
    })

    return { leadership, coreTeam, departments, volunteers }
}

// Helper function to format role display
function formatRoleDisplay(role: string): string {
    const roleLower = role.toLowerCase()

    // For leadership positions, keep the full title
    if (roleLower === 'president' || roleLower === 'vice president' ||
        roleLower.includes('secretary') || roleLower === 'treasurer') {
        return role
    }

    // For leads, just show "Lead"
    if (roleLower.includes('lead') || roleLower.includes('co-lead')) {
        return 'Lead'
    }

    // For senior members/advisors
    if (roleLower.includes('senior')) {
        return 'Senior Member'
    }

    // For volunteers
    if (roleLower.includes('volunteer')) {
        return 'Volunteer'
    }

    // For graphic designer or special roles
    if (roleLower.includes('graphic designer')) {
        return 'Graphic Designer'
    }
    if (roleLower.includes('public relations')) {
        return 'Public Relations'
    }

    // For regular team members, return empty string (team name is in header)
    return ''
}

// Scroll Reveal Component
function ScrollReveal({ children, direction }: { children: React.ReactNode, direction: 'left' | 'right' }) {
    const ref = useRef<HTMLDivElement>(null)
    const [isVisible, setIsVisible] = useState(false)

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            setIsVisible(entry.isIntersecting)
        }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' }) // Adjusted threshold/margin for better trigger

        if (ref.current) observer.observe(ref.current)

        return () => observer.disconnect()
    }, [])

    return (
        <div
            ref={ref}
            className={`${styles.scrollReveal} ${isVisible ? styles.scrollRevealVisible : ''}`}
            style={{ height: '100%' }}
        >
            {children}
        </div>
    )
}

export default function TextTeamSection() {
    const searchParams = useSearchParams()
    const initialTab = searchParams.get('tab') as TeamType | null
    const [selectedTeam, setSelectedTeam] = useState<TeamType>(initialTab || 'core2025')
    const [expandedDepartments, setExpandedDepartments] = useState<Record<string, boolean>>({})
    const [coreTeamExpanded, setCoreTeamExpanded] = useState(false)


    const teams = [
        { id: 'core2025' as TeamType, label: 'Team Legacy', data: LEGACY_TEAM_2025, isLegacy: true },
        { id: 'coreElite' as TeamType, label: 'Team Elite', data: ELITE_TEAM, isLegacy: false },
        { id: 'seed' as TeamType, label: 'Team Seed', data: SEED_TEAM, isLegacy: false }
    ]

    const currentTeam = teams.find(t => t.id === selectedTeam)!
    const { leadership, coreTeam, departments, volunteers } = organizeTeamMembers(currentTeam.data, currentTeam.isLegacy)

    // Sort departments: Technical First, Events Last, others Alphabetical
    const sortedDepartmentEntries = Object.entries(departments).sort(([keyA], [keyB]) => {
        if (keyA === 'Events Team') return 1 // Move Events to end
        if (keyB === 'Events Team') return -1

        if (keyA === 'Technical Team') return -1 // Move Technical to Start (before Design)
        if (keyB === 'Technical Team') return 1

        return keyA.localeCompare(keyB) // Alphabetical for others
    })

    // Toggle department expansion
    const toggleDepartment = (deptName: string) => {
        setExpandedDepartments(prev => ({
            ...prev,
            [deptName]: !prev[deptName]
        }))
    }

    // Reset expanded departments when team changes
    const handleTeamChange = (teamId: TeamType) => {
        setSelectedTeam(teamId)
        setExpandedDepartments({})
        setCoreTeamExpanded(false)
    }

    // Scroll Reveal for Cards (Mobile Only)
    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                // Only act on mobile/tablet widths matching CSS media query
                if (window.innerWidth <= 1024) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('card-revealed')
                    } else {
                        entry.target.classList.remove('card-revealed')
                    }
                }
            })
        }, { threshold: 0.6 }) // Trigger when 60% visible

        // Small timeout to ensure DOM is ready after tab switch
        const timeoutId = setTimeout(() => {
            const cards = document.querySelectorAll('.leader-card')
            cards.forEach(card => observer.observe(card))
        }, 100)

        return () => {
            observer.disconnect()
            clearTimeout(timeoutId)
        }
    }, [selectedTeam]) // Re-run when team changes

    return (
        <section className={styles.teamSection}>
            <TeamBackground />
            <div className={styles.container}>
                {/* Page Header */}
                <div className={styles.pageHeader}>
                    <div className={styles.badge}>E-Cell MET</div>
                    <h1 className={styles.pageTitle}>
                        Team <span className={styles.titleHighlight}>Directory</span>
                    </h1>
                    <p className={styles.pageSubtitle}>
                        Meet the brilliant minds driving innovation and entrepreneurship at E-Cell MET
                    </p>
                </div>

                {/* Custom Segment Control */}
                <div className={styles.segmentControl}>
                    {teams.map((team) => (
                        <button
                            key={team.id}
                            onClick={() => handleTeamChange(team.id)}
                            className={`${styles.segmentButton} ${selectedTeam === team.id ? styles.segmentButtonActive : ''}`}
                        >
                            {team.label}
                        </button>
                    ))}
                </div>

                {/* Selected Team */}
                <div className={styles.teamGroup}>
                    <div className={styles.teamHeader}>
                        <h2 className={styles.teamHeading}>{currentTeam.label}</h2>
                        <div className={styles.teamCount}>{currentTeam.data.length} members</div>
                    </div>
                    <div className={styles.divider}></div>

                    <div className={styles.membersList}>
                        {/* Core Team Cards Grid (Replaced Text Rows) */}
                        <div className={`core-team-grid ${selectedTeam === 'coreElite' ? 'team-2023' : selectedTeam === 'seed' ? 'team-seed' : ''}`} style={{ marginBottom: '3rem' }}>
                            {[...leadership, ...coreTeam].map((member, index) => (
                                <div key={`card-${index}`} className="leader-card">
                                    <div className="leader-bg-img">
                                        <img src={member.image || 'https://placehold.co/400'} alt={member.name} />
                                    </div>

                                    <div className="leader-content-wrapper">
                                        <div className="leader-avatar">
                                            <img src={member.image || 'https://placehold.co/100'} alt={member.name} />
                                        </div>

                                        <div className="leader-info">
                                            <h3 className="leader-name">{member.name}</h3>
                                            <p className="leader-role">{member.role}</p>
                                        </div>

                                        <div className="leader-contacts">
                                            <a href={`mailto:${member.email}`} className="contact-icon" title="Email">
                                                <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>
                                            </a>
                                            <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="contact-icon" title="LinkedIn">
                                                <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
                                            </a>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Teams Grid Container */}
                        <div className={styles.teamsGrid}>
                            {/* Department Sections */}
                            {sortedDepartmentEntries.map(([deptName, dept], index) => {
                                // Calculate global index including Core Team
                                const effectiveIndex = coreTeam.length > 0 ? index + 1 : index
                                const direction = effectiveIndex % 2 === 0 ? 'left' : 'right'

                                // Sort members: Leads first (FOR ALL TEAMS NOW)
                                let sortedMembers = [...dept.members]
                                sortedMembers.sort((a, b) => {
                                    const isALead = a.role.toLowerCase().includes('lead') || a.role.toLowerCase().includes('co-lead')
                                    const isBLead = b.role.toLowerCase().includes('lead') || b.role.toLowerCase().includes('co-lead')
                                    if (isALead && !isBLead) return -1
                                    if (!isALead && isBLead) return 1
                                    return 0
                                })

                                return (
                                    <ScrollReveal key={deptName} direction={direction}>
                                        <div className={styles.departmentSection}>
                                            <div className={styles.departmentHeader}>
                                                <h3 className={styles.departmentTitle}>{deptName}</h3>
                                            </div>

                                            {/* Department Members */}
                                            {(() => {
                                                const isExpanded = expandedDepartments[deptName]

                                                // Legacy: Lead + 3 members (Total 4)
                                                // Others: Lead + 2 members (Total 3)
                                                const initialShowCount = currentTeam.isLegacy ? 4 : 3

                                                const displayMembers = isExpanded ? sortedMembers : sortedMembers.slice(0, initialShowCount)
                                                // Always show button if requested
                                                const remainingCount = Math.max(0, sortedMembers.length - initialShowCount)

                                                return (
                                                    <>
                                                        {displayMembers.map((member, index) => {
                                                            const isMemberLead = (member.role.toLowerCase().includes('lead') || member.role.toLowerCase().includes('co-lead'))
                                                            return (
                                                                <TextMemberRow
                                                                    key={`${deptName}-${index}`}
                                                                    member={{
                                                                        name: member.name,
                                                                        role: formatRoleDisplay(member.role),
                                                                        emailLink: `mailto:${member.email}`,
                                                                        linkedinLink: member.linkedin
                                                                    }}
                                                                    isLead={isMemberLead}
                                                                />
                                                            )
                                                        })}
                                                        <button
                                                            className={styles.viewMoreButton}
                                                            onClick={() => toggleDepartment(deptName)}
                                                        >
                                                            {isExpanded ? 'View Less' : `View More (${remainingCount} more)`}
                                                        </button>
                                                    </>
                                                )
                                            })()}
                                        </div>
                                    </ScrollReveal>
                                )
                            })}
                        </div>


                    </div>
                </div>
            </div>
        </section >
    )
}
