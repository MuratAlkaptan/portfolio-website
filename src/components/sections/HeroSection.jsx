import { motion } from 'framer-motion';
import { Github, Mail } from 'lucide-react';

const HeroSection = ({ id, t }) => {
    return (
        <section id={id} className="scroll-section bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800 relative overflow-hidden">
            {/* Particle Background */}
            <div className="particle-bg" />
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-secondary/20" />

            <div className="container mx-auto px-4 z-10 relative flex items-center justify-center min-h-screen">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center"
                >
                    <motion.h1
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-5xl md:text-7xl lg:text-8xl font-display font-bold mb-6"
                    >
                        <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                            {t.name}
                        </span>
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="text-2xl md:text-3xl text-slate-300 mb-4 font-semibold"
                    >
                        {t.title}
                    </motion.p>

                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6 }}
                        className="text-lg md:text-xl text-slate-400 mb-8 max-w-2xl mx-auto"
                    >
                        {t.subtitle}
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8 }}
                        className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12"
                    >
                        <button
                            onClick={() => document.getElementById('projects').scrollIntoView({ behavior: 'smooth' })}
                            className="px-8 py-3 bg-gradient-to-r from-primary to-secondary rounded-lg font-semibold hover:shadow-lg hover:shadow-primary/50 transition-all transform hover:scale-105"
                        >
                            {t.viewProjects}
                        </button>
                        <button
                            onClick={() => document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })}
                            className="px-8 py-3 border-2 border-primary rounded-lg font-semibold hover:bg-primary/10 transition-all"
                        >
                            {t.contactMe}
                        </button>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1 }}
                        className="flex justify-center space-x-6"
                    >
                        <a href="https://github.com/MuratAlkaptan" target="_blank" rel="noopener noreferrer" className="social-icon">
                            <Github className="w-6 h-6" />
                        </a>
                        <a href="mailto:muratalkaptan1@gmail.com" className="social-icon">
                            <Mail className="w-6 h-6" />
                        </a>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
};

export default HeroSection;
