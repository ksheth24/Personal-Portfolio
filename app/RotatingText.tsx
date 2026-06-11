"use client";

import { useState, useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

type RotatingTextProps = {
    text: string[];
    interval?: number;
};

export default function RotatingText({ text, interval = 2000 }: RotatingTextProps) {
    const [currentText, setCurrentText] = useState(0);
    const shouldReduceMotion = useReducedMotion();
    
    useEffect(() => {
        const id = setInterval(() =>  {
            setCurrentText((prev) => (prev + 1) % text.length);
        }, interval);
        return () => clearInterval(id);
    }, [text, interval]);

    return (
        <span className="relative inline-grid justify-items-center align-baseline">
            <AnimatePresence mode="wait" initial={false}>
                <motion.span
                    key={text[currentText]}
                    className="col-start-1 row-start-1"
                    initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12, filter: "blur(6px)" }}
                    animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0, filter: "blur(0px)" }}
                    exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -12, filter: "blur(6px)" }}
                    transition={{ duration: 0.38, ease: "easeOut" }}
                >
                    {text[currentText]}
                </motion.span>
            </AnimatePresence>
        </span>
    );
}
