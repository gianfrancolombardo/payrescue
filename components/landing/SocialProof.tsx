import { TrendingDown, TrendingUp, ShieldCheck } from "lucide-react";

export default function SocialProof() {
    const stats = [
        {
            value: "$118B",
            label: "Pierden los SaaS anualmente",
            icon: TrendingDown,
            color: "text-rose-500",
            bg: "bg-rose-50"
        },
        {
            value: "~47%",
            label: "Recuperación estimada",
            highlight: true,
            icon: TrendingUp,
            color: "text-brand",
            bg: "bg-brand/10"
        },
        {
            value: "100%",
            label: "Marca Blanca & Seguro",
            icon: ShieldCheck,
            color: "text-secondary",
            bg: "bg-secondary/10"
        },
    ];

    return (
        <section className="py-12 border-y border-slate-100 bg-slate-50/50">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {stats.map((stat, index) => (
                        <div key={index} className="flex items-center gap-4 p-6 rounded-2xl bg-white border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                            <div className={`p-3 rounded-xl ${stat.bg}`}>
                                <stat.icon className={`w-8 h-8 ${stat.color}`} />
                            </div>
                            <div>
                                <div className={`text-3xl font-display font-bold ${stat.highlight ? "text-brand" : "text-slate-900"}`}>
                                    {stat.value}
                                </div>
                                <div className="text-slate-500 font-medium text-sm uppercase tracking-wide">
                                    {stat.label}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
