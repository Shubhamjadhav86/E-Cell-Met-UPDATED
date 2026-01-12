'use client'

import React, { useState, useRef, useEffect } from 'react'
import TextMemberRow from '../app/team/TextMemberRow'
import { TeamMember } from '@/data/teamMembers'
import styles from '../app/team/team.module.css'

// Helper function to organize members by hierarchy (Copied from TextTeamSection)
function organizeTeamMembers(members: TeamMember[], isLegacyTeam: boolean = false) {
    const leadership: TeamMember[] = []
    const coreTeam: TeamMember[] = []
    const departments: Record<string, { lead: TeamMember | null, members: TeamMember[] }> = {}
    const volunteers: TeamMember[] = []

    members.forEach(member => {
        const role = member.role.toLowerCase()

        // Leadership positions
        if (role === 'president' || role === 'vice president' ||
            role.includes('secretary')) {
            leadership.push(member)
        }
        // Core Team
        else if (
            (role === 'treasurer') ||
            (isLegacyTeam && (
                role.includes('senior member') || role.includes('public relations') ||
                role.includes('graphic designer')
            ))
        ) {
            coreTeam.push(member)
        }
        // Volunteers
        else if (role.includes('volunteer')) {
            if (!departments['Outreach Team']) {
                departments['Outreach Team'] = { lead: null, members: [] }
            }
            departments['Outreach Team'].members.push(member)
        }
        // Department Members
        else {
            let deptName = ''

            if (role.includes('technical')) deptName = 'Technical Team'
            else if (role.includes('design')) deptName = 'Design Team'
            else if (role.includes('event')) deptName = 'Events Team'
            else if (role.includes('marketing')) deptName = 'Marketing Team'
            else if (role.includes('media')) deptName = 'Media Team'
            else if (role.includes('operations')) deptName = 'Operations Team'
            else if (role.includes('documentation')) deptName = 'Documentation Team'
            else deptName = 'Other Team'

            if (!departments[deptName]) {
                departments[deptName] = { lead: null, members: [] }
            }

            departments[deptName].members.push(member)
        }
    })

    return { leadership, coreTeam, departments, volunteers }
}

// Helper function to format role display
function formatRoleDisplay(role: string): string {
    const roleLower = role.toLowerCase()
    if (roleLower === 'president' || roleLower === 'vice president' ||
        roleLower.includes('secretary') || roleLower === 'treasurer') {
        return role
    }
    if (roleLower.includes('lead') || roleLower.includes('co-lead')) {
        return 'Lead'
    }
    if (roleLower.includes('senior')) {
        return 'Senior Member'
    }
    if (roleLower.includes('volunteer')) {
        return 'Volunteer'
    }
    if (roleLower.includes('graphic designer')) {
        return 'Graphic Designer'
    }
    if (roleLower.includes('public relations')) {
        return 'Public Relations'
    }
    return ''
}

// Scroll Reveal Component (Internal)
function ScrollReveal({ children, direction }: { children: React.ReactNode, direction: 'left' | 'right' }) {
    const ref = useRef<HTMLDivElement>(null)
    const [isVisible, setIsVisible] = useState(false)

    useEffect(() => {
        const observer = new IntersectionObserver(([entry]) => {
            setIsVisible(entry.isIntersecting)
        }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' })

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

interface TeamDetailedListProps {
    teamData: TeamMember[];
    isLegacy: boolean;
}

export default function TeamDetailedList({ teamData, isLegacy }: TeamDetailedListProps) {
    const [expandedDepartments, setExpandedDepartments] = useState<Record<string, boolean>>({})
    const [coreTeamExpanded, setCoreTeamExpanded] = useState(false)

    const { leadership, coreTeam, departments } = organizeTeamMembers(teamData, isLegacy)

    // Sort departments
    const sortedDepartmentEntries = Object.entries(departments).sort(([keyA], [keyB]) => {
        if (keyA === 'Events Team') return 1
        if (keyB === 'Events Team') return -1
        if (keyA === 'Technical Team') return -1
        if (keyB === 'Technical Team') return 1
        return keyA.localeCompare(keyB)
    })

    const toggleDepartment = (deptName: string) => {
        setExpandedDepartments(prev => ({
            ...prev,
            [deptName]: !prev[deptName]
        }))
    }

    // Reset state when teamData changes (optional but good UI practice)
    useEffect(() => {
        setExpandedDepartments({})
        setCoreTeamExpanded(false)
    }, [teamData])


    return (
        <div className={styles.teamGroup} style={{ marginTop: '50px' }}>
            <div className={styles.teamHeader}>
                <h2 className={styles.teamHeading} style={{ fontSize: '2rem' }}>Detailed Directory</h2>
                <div className={styles.teamCount}>{teamData.length} members</div>
            </div>
            <div className={styles.divider}></div>

            <div className={styles.membersList}>
                {/* Leadership (Often redundant if shown in cards above, but keeping for completeness if requested) */}
                {/* Note: User said "president and vp and team leads ke cards" are above. 
                   But this list has rows. Keeping them for full dictionary view as requested. */}

                {leadership.length > 0 && (
                    <>
                        <div className={styles.departmentHeader}>
                            <h3 className={styles.departmentTitle}>Leadership</h3>
                        </div>
                        {leadership.map((member, index) => (
                            <TextMemberRow
                                key={`lead-${index}`}
                                member={{
                                    name: member.name,
                                    role: formatRoleDisplay(member.role),
                                    emailLink: `mailto:${member.email}`,
                                    linkedinLink: member.linkedin
                                }}
                                isLead={true}
                            />
                        ))}
                    </>
                )}

                {/* Core Team Section */}
                {coreTeam.length > 0 && (
                    <ScrollReveal direction="left">
                        <div className={styles.departmentSection} style={{ marginTop: '3rem' }}>
                            <div className={styles.departmentHeader}>
                                <h3 className={styles.departmentTitle}>Core Team</h3>
                            </div>
                            {(() => {
                                const displayMembers = coreTeamExpanded ? coreTeam : coreTeam.slice(0, 4)
                                const hasMore = coreTeam.length > 4
                                return (
                                    <>
                                        {displayMembers.map((member, index) => (
                                            <TextMemberRow
                                                key={`core-${index}`}
                                                member={{
                                                    name: member.name,
                                                    role: formatRoleDisplay(member.role),
                                                    emailLink: `mailto:${member.email}`,
                                                    linkedinLink: member.linkedin
                                                }}
                                                isLead={false}
                                            />
                                        ))}
                                        {hasMore && (
                                            <button
                                                className={styles.viewMoreButton}
                                                onClick={() => setCoreTeamExpanded(!coreTeamExpanded)}
                                            >
                                                {coreTeamExpanded ? 'View Less' : `View More (${coreTeam.length - 4} more)`}
                                            </button>
                                        )}
                                    </>
                                )
                            })()}
                        </div>
                    </ScrollReveal>
                )}

                {/* Departments */}
                <div className={styles.teamsGrid}>
                    {sortedDepartmentEntries.map(([deptName, dept], index) => {
                        const effectiveIndex = coreTeam.length > 0 ? index + 1 : index
                        const direction = effectiveIndex % 2 === 0 ? 'left' : 'right'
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
                                    {(() => {
                                        const isExpanded = expandedDepartments[deptName]
                                        const initialShowCount = isLegacy ? 4 : 3
                                        const displayMembers = isExpanded ? sortedMembers : sortedMembers.slice(0, initialShowCount)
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
    )
}
