import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";

export default function Testimonials() {
    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-4 md:px-6">
                <h2 className="text-3xl md:text-4xl font-display font-bold text-center text-slate-900 mb-16">
                    Por qué estamos construyendo esto
                </h2>

                <div className="max-w-2xl mx-auto">
                    <Card className="bg-slate-50/50 border-slate-100 shadow-sm relative">
                        <CardContent className="p-8 md:p-10">
                            <div className="flex flex-col items-center text-center gap-6">
                                <div className="relative">
                                    <div className="absolute inset-0 bg-secondary/20 rounded-full blur-xl transform scale-150" />
                                    <Avatar className="h-20 w-20 border-2 border-white shadow-md relative z-10">
                                        <AvatarImage src="/placeholder-avatar.jpg" />
                                        <AvatarFallback className="bg-slate-200 text-slate-600">JD</AvatarFallback>
                                    </Avatar>
                                </div>

                                <blockquote className="text-xl md:text-2xl font-serif text-slate-700 leading-relaxed italic">
                                    "Los correos automáticos de Stripe asustan a mis clientes. Necesito algo que se sienta parte de mi marca, no como una agencia de cobros externa persecutoria."
                                </blockquote>

                                <div className="space-y-1">
                                    <div className="font-bold text-slate-900">Julian Doe</div>
                                    <div className="text-sm text-slate-500">Fundador (Unido a la Waitlist)</div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </section>
    );
}
