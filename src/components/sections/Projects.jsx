import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import ProjectCard from "../ui/ProjectCard";
import projImg1 from "../../assets/portfolio.png";
import projImg2 from "../../assets/crediplus.png";
import projImg3 from "../../assets/nutripoint.png";

const projects = [
	{
		title: "Portfolio Personal",
		description: "Mi portafolio personal donde muestro mis proyectos y habilidades como desarrollador.",
		image: projImg1,
		tags: ["React", "Bootstrap"],
		demoUrl: "https://portafolio-kappa-indol.vercel.app/",
		repoUrl: "https://github.com/sebaresek/portafolio"
	},
	{
		title: "CrediPlus",
		description: "Plataforma web para la solicitud de préstamos y adelantos online de forma rápida y segura.",
		image: projImg2,
		tags: ["React", "CSS"],
		demoUrl: "https://crediplus.store/home",
		repoUrl: "https://github.com/sebaresek/credipluss"
	},
	{
		title: "NutriPoint",
		description: "E-commerce de suplementos deportivos con carrito de compras y pasarela de pagos.",
		image: projImg3,
		tags: ["React", "Node.js", "Sequelize", "SQL", ],
		demoUrl: "https://nutripoint.site/",
		repoUrl: "https://github.com/sebaresek/nutripoint"
	}
];

export default function Projects() {
	return (
		<section id="projects" className="py-24 px-6">
		<div className="max-w-7xl mx-auto">
			<div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
			<div>
				<div className="w-12 h-1 bg-primary mb-6" />
				<h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Proyectos</h2>
				<p className="text-zinc-500 text-lg">Algunos de los proyectos en los que he trabajado</p>
			</div>
			
			<motion.button 
				whileHover={{ scale: 1.05 }}
				className="flex items-center gap-2 text-zinc-300 font-bold p-4 glass rounded-2xl border border-white/5 hover:text-white transition-all group"
			>
				Ver todos los proyectos <ArrowRight size={18} className="text-primary transition-transform group-hover:translate-x-1" />
			</motion.button>
			</div>

			<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
			{projects.map((project, i) => (
				<ProjectCard key={project.title} {...project} />
			))}
			</div>
		</div>
		</section>
	);
}
