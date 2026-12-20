"use client"

import BubbleBackground from "../BubbleBackground";
import HPSProjectCard from "./HospitalManagementSystem/HPSProjectCard";
import TPAgentProjectCard from "./AI Travel Agent/TPAgentProjectCard";
import MovieStoreProjectCard from "./Movie Store/MovieStoreProjectCard";
import CampusCraveProjectCard from "./CampusCrave/CampusCraveProjectCard";
import RoboNavProjectCard from "./RoboNav/RoboNavProjectCard";
import PersonalPortfolioProjectCard from "./PersonalPortolio/PersonalPortfolioProjectCard";
import OHProjectCard from "./Office Hours Queue/OHProjectCard";
import SnakeProjectCard from "./Embedded Snake Game/SnakeProjectCard";
import MastermindProjectCard from "./MastermindGame/MastermindProjectCard";
import ECE4180FinalProjectCard from "./ECE4180Final/ECE4180FinalProjectCard";

function ProjectsCard() {
    return (
        <section className="relative min-h-screen overflow-hidden pt-24 pb-24">
            <BubbleBackground fixed />

            {/* Header */}
            <div className="text-center py-17">
                <h1 className="text-center text-7xl text-slate-900 font-sans mb-4 font-montserrat font-bold">
                    My Projects
                </h1>
                <p className="text-xl text-slate-700 font-poppins text-center">
                    Building my skills and passions
                </p>
            </div>

            {/* Project grid */}
            <div className="grid lg:grid-cols-3 gap-6 pt-1 px-5">
                <ECE4180FinalProjectCard />
                <MastermindProjectCard />
                <SnakeProjectCard />
                <TPAgentProjectCard />
                <CampusCraveProjectCard />
                <HPSProjectCard />
                <OHProjectCard />
                <MovieStoreProjectCard />
                <RoboNavProjectCard />
                <PersonalPortfolioProjectCard />
            </div>
        </section>
    );
}

export default ProjectsCard;
