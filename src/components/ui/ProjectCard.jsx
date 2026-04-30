import { motion } from "motion/react";
import { ExternalLink, Github, ArrowUpRight } from "lucide-react";

export default function ProjectCard({ title, description, image, tags, demoUrl, repoUrl }) {
	return (
		<motion.div
		initial={{ opacity: 0, y: 30 }}
		whileInView={{ opacity: 1, y: 0 }}
		viewport={{ once: true }}
		className="group flex flex-col glass rounded-[2.5rem] overflow-hidden border border-white/5 hover:border-primary/20 transition-all duration-500"
		>
		{/* Image Container */}
		<div className="relative h-64 overflow-hidden p-4">
			<div className="w-full h-full rounded-[1.5rem] overflow-hidden relative">
			<img 
				src={image} 
				alt={title}
				className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
				referrerPolicy="no-referrer"
			/>
			<div className="absolute inset-0 bg-zinc-950/20 group-hover:bg-transparent transition-colors duration-500" />
			</div>
		</div>

		{/* Content */}
		<div className="px-8 pb-8 flex-1 flex flex-col">
			<div className="flex gap-2 mb-6 flex-wrap">
			{tags.map(tag => (
				<span key={tag} className="px-3 py-1 bg-white/5 border border-white/5 text-[10px] font-bold text-zinc-400 uppercase tracking-widest rounded-full">
				{tag}
				</span>
			))}
			</div>
			
			<h3 className="text-2xl font-bold text-white mb-3 flex items-center justify-between group-hover:text-primary transition-colors">
			{title}
			</h3>
			
			<p className="text-zinc-500 text-sm leading-relaxed mb-8 flex-1">
			{description}
			</p>

			<div className="flex items-center gap-6 pt-6 border-t border-white/5">
			<a 
				href={demoUrl}
				target="_blank"
				rel="noopener noreferrer" 
				className="flex items-center gap-2 text-xs font-bold text-zinc-300 hover:text-white transition-colors uppercase tracking-widest"
			>
				<ExternalLink size={14} className="text-primary" /> Ver demo
			</a>
			<a 
				href={repoUrl}
				target="_blank"
				rel="noopener noreferrer"
				className="flex items-center gap-2 text-xs font-bold text-zinc-300 hover:text-white transition-colors uppercase tracking-widest"
			>
				<Github size={14} className="text-primary" /> Ver código
			</a>
			</div>
		</div>
		</motion.div>
	);
}
