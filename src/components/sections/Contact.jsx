import { useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { Mail, Phone, MapPin, Send, Loader2, CheckCircle, XCircle } from "lucide-react";

export default function Contact() {
    const form = useRef();
    const [status, setStatus] = useState("idle"); // 'idle' | 'sending' | 'success' | 'error'

    const sendEmail = (e) => {
        e.preventDefault();
        setStatus("sending");

        // Usando tus IDs de EmailJS
        emailjs.sendForm(
		import.meta.env.VITE_EMAILJS_SERVICE_ID, 
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID, 
        form.current, 
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
        )
        .then(() => {
            setStatus("success");
            form.current.reset();
            setTimeout(() => setStatus("idle"), 5000);
        })
        .catch((error) => {
            console.error("EmailJS Error:", error);
            setStatus("error");
            setTimeout(() => setStatus("idle"), 5000);
        });
    };

    return (
        <section id="contact" className="py-24 px-6 relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary/10 blur-[120px] rounded-full -translate-y-1/2 -translate-x-1/2" />
            
            <div className="max-w-7xl mx-auto relative z-10">
                <div className="grid lg:grid-cols-2 gap-20">
                    
                    {/* Left Side: Info */}
                    <div>
                        <div className="w-12 h-1 bg-primary mb-6" />
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Ponte en contacto</h2>
                        <p className="text-zinc-500 text-lg mb-12 max-w-md">
                            ¿Tienes un proyecto en mente o quieres trabajar juntos? Escríbeme y hablemos.
                        </p>

                        <div className="space-y-8">
                            <ContactInfoItem 
                                icon={<Mail size={20} />} 
                                title="Email"
                                value="sebaresek.dev@gmail.com"
                                href="mailto:sebaresek.dev@gmail.com"
                            />
                            <ContactInfoItem 
                                icon={<Phone size={20} />} 
                                title="Teléfono"
                                value="+54 376-5084215"
                                href="tel:+5493765084215"
                            />
                            <ContactInfoItem 
                                icon={<MapPin size={20} />} 
                                title="Ubicación"
                                value="Misiones, Argentina"
                                href="https://goo.gl/maps/posadas-misiones"
                            />
                        </div>
                    </div>

                    {/* Right Side: Form (Glassmorphism) */}
                    <motion.div 
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="p-8 md:p-10 glass rounded-[2.5rem] border border-white/5"
                    >
                        <form ref={form} onSubmit={sendEmail} className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest px-1">Nombre</label>
                                    <input 
                                        name="name" 
                                        type="text" 
                                        required
                                        placeholder="Tu nombre"
                                        className="w-full p-4 bg-white/5 border border-white/5 rounded-2xl text-white placeholder:text-zinc-600 focus:outline-none focus:border-primary/50 transition-colors"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest px-1">Email</label>
                                    <input 
                                        name="email" 
                                        type="email" 
                                        required
                                        placeholder="tu@email.com"
                                        className="w-full p-4 bg-white/5 border border-white/5 rounded-2xl text-white placeholder:text-zinc-600 focus:outline-none focus:border-primary/50 transition-colors"
                                    />
                                </div>
                            </div>
                            
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest px-1">Asunto</label>
                                <input 
                                    name="title"
                                    type="text" 
                                    required
                                    placeholder="¿En qué puedo ayudarte?"
                                    className="w-full p-4 bg-white/5 border border-white/5 rounded-2xl text-white placeholder:text-zinc-600 focus:outline-none focus:border-primary/50 transition-colors"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-zinc-500 uppercase tracking-widest px-1">Mensaje</label>
                                <textarea 
                                    name="message" 
                                    rows="5"
                                    required
                                    placeholder="Hola Seba, me gustaría hablar sobre..."
                                    className="w-full p-4 bg-white/5 border border-white/5 rounded-2xl text-white placeholder:text-zinc-600 focus:outline-none focus:border-primary/50 transition-colors resize-none"
                                />
                            </div>

                            <button 
                                type="submit"
                                disabled={status === "sending"}
                                className={`w-full md:w-auto px-10 py-5 rounded-2xl font-bold flex items-center justify-center gap-3 transition-all transform active:scale-[0.98] shadow-[0_0_20px_rgba(124,58,237,0.2)] 
                                ${status === "sending" ? "bg-primary/50 cursor-not-allowed" : "bg-primary hover:bg-primary/90 hover:scale-[1.02]"}`}
                            >
                                {status === "sending" ? (
                                    <> <Loader2 size={18} className="animate-spin" /> Enviando... </>
                                ) : status === "success" ? (
                                    <> <CheckCircle size={18} /> ¡Enviado!</>
                                ) : status === "error" ? (
                                    <> <XCircle size={18} /> Error al enviar </>
                                ) : (
                                    <> <Send size={18} /> Enviar mensaje </>
                                )}
                            </button>
                        </form>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}

function ContactInfoItem({ icon, title, value, href }) {
    return (
        <a 
            href={href} 
            target={href?.startsWith('http') ? "_blank" : undefined}
            rel="noopener noreferrer"
            className="flex items-center gap-6 group"
        >
            <div className="w-12 h-12 bg-white/5 border border-white/5 rounded-xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all">
                {icon}
            </div>
            <div>
                <p className="text-xs font-bold text-zinc-600 uppercase tracking-widest mb-1">{title}</p>
                <p className="text-white font-medium group-hover:text-primary transition-colors">{value}</p>
            </div>
        </a>
    );
}