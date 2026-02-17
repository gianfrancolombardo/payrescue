"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Loader2, ArrowRight, CheckCircle2 } from "lucide-react";

export default function Waitlist() {
    const [email, setEmail] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);
        setError("");

        try {
            // Web3Forms submission
            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json",
                },
                body: JSON.stringify({
                    access_key: "cead3fe4-cbf0-4820-9ff5-8aec2a5eac55", // User provided key
                    email: email,
                    subject: "New Waitlist Signup - PayRescue",
                    from_name: "PayRescue Landing",
                }),
            });

            const result = await response.json();

            if (result.success) {
                setIsSuccess(true);
                setEmail("");
            } else {
                setError(result.message || "Algo salió mal. Inténtalo de nuevo.");
            }
        } catch (err) {
            setError("Error de conexión. Inténtalo de nuevo.");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <section id="waitlist" className="py-24 bg-primary relative overflow-hidden">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/4" />

            <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
                <div className="max-w-2xl mx-auto">
                    <h2 className="text-3xl md:text-5xl font-display font-bold text-white mb-6">
                        Deja de perder dinero hoy.
                    </h2>
                    <p className="text-lg text-slate-300 mb-10">
                        Únete a la lista de espera y sé el primero en recuperar tus ingresos perdidos con nuestra inteligencia empática.
                    </p>

                    <div className="bg-white/5 backdrop-blur-sm p-2 rounded-2xl border border-white/10 max-w-md mx-auto">
                        {!isSuccess ? (
                            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2">
                                <Input
                                    type="email"
                                    placeholder="tu@email.com"
                                    required
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="bg-white/10 border-transparent text-white placeholder:text-slate-400 focus-visible:ring-accent h-12 rounded-xl"
                                />
                                <Button
                                    type="submit"
                                    disabled={isLoading}
                                    className="bg-secondary hover:bg-secondary/90 text-white h-12 rounded-xl px-6 font-medium whitespace-nowrap"
                                >
                                    {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : "Unirme Ahora"}
                                </Button>
                            </form>
                        ) : (
                            <div className="bg-green-500/20 border border-green-500/50 rounded-xl p-4 flex items-center justify-center gap-3 text-white">
                                <CheckCircle2 className="h-6 w-6 text-green-400" />
                                <span className="font-medium">¡Te has unido correctamente!</span>
                            </div>
                        )}
                    </div>

                    {error && (
                        <p className="text-red-400 text-sm mt-4">{error}</p>
                    )}

                    <p className="text-slate-400 text-xs mt-6">
                        Lanzamiento Beta: Q2 2026. Prioridad para usuarios de Stripe.
                    </p>
                </div>
            </div>
        </section>
    );
}
