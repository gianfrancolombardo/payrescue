"use client";

import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { CreditCard, Lock, Check } from "lucide-react";

export default function MediaSection() {
    return (
        <section className="py-20 bg-slate-50 relative overflow-hidden">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-display font-bold text-slate-900 mb-4">
                        Tus clientes actualizan su tarjeta en 1 clic.
                    </h2>
                    <p className="text-xl text-slate-600">
                        Sin passwords. Sin fricción. Sin frustración.
                    </p>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="relative max-w-4xl mx-auto"
                >
                    {/* Abstract background blobs behind the mock */}
                    <div className="absolute top-10 left-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob" />
                    <div className="absolute top-10 right-10 w-72 h-72 bg-yellow-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-2000" />
                    <div className="absolute -bottom-8 left-20 w-72 h-72 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-30 animate-blob animation-delay-4000" />

                    {/* Browser Window Mockup */}
                    <div className="relative rounded-2xl shadow-2xl bg-white border border-slate-200 overflow-hidden">
                        {/* Browser Header */}
                        <div className="bg-slate-100 px-4 py-3 border-b border-slate-200 flex items-center gap-2">
                            <div className="flex gap-1.5">
                                <div className="w-3 h-3 rounded-full bg-red-400" />
                                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                                <div className="w-3 h-3 rounded-full bg-green-400" />
                            </div>
                            <div className="mx-auto bg-white px-3 py-1 rounded-md text-xs text-slate-400 flex items-center gap-1 shadow-sm">
                                <Lock className="w-3 h-3" /> pay.tudominio.com/update
                            </div>
                        </div>

                        {/* Browser Content - The SaaS App Mock */}
                        <div className="p-8 md:p-12 flex flex-col md:flex-row gap-8 items-center justify-center bg-white">
                            {/* Brand Side (Left) */}
                            <div className="flex-1 space-y-4">
                                <div className="h-8 w-24 bg-slate-200 rounded animate-pulse" />
                                <div className="h-4 w-3/4 bg-slate-100 rounded animate-pulse" />
                                <div className="h-4 w-1/2 bg-slate-100 rounded animate-pulse" />
                            </div>

                            {/* Payment Form (Right) */}
                            <Card className="flex-1 w-full max-w-sm p-6 shadow-lg border-primary/10 relative overflow-hidden">
                                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary to-accent" />
                                <h3 className="text-lg font-semibold mb-1">Actualizar Método de Pago</h3>
                                <p className="text-sm text-slate-500 mb-6">Tu suscripción Pro está pausada.</p>

                                <div className="space-y-4">
                                    <div className="space-y-2">
                                        <label className="text-xs font-medium text-slate-700">Número de Tarjeta</label>
                                        <div className="relative">
                                            <CreditCard className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                                            <div className="h-9 w-full rounded-md border border-slate-200 pl-9 pr-3 py-2 text-sm bg-slate-50 text-slate-900">
                                                •••• •••• •••• 4242
                                            </div>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <label className="text-xs font-medium text-slate-700">Expiración</label>
                                            <div className="h-9 w-full rounded-md border border-slate-200 px-3 py-2 text-sm bg-slate-50">
                                                12 / 24
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs font-medium text-slate-700">CVC</label>
                                            <div className="h-9 w-full rounded-md border border-slate-200 px-3 py-2 text-sm bg-slate-50">
                                                123
                                            </div>
                                        </div>
                                    </div>

                                    <button className="w-full bg-primary text-white text-sm font-medium py-2.5 rounded-md hover:bg-primary/90 transition-colors flex items-center justify-center gap-2">
                                        <Check className="h-4 w-4" /> Actualizar y Pagar
                                    </button>

                                    <div className="text-center text-[10px] text-slate-400 flex items-center justify-center gap-1">
                                        <Lock className="h-3 w-3" /> Pagos seguros con Stripe
                                    </div>
                                </div>
                            </Card>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
