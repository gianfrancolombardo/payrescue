"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ShieldCheck, Menu, X } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";

export default function Header() {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const navLinks = [
        { name: "Beneficios", href: "#benefits" },
        { name: "Cómo funciona", href: "#how-it-works" },
        { name: "Precios", href: "#pricing" },
        { name: "FAQ", href: "#faq" },
    ];

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${isScrolled
                ? "bg-white/80 backdrop-blur-md border-b border-gray-100 py-3"
                : "bg-transparent py-5"
                }`}
        >
            <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="bg-brand p-1.5 rounded-lg group-hover:bg-brand/90 transition-colors shadow-lg shadow-brand/20">
                        <ShieldCheck className="h-6 w-6 text-white" />
                    </div>
                    <span className="font-display font-bold text-xl text-slate-900 tracking-tight">
                        PayRescue
                    </span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            className="text-sm font-medium text-slate-600 hover:text-primary transition-colors hover:underline decoration-accent decoration-2 underline-offset-4"
                        >
                            {link.name}
                        </Link>
                    ))}
                </nav>

                {/* Desktop CTA */}
                <div className="hidden md:block">
                    <Button
                        variant="outline"
                        className="border-primary text-primary hover:bg-primary hover:text-white font-medium transition-all duration-300 transform hover:-translate-y-0.5"
                        asChild
                    >
                        <Link href="#waitlist">Unirse a la Waitlist</Link>
                    </Button>
                </div>

                {/* Mobile Nav */}
                <div className="md:hidden">
                    <Sheet>
                        <SheetTrigger asChild>
                            <Button variant="ghost" size="icon">
                                <Menu className="h-6 w-6" />
                                <span className="sr-only">Toggle menu</span>
                            </Button>
                        </SheetTrigger>
                        <SheetContent side="right">
                            <div className="flex flex-col gap-8 mt-8">
                                <nav className="flex flex-col gap-6">
                                    {navLinks.map((link) => (
                                        <Link
                                            key={link.name}
                                            href={link.href}
                                            className="text-lg font-medium text-slate-800 hover:text-primary"
                                        >
                                            {link.name}
                                        </Link>
                                    ))}
                                </nav>
                                <Button className="w-full" asChild>
                                    <Link href="#waitlist">Unirse a la Waitlist</Link>
                                </Button>
                            </div>
                        </SheetContent>
                    </Sheet>
                </div>
            </div>
        </header>
    );
}
