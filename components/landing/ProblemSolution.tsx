"use client";

import { Check, X } from "lucide-react";
import { Card } from "@/components/ui/card";

export default function ProblemSolution() {
    return (
        <section className="py-24 bg-slate-50">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-6">
                        Stripe optimiza cuándo cobrar, <br className="hidden md:block" />
                        pero no <span className="text-destructive">cómo pedirlo</span>.
                    </h2>
                    <p className="text-xl text-slate-600">
                        Los correos nativos son fríos y robóticos. PayRescue humaniza la comunicación.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    {/* The Problem */}
                    <Card className="p-8 border-destructive/20 bg-red-50/30">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-2 bg-red-100 rounded-full text-red-600">
                                <X className="h-6 w-6" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900">Dunning Tradicional</h3>
                        </div>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3 text-slate-700">
                                <X className="h-5 w-5 text-red-400 mt-0.5" />
                                <span>Correos genéricos tipo "factura impagada"</span>
                            </li>
                            <li className="flex items-start gap-3 text-slate-700">
                                <X className="h-5 w-5 text-red-400 mt-0.5" />
                                <span>Requiere login/contraseña (alta fricción)</span>
                            </li>
                            <li className="flex items-start gap-3 text-slate-700">
                                <X className="h-5 w-5 text-red-400 mt-0.5" />
                                <span>Marca de la pasarela, no la tuya</span>
                            </li>
                            <li className="flex items-start gap-3 text-slate-700">
                                <X className="h-5 w-5 text-red-400 mt-0.5" />
                                <span>Sin contexto del por qué falló</span>
                            </li>
                        </ul>
                    </Card>

                    {/* The Solution */}
                    <Card className="p-8 border-secondary/20 bg-green-50/30 relative overflow-hidden shadow-xl">
                        <div className="absolute top-0 right-0 p-3 bg-secondary text-white text-xs font-bold rounded-bl-xl">
                            PAYRESCUE
                        </div>
                        <div className="flex items-center gap-3 mb-6">
                            <div className="p-2 bg-green-100 rounded-full text-secondary">
                                <Check className="h-6 w-6" />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900">Dunning Empático</h3>
                        </div>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3 text-slate-700">
                                <Check className="h-5 w-5 text-secondary mt-0.5" />
                                <span>Correos humanos y personalizados</span>
                            </li>
                            <li className="flex items-start gap-3 text-slate-700">
                                <Check className="h-5 w-5 text-secondary mt-0.5" />
                                <span><strong>Enlace Mágico</strong>: clic y actualiza (0 fricción)</span>
                            </li>
                            <li className="flex items-start gap-3 text-slate-700">
                                <Check className="h-5 w-5 text-secondary mt-0.5" />
                                <span>100% tu marca, colores y dominio</span>
                            </li>
                            <li className="flex items-start gap-3 text-slate-700">
                                <Check className="h-5 w-5 text-secondary mt-0.5" />
                                <span>Mensaje inteligente según código de error</span>
                            </li>
                        </ul>
                    </Card>
                </div>
            </div>
        </section>
    );
}
