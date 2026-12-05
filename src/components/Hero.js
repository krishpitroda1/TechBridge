"use client";
import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Sphere } from "@react-three/drei";
import { motion } from "framer-motion";

function AnimatedSphere() {
    const meshRef = useRef();

    useFrame((state) => {
        const t = state.clock.getElapsedTime();
        if (meshRef.current) {
            meshRef.current.position.y = Math.sin(t / 1.5) / 4;
            meshRef.current.rotation.x = t / 4;
            meshRef.current.rotation.y = t / 2;
        }
    });

    return (
        <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
            <mesh ref={meshRef} scale={2}>
                <torusKnotGeometry args={[1, 0.3, 128, 16]} />
                <meshStandardMaterial
                    color="#FF4D4D"
                    roughness={0.1}
                    metalness={0.8}
                    emissive="#721C24"
                    emissiveIntensity={0.2}
                />
            </mesh>
        </Float>
    );
}

export default function Hero() {
    return (
        <section className="relative w-full min-h-[100dvh] md:min-h-screen flex items-center justify-center overflow-hidden bg-brand-light py-24 md:py-32">
            {/* 3D Background */}
            <div className="absolute inset-0 z-0 opacity-20 md:opacity-40">
                <Canvas>
                    <ambientLight intensity={0.5} />
                    <directionalLight position={[10, 10, 5]} intensity={1} />
                    <Environment preset="city" />
                    <AnimatedSphere />
                </Canvas>
            </div>

            <div className="container mx-auto px-4 sm:px-6 relative z-10 flex flex-col items-center text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="inline-block py-1 px-4 rounded-full bg-red-100 text-brand-red font-semibold text-xs sm:text-sm tracking-wider uppercase mb-5">
                        TechBridge Advisory Partners Pvt. Ltd.
                    </span>
                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-brand-dark leading-tight max-w-5xl mx-auto mb-6 text-balance">
                        Building High-Impact Products & Scaling <span className="text-brand-red">Digital Ventures</span>
                    </h1>
                    <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mb-10 text-balance leading-relaxed">
                        A Technology Venture Studio & Digital Solutions Company — incubating innovative SaaS, AI, CPaaS, and digital ventures while partnering with ambitious businesses to engineer sustainable growth, backed by 30+ years of tech leadership.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <a href="/ventures/" className="px-8 py-4 bg-brand-red text-white font-medium rounded-full hover:bg-red-600 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                            Explore Ventures We Support
                        </a>
                        <a href="#about" className="px-8 py-4 bg-white text-brand-dark font-medium rounded-full border border-gray-200 hover:border-brand-red hover:text-brand-red transition-all shadow-sm">
                            About Studio & Leadership
                        </a>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
