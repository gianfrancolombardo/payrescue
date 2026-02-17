"use client";

import { motion } from "framer-motion";
import { Link2, Palette, HeartHandshake } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const benefits = [
    {
        icon: Link2,
        title: "Enlaces Mágicos sin Login",
        description: "Elimina la fricción. Tus clientes entran con un clic desde su correo, sin tener que recordar contraseñas.",
        color: "bg-blue-100 text-blue-600",
    },
    {
        icon: Palette,
        title: "Marca Blanca Total",
        description: "Tu marca es lo primero. Personaliza colores, logo y dominio. Nosotros somos invisibles.",
        color: "bg-purple-100 text-purple-600",
    },
    {
        icon: HeartHandshake,
        title: "Inteligencia Empática",
        description: "Un cliente con tarjeta caducada no merece el mismo correo que uno con fondos insuficientes. Adaptamos el mensaje.",
        color: "bg-accent/30 text-green-700",
    },
];

export default function Benefits() {
    return (
        <section id="benefits" className="py-24 bg-white">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid md:grid-cols-3 gap-8">
                    {benefits.map((benefit, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1, duration: 0.5 }}
                            viewport={{ once: true }}
                        >
                            <Card className="h-full border-none shadow-none hover:shadow-xl transition-shadow duration-300 bg-slate-50/50 hover:bg-white border-transparent hover:border-slate-100">
                                <CardContent className="p-8">
                                    <div className={`w-14 h-14 rounded-2xl ${benefit.color} flex items-center justify-center mb-6`}>
                                        <benefit.icon className="h-7 w-7" />
                                    </div>
                                    <h3 className="text-xl font-display font-bold text-slate-900 mb-3">
                                        {benefit.title}
                                    </h3>
                                    <p className="text-slate-600 leading-relaxed">
                                        {benefit.description}
                                    </p>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
