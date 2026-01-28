import { motion } from 'framer-motion';

const SkillsSection = ({ id, t }) => {
    const colorMap = {
        primary: 'text-primary',
        secondary: 'text-secondary',
        accent: 'text-accent'
    };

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

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                        {t.categories.map((category, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.6, delay: index * 0.1 }}
                                className="glass-card p-6 hover:shadow-xl hover:shadow-primary/20 transition-all"
                            >
                                <div className="text-4xl mb-4">{category.icon}</div>
                                <h3 className={`text-xl font-display font-bold ${colorMap[category.color]} mb-4`}>
                                    {category.title}
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    {category.skills.map((skill, i) => (
                                        <span key={i} className="tech-badge">{skill}</span>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default SkillsSection;
