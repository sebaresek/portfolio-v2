import { motion } from "motion/react";
import { Zap, Monitor, Code, Send, Mail } from "lucide-react";
import seba from "../../assets/seba.jpeg";


export default function Hero() {
	const scrollToContact = () => {
		const contactSection = document.getElementById('contact');
		if (contactSection) {
			contactSection.scrollIntoView({ behavior: 'smooth' });
		}
	};

	const scrollToProject = () => {
		const contactProject = document.getElementById('projects');
		if (contactProject) {
			contactProject.scrollIntoView({ behavior: 'smooth' });
		}
	};

	return (
		<section className="relative min-h-screen flex items-center pt-24 pb-20 px-6 overflow-hidden">
		{/* Background radial gradient */}
		<div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(124,58,237,0.1),transparent_50%)]" />
		<div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(124,58,237,0.05),transparent_50%)]" />

		<div className="max-w-7xl mx-auto w-full grid lg:grid-cols-2 gap-12 items-center relative z-10">
			{/* Left Side: Content */}
			<motion.div
			initial={{ opacity: 0, x: -50 }}
			animate={{ opacity: 1, x: 0 }}
			transition={{ duration: 0.8 }}
			>
			<motion.p 
				initial={{ opacity: 0, y: 10 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ delay: 0.2 }}
				className="text-primary font-medium mb-4"
			>
				¡Hola! Soy
			</motion.p>
			<motion.h1 
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ delay: 0.3 }}
				className="text-6xl md:text-8xl font-bold tracking-tighter text-white mb-4"
			>
				Seba Resek
			</motion.h1>
			<motion.h2 
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ delay: 0.4 }}
				className="text-2xl md:text-3xl font-bold text-zinc-300 mb-8 flex items-center gap-3"
			>
				Desarrollador <span className="text-primary">Web</span>
			</motion.h2>
			
			<motion.p 
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ delay: 0.5 }}
				className="text-lg text-zinc-400 max-w-lg mb-10 leading-relaxed"
			>
				Creo sitios y aplicaciones web modernas, rápidas y funcionales que ayudan a negocios y emprendedores a crecer en el mundo digital.
			</motion.p>

			{/* Buttons */}
			<motion.div 
				initial={{ opacity: 0, y: 20 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ delay: 0.6 }}
				className="flex flex-wrap gap-4 mb-16"
			>
				<button className="px-8 py-4 bg-primary text-white rounded-xl font-bold flex items-center gap-2 hover:bg-primary/90 transition-all transform hover:translate-y-[-2px] shadow-[0_0_20px_rgba(124,58,237,0.3)] cursor-pointer"
				onClick={scrollToProject}>
				<Send size={18} /> Ver mis proyectos
				</button>
				<button className="px-8 py-4 bg-transparent border border-white/10 text-white rounded-xl font-bold flex items-center gap-2 hover:bg-white/5 transition-all cursor-pointer"
				onClick={scrollToContact}>
				<Mail size={18} /> Contactarme
				</button>
			</motion.div>

			{/* Features */}
			<div className="grid grid-cols-1 md:grid-cols-3 gap-8">
				<FeatureItem 
				icon={<Zap size={20} className="text-primary" />} 
				title="Sitios rápidos" 
				desc="Optimizados para rendimiento"
				delay={0.7}
				/>
				<FeatureItem 
				icon={<Monitor size={20} className="text-primary" />} 
				title="Diseño responsive" 
				desc="Perfecto en todos los dispositivos"
				delay={0.8}
				/>
				<FeatureItem 
				icon={<Code size={20} className="text-primary" />} 
				title="Código limpio" 
				desc="Estructura escalable y mantenible"
				delay={0.9}
				/>
			</div>
			</motion.div>

			{/* Right Side: Image */}
			<motion.div
			initial={{ opacity: 0, scale: 0.8 }}
			animate={{ opacity: 1, scale: 1 }}
			transition={{ duration: 1 }}
			className="relative lg:block"
			>
			<div className="relative z-10 w-full aspect-square md:aspect-auto md:h-[600px] rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
				<img 
				src={seba}
				referrerPolicy="no-referrer"
				/>
				<div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-60" />
			</div>
			
			{/* Glass Card Decoration */}
			<motion.div 
				animate={{ y: [0, -10, 0] }}
				transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
				className="absolute -bottom-6 -left-6 z-20 p-6 glass rounded-2xl border border-white/10 hidden md:block"
			>
				<div className="flex items-center gap-4">
					<div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
					<div className="w-6 h-6 bg-primary rounded-full animate-pulse" />
					</div>
					<div>
					<p className="text-sm font-bold text-white">Fullstack Developer</p>
					<p className="text-xs text-zinc-500">Especialista en React</p>
					</div>
				</div>
			</motion.div>
			</motion.div>
		</div>
		</section>
	);
}

function FeatureItem({ icon, title, desc, delay }) {
	return (
		<motion.div 
		initial={{ opacity: 0, y: 10 }}
		animate={{ opacity: 1, y: 0 }}
		transition={{ delay }}
		className="flex flex-col gap-2"
		>
		<div className="flex items-center gap-2 mb-1">
			{icon}
			<h3 className="font-bold text-sm text-zinc-100">{title}</h3>
		</div>
		<p className="text-xs text-zinc-500 leading-tight">{desc}</p>
		</motion.div>
	);
}
