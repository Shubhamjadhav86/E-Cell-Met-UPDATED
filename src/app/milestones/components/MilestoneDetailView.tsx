'use client'

import React from 'react'
import Inception2016 from '../content/Inception2016'
import FirstMegaEvent2017 from '../content/FirstMegaEvent2017'
import IncubationCenter2018 from '../content/IncubationCenter2018'
import NationalRecognition2019 from '../content/NationalRecognition2019'
import VirtualTransition2020 from '../content/VirtualTransition2020'
import SeedFunding2021 from '../content/SeedFunding2021'
import CorporatePartnerships2022 from '../content/CorporatePartnerships2022'
import GlobalSummit2023 from '../content/GlobalSummit2023'
import SustainabilityDrive2024 from '../content/SustainabilityDrive2024'
import UnicornPipeline2025 from '../content/UnicornPipeline2025'
import StateHonors2026 from '../content/StateHonors2026'

type MilestoneData = {
    id: string;
    year: string;
    title: string;
    description: string;
    images: string[];
}

const COMPONENT_MAP: Record<string, React.ComponentType<{ milestone: MilestoneData }>> = {
    'inception-2016': Inception2016,
    'first-mega-event-2017': FirstMegaEvent2017,
    'incubation-center-2018': IncubationCenter2018,
    'national-recognition-2019': NationalRecognition2019,
    'virtual-transition-2020': VirtualTransition2020,
    'seed-funding-2021': SeedFunding2021,
    'corporate-partnerships-2022': CorporatePartnerships2022,
    'global-summit-2023': GlobalSummit2023,
    'sustainability-drive-2024': SustainabilityDrive2024,
    'unicorn-pipeline-2025': UnicornPipeline2025,
    'state-honors-2026': StateHonors2026
}

export default function MilestoneDetailView({ milestone }: { milestone: MilestoneData }) {
    const SpecificComponent = COMPONENT_MAP[milestone.id]

    if (!SpecificComponent) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-black text-white">
                <p>Content not found for {milestone.id}</p>
            </div>
        )
    }

    return <SpecificComponent milestone={milestone} />
}
