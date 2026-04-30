import Navbar from "./components/layout/Navbar";
import Hero from "./components/sections/Hero";
import About from "./components/sections/About";
import Projects from "./components/sections/Projects";
import Contact from "./components/sections/Contact";
import Footer from "./components/layout/Footer";
import { ArrowUp } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

export default function App() {
	const [showScrollTop, setShowScrollTop] = useState(false);

	useEffect(() => {
		const handleScroll = () => {
		setShowScrollTop(window.scrollY > 400);
		};
		window.addEventListener("scroll", handleScroll);
		return () => window.removeEventListener("scroll", handleScroll);
	}, []);

	const scrollToTop = () => {
		window.scrollTo({ top: 0, behavior: "smooth" });
	};

	return (
		<div className="min-h-screen bg-background selection:bg-primary/30 selection:text-white">
		{/* Glow effects */}
		<div className="fixed top-[-10%] right-[-10%] w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full pointer-events-none -z-1" />
		<div className="fixed bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-primary/5 blur-[120px] rounded-full pointer-events-none -z-1" />

		<Navbar />
		
		<main>
			<Hero />
			<About />
			<Projects />
			<Contact />
		</main>

		<Footer />

		{/* Scroll to Top Button */}
		<AnimatePresence>
			{showScrollTop && (
			<motion.button
				initial={{ opacity: 0, scale: 0.5, y: 20 }}
				animate={{ opacity: 1, scale: 1, y: 0 }}
				exit={{ opacity: 0, scale: 0.5, y: 20 }}
				onClick={scrollToTop}
				className="fixed bottom-10 right-10 z-[100] w-14 h-14 bg-primary text-white rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(124,58,237,0.4)] hover:bg-primary/90 transition-all hover:scale-110 active:scale-95 group"
			>
				<ArrowUp size={24} className="group-hover:translate-y-[-2px] transition-transform" />
			</motion.button>
			)}
		</AnimatePresence>
		</div>
	);
}
