import { motion } from 'framer-motion';

const ExperienceSection = ({ id, t }) => {
    return (
        <section id={id} className="scroll-section relative">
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

                    <div className="relative max-w-4xl mx-auto">
                        {/* Timeline Line */}
                        <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-accent hidden md:block" />

                        <div className="space-y-12">
                            {t.jobs.map((job, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.6, delay: index * 0.2 }}
                                    className="relative md:ml-20"
                                >
                                    <div className="glass-card p-8 hover:shadow-xl hover:shadow-primary/20 transition-all">
                                        <div className={`absolute left-8 w-4 h-4 bg-${index === 0 ? 'primary' : 'secondary'} rounded-full hidden md:block -ml-[5.125rem] mt-2`} />

                                        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                                            <div>
                                                <h3 className="text-2xl font-display font-bold text-white mb-1">{job.role}</h3>
                                                <p className="text-xl text-accent font-semibold">{job.company}</p>
                                            </div>
                                            <span className="mt-2 md:mt-0 px-4 py-1 bg-primary/20 rounded-full text-sm">{job.period}</span>
                                        </div>

                                        <p className="text-slate-300 mb-4 leading-relaxed">{job.description}</p>

                                        <div className="flex flex-wrap gap-2">
                                            {job.tech.map((tech, i) => (
                                                <span key={i} className="tech-badge">{tech}</span>
                                            ))}
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default ExperienceSection;
