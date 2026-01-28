import { motion } from 'framer-motion';
import { Mail, Phone, Github, MapPin } from 'lucide-react';

const ContactSection = ({ id, t }) => {
    return (
        <section id={id} className="scroll-section relative">
            <div className="container mx-auto px-4">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-4xl md:text-5xl font-display font-bold text-center mb-8 bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                        {t.title}
                    </h2>

                    <div className="max-w-4xl mx-auto">
                        <div className="glass-card p-8 text-center">
                            <p className="text-xl text-slate-300 mb-8">{t.subtitle}</p>

                            <div className="grid md:grid-cols-3 gap-6 mb-8">
                                <a
                                    href={`mailto:${t.email}`}
                                    className="glass-card p-6 hover:shadow-xl hover:shadow-primary/20 transition-all group"
                                >
                                    <Mail className="w-10 h-10 mx-auto mb-3 text-primary group-hover:scale-110 transition-transform" />
                                    <h3 className="font-semibold text-white mb-1">Email</h3>
                                    <p className="text-sm text-slate-400">{t.email}</p>
                                </a>

                                <a
                                    href={`tel:${t.phone.replace(/\s/g, '')}`}
                                    className="glass-card p-6 hover:shadow-xl hover:shadow-secondary/20 transition-all group"
                                >
                                    <Phone className="w-10 h-10 mx-auto mb-3 text-secondary group-hover:scale-110 transition-transform" />
                                    <h3 className="font-semibold text-white mb-1">Phone</h3>
                                    <p className="text-sm text-slate-400">{t.phone}</p>
                                </a>

                                <a
                                    href={`https://github.com/${t.github}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="glass-card p-6 hover:shadow-xl hover:shadow-accent/20 transition-all group"
                                >
                                    <Github className="w-10 h-10 mx-auto mb-3 text-accent group-hover:scale-110 transition-transform" />
                                    <h3 className="font-semibold text-white mb-1">GitHub</h3>
                                    <p className="text-sm text-slate-400">@{t.github}</p>
                                </a>
                            </div>

                            <div className="flex items-center justify-center space-x-2 text-slate-400">
                                <MapPin className="w-5 h-5" />
                                <span>{t.location}</span>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};

export default ContactSection;
