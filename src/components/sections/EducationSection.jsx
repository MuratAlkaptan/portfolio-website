import { motion } from 'framer-motion';

const EducationSection = ({ id, t }) => {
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

                    <div className="max-w-4xl mx-auto space-y-8">
                        {/* University */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6 }}
                            className="glass-card p-8"
                        >
                            <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                                <div>
                                    <h3 className="text-2xl font-display font-bold text-white mb-2">{t.university.degree}</h3>
                                    <p className="text-xl text-accent font-semibold">{t.university.school}</p>
                                </div>
                                <span className="mt-2 md:mt-0 px-4 py-1 bg-primary/20 rounded-full text-sm">{t.university.period}</span>
                            </div>
                            <div className="flex flex-wrap gap-4 mb-4">
                                <div className="flex items-center space-x-2">
                                    <span className="text-2xl">🎓</span>
                                    <span className="text-slate-300">GPA: <span className="text-accent font-bold">{t.university.gpa}</span></span>
                                </div>
                                <div className="flex items-center space-x-2">
                                    <span className="text-2xl">🏆</span>
                                    <span className="text-slate-300">{t.university.scholarship}</span>
                                </div>
                            </div>
                            <p className="text-slate-300">{t.university.description}</p>
                        </motion.div>

                        {/* Certifications */}
                        <div className="grid md:grid-cols-2 gap-6">
                            {t.certifications.map((cert, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.6, delay: index * 0.2 }}
                                    className="glass-card p-6"
                                >
                                    <div className="text-3xl mb-3">{cert.icon}</div>
                                    <h3 className="text-xl font-display font-bold text-white mb-2">{cert.title}</h3>
                                    <p className="text-slate-400 text-sm mb-2">{cert.year}</p>
                                    <p className="text-slate-300">{cert.description}</p>
                                </motion.div>
                            ))}
                        </div>

                        {/* International Experience */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.4 }}
                            className="glass-card p-6"
                        >
                            <h3 className="text-xl font-display font-bold text-white mb-3">{t.international.title}</h3>
                            <p className="text-slate-300">{t.international.description}</p>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default EducationSection;
