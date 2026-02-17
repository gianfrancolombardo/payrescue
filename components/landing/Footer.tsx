import { ShieldCheck } from "lucide-react";
import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex items-center gap-2">
                        <div className="bg-slate-800 p-1.5 rounded-lg">
                            <ShieldCheck className="h-5 w-5 text-slate-300" />
                        </div>
                        <span className="font-display font-bold text-lg text-slate-200 tracking-tight">
                            PayRescue
                        </span>
                    </div>

                    <div className="flex gap-8 text-sm">
                        <Link href="#" className="hover:text-white transition-colors">Privacidad</Link>
                        <Link href="#" className="hover:text-white transition-colors">Términos</Link>
                        <Link href="#" className="hover:text-white transition-colors">Twitter</Link>
                    </div>

                    <div className="text-sm">
                        © {new Date().getFullYear()} PayRescue. Todos los derechos reservados.
                    </div>
                </div>
            </div>
        </footer>
    );
}
