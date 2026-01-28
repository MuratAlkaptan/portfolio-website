import { motion } from 'framer-motion';

const AboutSection = ({ id, t }) => {
    return (
        <section id={id} className="scroll-section bg-slate-800/50 relative">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-4xl md:text-5xl font-display font-bold text-center mb-16 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                        {t.title}
                    </h2>

                    <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                        >
                            <p className="text-lg text-slate-300 mb-4 leading-relaxed">{t.intro}</p>
                            <p className="text-lg text-slate-300 mb-4 leading-relaxed">{t.education}</p>
                            <p className="text-lg text-slate-300 leading-relaxed">{t.passion}</p>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="space-y-4"
                        >
                            <div className="glass-card p-6">
                                <h3 className="text-xl font-display font-semibold text-primary mb-2">{t.cards.fintech.title}</h3>
                                <p className="text-slate-300">{t.cards.fintech.description}</p>
                            </div>
                            <div className="glass-card p-6">
                                <h3 className="text-xl font-display font-semibold text-secondary mb-2">{t.cards.ai.title}</h3>
                                <p className="text-slate-300">{t.cards.ai.description}</p>
                            </div>
                            <div className="glass-card p-6">
                                <h3 className="text-xl font-display font-semibold text-accent mb-2">{t.cards.robotics.title}</h3>
                                <p className="text-slate-300">{t.cards.robotics.description}</p>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default AboutSection;
