export default function Footer() {
	return (
		<footer className="py-12 px-6 border-t border-white/5 relative z-10">
		<div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
			<div className="text-zinc-500 text-sm font-medium">
			© {new Date().getFullYear()} Seba Resek. Todos los derechos reservados.
			</div>
			
			<div className="flex items-center gap-2 text-zinc-500 text-sm font-medium">
			Hecho con <span className="text-red-500 animate-pulse">❤️</span> y mucho código
			</div>
		</div>
		</footer>
	);
}
