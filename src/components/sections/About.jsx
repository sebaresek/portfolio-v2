import { motion } from "motion/react";
import { User } from "lucide-react";
import styles from "./About.module.css";

// Import icons
import htmlIcon from "../../assets/icons/html5.svg";
import cssIcon from "../../assets/icons/css3.svg";
import jsIcon from "../../assets/icons/javascript.svg";
import reactIcon from "../../assets/icons/react.svg";
import nodejsIcon from "../../assets/icons/nodejs.svg";
import expressIcon from "../../assets/icons/express.webp";
import sqlIcon from "../../assets/icons/postgresql.webp";
import gitIcon from "../../assets/icons/git.png";
// import tailwindIcon from "../../assets/icons/tailwindcss.svg";
// import figmaIcon from "../../assets/icons/figma.svg";

const technologies = [
    { name: "Node.js", icon: nodejsIcon },
    { name: "PostgreSQL", icon: sqlIcon },
    { name: "CSS", icon: cssIcon },
    { name: "React", icon: reactIcon },

    { name: "Git", icon: gitIcon },
    { name: "HTML", icon: htmlIcon },
    { name: "JavaScript", icon: jsIcon },
    { name: "Express", icon: expressIcon },

    // { name: "Tailwind CSS", icon: tailwindIcon },
    // { name: "Figma", icon: figmaIcon },
];

export default function About() {
    return (
        <section id="about" className="py-24 px-6 relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
            <div className="flex flex-col xl:flex-row gap-16">
            {/* Left Side: Text */}
            <div className="flex-1">
                <div className="w-12 h-1 bg-primary mb-6" />
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">Sobre mí</h2>
                <div className="space-y-6 text-lg text-zinc-400 leading-relaxed max-w-xl">
                <p>
                    Soy desarrollador web con pasión por crear soluciones digitales simples, modernas y efectivas. Me especializo en el desarrollo con React y en la creación de experiencias de usuario intuitivas.
                </p>
                <p>
                    Comprometido y apasionado, con una gran capacidad y deseo de aprender nuevas habilidades y enfrentar desafíos de manera efectiva. Me dedico de manera constante a encontrar soluciones a cualquier problema que se presente. Esta dedicación y perseverancia me ayudan a llevar adelante y culminar mis proyectos con éxito.
                </p>
                </div>
                
                {/* <motion.button 
                whileHover={{ x: 5 }}
                className="mt-10 flex items-center gap-2 text-white font-bold p-4 glass rounded-xl border border-white/5 hover:bg-white/5 transition-all"
                >
                <User size={18} className="text-primary" /> Más sobre mí
                </motion.button> */}
            </div>

            {/* Right Side: Technologies */}
            <div className="flex-1">
                <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-500 mb-10">Tecnologías que uso</h3>
                <div className={styles.techGrid}>
                    {technologies.map((tech, i) => (
                    <motion.div
                        key={tech.name}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.05 }}
                        className={styles.techCard}
                    >
                        <div className={styles.iconWrapper}>
                            <img src={tech.icon} alt={tech.name} className={styles.icon} />
                        </div>
                        <span className={styles.techName}>{tech.name}</span>
                    </motion.div>
                    ))}
                </div>
            </div>
            </div>
        </div>
        </section>
    );
}

