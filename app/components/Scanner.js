'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function Scanner() {
    const containerRef = useRef(null);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    const strokeDashoffset = useTransform(scrollYProgress, [0, 0.5], [1000, 0]);
    const videoOpacity = useTransform(scrollYProgress, [0.3, 1], [0, 1]);
    const yellowTranslateX = useTransform(scrollYProgress, [0.5, 0.65], ["0%", "-100%"]);
    const yellowTranslateY = useTransform(scrollYProgress, [0.5, 0.65], ["0%", "100%"]);
    const blackWidth = useTransform(scrollYProgress, [0.5, 0.65], ["50%", "100%"]);
    const hexagonScale = useTransform(scrollYProgress, [0.5, 0.7], [1, 2.5]);
    const strokeOpacity = useTransform(scrollYProgress, [0.5, 0.55], [1, 0]);
    const hexagonOpacity = useTransform(scrollYProgress, [0.7, 0.85], [1, 0]);
    const headerOpacity = useTransform(scrollYProgress, [0.65, 0.7], [1, 0]);
    const videoClipPath = useTransform(
        scrollYProgress,
        [0.65, 0.7],
        ["polygon(50% 10%, 86% 30%, 86% 70%, 50% 90%, 14% 70%, 14% 30%)", "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%, 0% 100%, 0% 0%)"]
    );
    const wedgeRotation = useTransform(scrollYProgress, [0, 0.5], [0, 360]);
    const textOpacity = useTransform(scrollYProgress, [0.305, 0.35], [0, 1]);

    return (
        <div ref={containerRef} className="relative h-[400vh] bg-black">

            <div className="sticky top-0 h-screen w-full flex flex-col md:flex-row overflow-hidden font-sans bg-black">

                <motion.div
                    className="absolute top-8 left-1/2 -translate-x-1/2 text-yellow-500 font-bold tracking-widest text-lg z-30 whitespace-nowrap px-4 md:top-24 md:text-2xl"
                    style={{ opacity: headerOpacity }}
                >
                    <span className="text-black">WAY OF</span> WORKING
                </motion.div>

                <motion.div
                    className="w-full h-1/2 bg-[#FFD500] flex flex-col justify-center px-6 py-8 relative md:h-full md:w-1/2 md:px-24 md:py-10"
                    style={{ y: yellowTranslateY, x: yellowTranslateX }}
                >
                    <h1 className="text-5xl font-bold mb-6 text-black tracking-tighter leading-[0.9] md:text-8xl md:mb-8">
                        OUR <br /> APPROACH
                    </h1>

                    <p className="text-black/80 text-sm leading-relaxed mb-8 max-w-md font-medium md:text-base md:mb-10">
                        Only when we understand how a society works can we achieve an inclusive experience.
                        Places that make a difference. This requires a knack for research.
                        That&apos;s why we created the INPACT model. We take each step in the model together.
                        With our client, but also always with the end user. This is how we make INPACT.
                    </p>

                    <button className="w-fit rounded-full border-2 border-black text-black px-5 py-2.5 font-bold hover:bg-black hover:text-[#FFD500] transition-colors uppercase text-xs tracking-wider flex items-center gap-2 cursor-pointer md:px-6 md:py-3">
                        Our Approach
                        <span className="text-base leading-none">→</span>
                    </button>

                    <div className="absolute bottom-6 left-6 text-black/50 text-xs uppercase tracking-widest md:bottom-10 md:left-24">
                        Scroll to Explore ↓
                    </div>
                </motion.div>

                <motion.div
                    className="w-full h-1/2 bg-black flex items-center justify-center relative overflow-hidden md:h-full"
                    style={{ width: blackWidth }}
                >

                    <motion.div
                        className="relative w-full h-full max-w-[280px] max-h-[280px] flex items-center justify-center md:max-w-[500px] md:max-h-[500px]"
                        style={{ scale: hexagonScale }}
                    >

                        <motion.video
                            autoPlay
                            loop
                            muted
                            playsInline
                            className="absolute inset-0 w-full h-full object-cover z-10"
                            style={{
                                opacity: videoOpacity,
                                clipPath: videoClipPath
                            }}
                        >
                            <source src="https://www.includi.com/wp-content/uploads/2024/05/INCL-HOME-MOVI-20240517-Website-New-xs.mp4" type="video/mp4" />
                        </motion.video>

                        <motion.svg
                            width="100%"
                            height="100%"
                            viewBox="0 0 300 300"
                            className="absolute"
                            style={{ opacity: hexagonOpacity }}
                        >
                            <motion.polygon
                                points="150,30 258.25,90 258.25,210 150,270 41.75,210 41.75,90"
                                fill="none"
                                stroke="#B8860B"
                                strokeWidth="3"
                                style={{ opacity: strokeOpacity }}
                            />
                            <motion.polygon
                                points="150,30 258.25,90 258.25,210 150,270 41.75,210 41.75,90"
                                fill="none"
                                stroke="#FFD500"
                                strokeWidth="3"
                                strokeDasharray="1000"
                                style={{ strokeDashoffset, opacity: strokeOpacity }}
                            />
                            <motion.circle
                                cx="150"
                                cy="150"
                                r="10"
                                fill="none"
                                stroke="#FFD100"
                                strokeWidth="1"
                                style={{ opacity: strokeOpacity }}
                            />
                            <motion.circle
                                cx="150"
                                cy="150"
                                r="2"
                                fill="#FFD400"
                                stroke="#FFD400"
                                strokeWidth="1"
                                style={{ opacity: strokeOpacity }}
                            />
                            <motion.path
                                d="M 150 150 L 258.25 90 L 258.25 210 Z"
                                fill="#4c3e00"
                                style={{
                                    transformOrigin: "150px 150px",
                                    opacity: strokeOpacity,
                                    rotate: wedgeRotation
                                }}
                            />
                        </motion.svg>

                        <motion.div
                            className="absolute inset-0 flex items-center justify-center z-30 pointer-events-none"
                            style={{ opacity: textOpacity }}
                        >
                            <div className="text-white text-center font-bold uppercase tracking-wider px-4">
                                <div className="text-xl md:text-3xl">this is</div>
                                <div className="text-xl md:text-3xl">how we make</div>
                                <div className="text-xl md:text-3xl">inpact</div>
                            </div>
                        </motion.div>

                    </motion.div>

                </motion.div>

            </div>
        </div>
    );
}