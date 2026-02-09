import React from 'react';
import { ExternalLink, Github, ArrowRight } from 'lucide-react';
import tsmLogo from '../assets/TSM-Logo.png';

import { motion } from 'framer-motion';

const ProjectCard = ({ title, description, link, tags, index }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
                duration: 0.4,
                delay: index * 0.1,
                ease: "easeOut"
            }}
            whileHover={{
                y: -8,
                scale: 1.02,
                transition: { duration: 0.2, ease: "easeInOut" }
            }}
            className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-200 overflow-hidden border border-gray-100 flex flex-col h-full group"
        >
            <div className="bg-[#072042] px-6 py-4 flex items-center border-b border-gray-800">
                <img src={tsmLogo} alt="TSM" className="h-8 w-auto opacity-90" />
            </div>
            <div className="p-6 flex-1 flex flex-col">
                <div className="flex flex-wrap gap-2 mb-4">
                    {tags.map((tag, index) => (
                        <span key={index} className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                            {tag}
                        </span>
                    ))}
                </div>
                <h3 className="text-xl font-poppins font-bold text-gray-900 mb-2 group-hover:text-primary transition-colors">{title}</h3>
                <p className="text-gray-600 mb-6 flex-1 text-sm leading-relaxed">
                    {description}
                </p>

                <div className="mt-auto pt-4 border-t border-gray-100">
                    <a
                        href={link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center w-full px-4 py-2 bg-secondary text-white rounded-lg hover:bg-primary transition-colors text-sm font-medium gap-2"
                    >
                        View Project <ExternalLink size={16} />
                    </a>
                </div>
            </div>
        </motion.div>
    );
};

export default ProjectCard;
