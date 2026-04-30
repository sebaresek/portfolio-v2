import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Github, Linkedin, Instagram } from "lucide-react";
import { useState, useEffect } from "react";

const navLinks = [
	{ name: "Inicio", href: "#" },
	{ name: "Sobre mí", href: "#about" },
	{ name: "Proyectos", href: "#projects" },
	// { name: "Habilidades", href: "#skills" },
	{ name: "Contacto", href: "#contact" },
];

export default function Navbar() {
	const [isOpen, setIsOpen] = useState(false);
	const [scrolled, setScrolled] = useState(false);

	useEffect(() => {
		const handleScroll = () => {
		setScrolled(window.scrollY > 50);
		};
		window.addEventListener("scroll", handleScroll);
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	const scrollToContact = () => {
		const contactSection = document.getElementById('contact');
		if (contactSection) {
			contactSection.scrollIntoView({ behavior: 'smooth' });
		}
	};

	return (
		<nav 
		className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
			scrolled ? "bg-background/80 backdrop-blur-md border-b border-white/5 py-4" : "bg-transparent py-6"
		}`}
		>
		<div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
			{/* Logo */}
			<motion.div 
			initial={{ opacity: 0, x: -20 }}
			animate={{ opacity: 1, x: 0 }}
			className="text-xl font-bold tracking-tight text-white flex items-center gap-1"
			>
			Seba <span className="text-primary">Resek</span>
			</motion.div>

			{/* Desktop Links */}
			<div className="hidden lg:flex items-center gap-8">
			{navLinks.map((link, i) => (
				<motion.a
				key={link.name}
				href={link.href}
				initial={{ opacity: 0, y: -10 }}
				animate={{ opacity: 1, y: 0 }}
				transition={{ delay: i * 0.1 }}
				className="text-sm font-medium text-zinc-400 hover:text-white transition-colors relative group"
				>
				{link.name}
				<span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full" />
				</motion.a>
			))}
			</div>

			{/* Socials & CTA */}
			<div className="hidden lg:flex items-center gap-5">
			<div className="flex items-center gap-4 text-zinc-400 mr-2">
				<a href="https://github.com/sebaresek" className="hover:text-white transition-colors"><Github size={18} /></a>
				<a href="https://www.linkedin.com/in/sebaresek/" className="hover:text-white transition-colors"><Linkedin size={18} /></a>
				<a href="https://www.instagram.com/sebaresek/" className="hover:text-white transition-colors"><Instagram size={18} /></a>
			</div>
			<motion.button
				initial={{ opacity: 0, scale: 0.9 }}
				animate={{ opacity: 1, scale: 1 }}
				className="px-6 py-2.5 bg-primary text-white rounded-lg text-sm font-semibold hover:bg-primary/90 transition-all transform hover:scale-105 cursor-pointer"
				onClick={scrollToContact}
			>
				Contactarme
			</motion.button>
			</div>

			{/* Mobile Toggle */}
			<button 
			className="lg:hidden text-zinc-400 hover:text-white p-2"
			onClick={() => setIsOpen(!isOpen)}
			>
			{isOpen ? <X size={24} /> : <Menu size={24} />}
			</button>
		</div>

		{/* Mobile Menu */}
		<AnimatePresence>
			{isOpen && (
			<motion.div 
				initial={{ opacity: 0, height: 0 }}
				animate={{ opacity: 1, height: "auto" }}
				exit={{ opacity: 0, height: 0 }}
				className="lg:hidden bg-zinc-950/95 border-b border-white/5 overflow-hidden"
			>
				<div className="px-6 py-8 space-y-6">
				{navLinks.map((link) => (
					<a
					key={link.name}
					href={link.href}
					onClick={() => setIsOpen(false)}
					className="block text-lg font-medium text-zinc-400 hover:text-white"
					>
					{link.name}
					</a>
				))}
				<div className="flex items-center gap-6 pt-4 border-t border-white/10 text-zinc-400">
					<a href="https://github.com/sebaresek" className="hover:text-white transition-colors"><Github size={20} /></a>
					<a href="https://www.linkedin.com/in/sebaresek/" className="hover:text-white transition-colors"><Linkedin size={20} /></a>
					<a href="https://www.instagram.com/sebaresek/" className="hover:text-white transition-colors"><Instagram size={20} /></a>
				</div>
				<button className="w-full py-4 bg-primary text-white rounded-xl text-lg font-semibold cursor-pointer">
					Contactarme
				</button>
				</div>
			</motion.div>
			)}
		</AnimatePresence>
		</nav>
	);
}
