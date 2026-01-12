'use client'

import { useState } from 'react'
import TeamCard from './TeamCard'
import { CORE_TEAM, TECH_TEAM, DESIGN_TEAM, TeamMember } from './teamData'
import styles from './team.module.css'

type TeamType = 'core' | 'tech' | 'design'

export default function TeamSection() {
    const [selectedTeam, setSelectedTeam] = useState<TeamType>('core')

    const getTeamData = (): TeamMember[] => {
        switch (selectedTeam) {
            case 'core':
                return CORE_TEAM
            case 'tech':
                return TECH_TEAM
            case 'design':
                return DESIGN_TEAM
            default:
                return CORE_TEAM
        }
    }

    return (
        <section className={styles.teamSection}>
            <div className={styles.container}>
                <div className={styles.header}>
                    <h1 className={styles.title}>Our <span className={styles.highlight}>Team</span></h1>
                    <div className={styles.dropdownWrapper}>
                        <select
                            value={selectedTeam}
                            onChange={(e) => setSelectedTeam(e.target.value as TeamType)}
                            className={styles.dropdown}
                        >
                            <option value="core">Core Team</option>
                            <option value="tech">Tech Team</option>
                            <option value="design">Design Team</option>
                        </select>
                    </div>
                </div>

                <div className={styles.teamGrid}>
                    {getTeamData().map((member, index) => (
                        <TeamCard key={index} member={member} />
                    ))}
                </div>
            </div>
        </section>
    )
}
