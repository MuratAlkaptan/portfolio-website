import { motion } from 'framer-motion';

const ProjectsSection = ({ id, t }) => {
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

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                        {t.list.map((project, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: index * 0.2 }}
                                className="glass-card overflow-hidden hover:shadow-xl hover:shadow-primary/20 transition-all group cursor-pointer"
                            >
                                <div className={`h-48 bg-gradient-to-br ${project.gradient} flex items-center justify-center text-7xl`}>
                                    {project.emoji}
                                </div>
                                <div className="p-6">
                                    <h3 className="text-2xl font-display font-bold text-white mb-2 group-hover:text-primary transition-colors">
                                        {project.name}
                                    </h3>
                                    <p className="text-sm text-accent font-semibold mb-3">{project.subtitle}</p>
                                    <p className="text-slate-300 mb-4 leading-relaxed">{project.description}</p>
                                    <div className="flex flex-wrap gap-2">
                                        {project.tech.map((tech, i) => (
                                            <span key={i} className="tech-badge text-xs">{tech}</span>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default ProjectsSection;
