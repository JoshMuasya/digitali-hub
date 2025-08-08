'use client'

import { ArrowRight, Smartphone, TrendingUp } from 'lucide-react'
import { motion } from 'motion/react'
import React from 'react'
import { Button } from '../button'

const HeroSection = () => {
    const buttonVariants = {
        initial: { scale: 1, y: 0 },
        hover: { scale: 1.05, y: -2 },
        tap: { scale: 0.97, y: 0 },
    };

    return (
        <section className="relative bg-[image:var(--gradient-hero)] min-h-screen flex items-center overflow-hidden">
            {/* Background Pattern Overlay */}
            <div className="absolute inset-0 bg-[hsl(var(--charcoal-black)/0.2)]"></div>

            <div className="container mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center relative z-10">
                {/* Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center lg:text-left"
                >
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.6 }}
                        className="inline-flex items-center gap-2 bg-[hsl(var(--lavender-mist)/0.1)] backdrop-blur-sm rounded-full px-4 py-2 mb-6 text-[hsl(var(--lavender-mist))]"
                    >
                        <TrendingUp className="w-4 h-4 text-[hsl(var(--royal-gold))]" />
                        <span className="text-sm font-medium">Trusted by 500+ Kenyan SMEs</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4, duration: 0.8 }}
                        className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight"
                    >
                        Digitize Your{" "}
                        <motion.span
                            className="text-transparent bg-gradient-to-r from-[hsl(var(--royal-gold))] to-[hsl(var(--electric-violet))] bg-clip-text inline-block"
                            initial={{ backgroundPosition: "0% 50%" }}
                            animate={{ backgroundPosition: "200% 50%" }}
                            transition={{
                                duration: 3,
                                repeat: Infinity,
                                ease: "linear"
                            }}
                            style={{
                                backgroundSize: "200% auto" // This makes the gradient slide
                            }}
                        >
                            Hustle
                        </motion.span>{" "}
                        with Digitali Hub
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.6, duration: 0.6 }}
                        className="text-lg md:text-xl text-[hsl(var(--lavender-mist))] mb-8 max-w-2xl mx-auto lg:mx-0"
                    >
                        Transform your small business with plug-and-play tools for invoicing, bookings, inventory, CRM, WhatsApp automation, and seamless M-Pesa integration. Built for Kenyan entrepreneurs who dare to dream big.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8, duration: 0.6 }}
                        className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
                    >
                        <motion.div
                            variants={buttonVariants}
                            initial="initial"
                            whileHover="hover"
                            whileTap="tap"
                            transition={{ type: "spring", stiffness: 300 }}
                        >
                            <Button
                                variant="default"
                                size="lg"
                                className="text-lg px-8 py-4 h-auto group bg-[hsl(var(--royal-gold))] text-[hsl(var(--midnight-purple))] hover:bg-[hsl(var(--royal-gold)/0.85)]"
                            >
                                Get Early Access
                                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </Button>
                        </motion.div>

                        <motion.div
                            variants={buttonVariants}
                            initial="initial"
                            whileHover="hover"
                            whileTap="tap"
                            transition={{ type: "spring", stiffness: 300 }}
                        >
                            <Button
                                variant="ghost"
                                size="lg"
                                className="text-lg px-8 py-4 h-auto text-[hsl(var(--lavender-mist))] hover:text-[hsl(var(--royal-gold))]"
                            >
                                <Smartphone className="mr-2 w-5 h-5" />
                                See Demo
                            </Button>
                        </motion.div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1, duration: 0.6 }}
                        className="mt-8 text-sm text-[hsl(var(--lavender-mist)/0.8)]"
                    >
                        ✓ Free 30-day trial • ✓ No setup fees • ✓ Cancel anytime
                    </motion.div>
                </motion.div>

                {/* Hero Image */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="relative"
                >
                    <div className="relative rounded-2xl overflow-hidden shadow-[var(--shadow-elegant)]">
                        <img
                            src="/hero-image.jpg"
                            alt="Kenyan entrepreneur using Digitali Hub platform"
                            className="w-full h-auto object-cover"
                        />
                        {/* Floating Stats */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 1.2, duration: 0.6 }}
                            className="absolute top-4 right-4 bg-[hsl(var(--mist-grey)/0.9)] backdrop-blur-sm rounded-lg p-3 shadow-lg"
                        >
                            <div className="text-xs text-[hsl(var(--charcoal-black)/0.7)]">Monthly Revenue</div>
                            <div className="text-lg font-bold text-[hsl(var(--midnight-purple))]">+127%</div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 1.4, duration: 0.6 }}
                            className="absolute bottom-4 left-4 bg-[hsl(var(--mist-grey)/0.9)] backdrop-blur-sm rounded-lg p-3 shadow-lg"
                        >
                            <div className="text-xs text-[hsl(var(--charcoal-black)/0.7)]">M-Pesa Integration</div>
                            <div className="text-lg font-bold text-green-600">Active</div>
                        </motion.div>
                    </div>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5, duration: 0.6 }}
                className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
            >
                <motion.div
                    animate={{ y: [0, 10, 0] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center"
                >
                    <motion.div
                        animate={{ y: [0, 12, 0] }}
                        transition={{ repeat: Infinity, duration: 2 }}
                        className="w-1 h-3 bg-white/50 rounded-full mt-2"
                    />
                </motion.div>
            </motion.div>
        </section>

    )
}

export default HeroSection
