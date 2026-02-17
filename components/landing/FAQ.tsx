"use client";

import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";

export default function FAQ() {
    const faqs = [
        {
            question: "¿Funciona con Stripe?",
            answer: "Sí, PayRescue se integra nativamente con Stripe Connect. La configuración toma menos de 2 minutos y solo requiere permisos de lectura y escritura para gestionar las suscripciones.",
        },
        {
            question: "¿Es seguro? ¿Tocan los datos de las tarjetas?",
            answer: "Totalmente seguro. Usamos Stripe Elements y SetupIntents. PayRescue nunca ve ni almacena los números completos de las tarjetas de crédito (PAN). Cumplimos con el nivel SAQ A de PCI DSS.",
        },
        {
            question: "¿Cómo funcionan los 'Enlaces Mágicos'?",
            answer: "Generamos un enlace único firmado criptográficamente que enviamos a tu cliente. Al hacer clic, acceden a una sesión segura temporal donde solo pueden actualizar su método de pago, sin necesidad de iniciar sesión.",
        },
        {
            question: "¿Cuánto cuesta?",
            answer: "Estamos en fase Beta. Al unirte a la waitlist, obtendrás acceso temprano con un precio especial de por vida (Lifetime Deal) cuando lancemos.",
        },
    ];

    return (
        <section id="faq" className="py-24 bg-slate-50">
            <div className="container mx-auto px-4 md:px-6 max-w-3xl">
                <h2 className="text-3xl md:text-4xl font-display font-bold text-center text-slate-900 mb-12">
                    Preguntas Frecuentes
                </h2>

                <Accordion type="single" collapsible className="w-full">
                    {faqs.map((faq, index) => (
                        <AccordionItem key={index} value={`item-${index}`} className="border-slate-200">
                            <AccordionTrigger className="text-left text-lg font-medium text-slate-900 hover:text-primary hover:no-underline px-4">
                                {faq.question}
                            </AccordionTrigger>
                            <AccordionContent className="text-slate-600 px-4 pb-4 leading-relaxed">
                                {faq.answer}
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </div>
        </section>
    );
}
