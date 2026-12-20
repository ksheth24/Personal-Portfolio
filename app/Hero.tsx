'use client';

import BubbleBackground from "./BubbleBackground";
import RotatingText from "./RotatingText";

function Hero() {
    return (
        <section className = "relative min-h-screen overflow-hidden">
            <BubbleBackground />
            <div className="relative z-10 flex flex-col min-h-screen pt-24">
                <div className="flex-1 flex flex-col items-center justify-center gap-12"> 
                    <h1 className="text-8xl text-slate-900 font-montserrat font-bold mb-4">
                        Keshav Sheth&apos;s Portfolio
                    </h1>
                    <h2 className="text-center text-5xl font-semibold font-poppins text-sky-800 mb-4">
                        <RotatingText
                            text={[
                                "Computer Engineer",
                                "Previously at Goldman Sachs",
                                "Multi-Robot Coordination Researcher",
                                "Apps Team Lead at Smart Stadium",
                                "Previously at Verizon",
                            ]}
                        />
                    </h2>
                </div>
            </div>
        </section>
    );
}

export default Hero;
