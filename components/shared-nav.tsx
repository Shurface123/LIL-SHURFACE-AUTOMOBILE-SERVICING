"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import {
    Wrench,
    Menu,
    X,
    Phone,
    ChevronDown,
    Car,
    Zap,
    Wind,
    Cpu,
    Activity,
    Settings,
} from "lucide-react"

const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    {
        href: "/services",
        label: "Services",
        dropdown: [
            { href: "/services/hybrid", label: "Hybrid Vehicles", icon: Zap },
            { href: "/services/diesel", label: "Diesel Electronic", icon: Settings },
            { href: "/services/ecm", label: "ECM & Control Board", icon: Cpu },
            { href: "/services/ac", label: "AC Installation", icon: Wind },
            { href: "/services/diagnostics", label: "Car Diagnostics", icon: Activity },
            { href: "/services/abs", label: "ABS Calibration", icon: Car },
        ],
    },
    { href: "/pricing", label: "Pricing" },
    { href: "/gallery", label: "Gallery" },
    { href: "/contact", label: "Contact" },
]

export function SharedNav() {
    const [mobileOpen, setMobileOpen] = useState(false)
    const [servicesOpen, setServicesOpen] = useState(false)
    const pathname = usePathname()

    const isActive = (href: string) => pathname === href

    return (
        <>
            <header className="sticky top-0 z-50 bg-white border-b border-border shadow-sm backdrop-blur-sm">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex justify-between items-center">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-3 group">
                        <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center group-hover:bg-accent transition-colors duration-200">
                            <Wrench className="w-5 h-5 text-primary-foreground" />
                        </div>
                        <div className="flex flex-col">
                            <span className="text-lg font-bold text-primary leading-tight">Lil Shurface</span>
                            <span className="text-xs text-muted-foreground leading-tight">Automobile Servicing</span>
                        </div>
                    </Link>

                    {/* Desktop Nav */}
                    <nav className="hidden md:flex gap-1 items-center">
                        {navLinks.map((link) =>
                            link.dropdown ? (
                                <div key={link.href} className="relative group">
                                    <button
                                        className={`flex items-center gap-1 px-3 py-2 text-sm font-medium rounded-md transition-colors ${pathname.startsWith("/services")
                                                ? "text-accent font-semibold"
                                                : "text-foreground hover:text-accent hover:bg-secondary"
                                            }`}
                                        onMouseEnter={() => setServicesOpen(true)}
                                        onMouseLeave={() => setServicesOpen(false)}
                                    >
                                        {link.label}
                                        <ChevronDown className="w-3 h-3" />
                                    </button>
                                    {/* Dropdown */}
                                    <div
                                        className={`absolute top-full left-0 w-56 bg-white border border-border rounded-xl shadow-xl py-2 transition-all duration-200 ${servicesOpen ? "opacity-100 translate-y-0 pointer-events-auto" : "opacity-0 -translate-y-2 pointer-events-none"
                                            }`}
                                        onMouseEnter={() => setServicesOpen(true)}
                                        onMouseLeave={() => setServicesOpen(false)}
                                    >
                                        {link.dropdown.map((item) => (
                                            <Link
                                                key={item.href}
                                                href={item.href}
                                                className="flex items-center gap-3 px-4 py-2.5 text-sm text-foreground hover:bg-secondary hover:text-accent transition-colors"
                                            >
                                                <item.icon className="w-4 h-4 text-accent" />
                                                {item.label}
                                            </Link>
                                        ))}
                                        <div className="border-t border-border mt-1 pt-1">
                                            <Link
                                                href="/services"
                                                className="flex items-center gap-3 px-4 py-2.5 text-sm font-semibold text-accent hover:bg-secondary transition-colors"
                                            >
                                                View All Services →
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${isActive(link.href)
                                            ? "text-accent font-semibold bg-accent/10"
                                            : "text-foreground hover:text-accent hover:bg-secondary"
                                        }`}
                                >
                                    {link.label}
                                </Link>
                            )
                        )}
                    </nav>

                    {/* CTA + Quick-call */}
                    <div className="hidden md:flex items-center gap-3">
                        <a
                            href="tel:+233257669095"
                            className="flex items-center gap-2 text-sm text-muted-foreground hover:text-accent transition-colors"
                        >
                            <Phone className="w-4 h-4" />
                            <span className="font-medium">+233 257 669 095</span>
                        </a>
                        <Button asChild className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold">
                            <Link href="/booking">Book Now</Link>
                        </Button>
                    </div>

                    {/* Mobile Hamburger */}
                    <button
                        className="md:hidden p-2 rounded-md text-foreground hover:bg-secondary transition"
                        onClick={() => setMobileOpen(!mobileOpen)}
                        aria-label="Toggle menu"
                    >
                        {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>

                {/* Mobile Menu */}
                {mobileOpen && (
                    <div className="md:hidden bg-white border-t border-border px-4 py-4 space-y-1 shadow-lg">
                        {navLinks.map((link) =>
                            link.dropdown ? (
                                <div key={link.href}>
                                    <button
                                        className="w-full text-left px-3 py-2.5 text-sm font-medium text-foreground hover:text-accent hover:bg-secondary rounded-md transition-colors flex items-center justify-between"
                                        onClick={() => setServicesOpen(!servicesOpen)}
                                    >
                                        {link.label}
                                        <ChevronDown className={`w-4 h-4 transition-transform ${servicesOpen ? "rotate-180" : ""}`} />
                                    </button>
                                    {servicesOpen && (
                                        <div className="ml-4 mt-1 space-y-1">
                                            {link.dropdown.map((item) => (
                                                <Link
                                                    key={item.href}
                                                    href={item.href}
                                                    onClick={() => setMobileOpen(false)}
                                                    className="flex items-center gap-3 px-3 py-2 text-sm text-muted-foreground hover:text-accent hover:bg-secondary rounded-md transition-colors"
                                                >
                                                    <item.icon className="w-4 h-4 text-accent" />
                                                    {item.label}
                                                </Link>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ) : (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    onClick={() => setMobileOpen(false)}
                                    className={`block px-3 py-2.5 text-sm font-medium rounded-md transition-colors ${isActive(link.href) ? "text-accent bg-accent/10" : "text-foreground hover:text-accent hover:bg-secondary"
                                        }`}
                                >
                                    {link.label}
                                </Link>
                            )
                        )}
                        <div className="pt-3 border-t border-border">
                            <Button asChild className="w-full bg-accent hover:bg-accent/90 text-accent-foreground font-semibold">
                                <Link href="/booking" onClick={() => setMobileOpen(false)}>
                                    Book Service
                                </Link>
                            </Button>
                            <a
                                href="tel:+233257669095"
                                className="flex items-center justify-center gap-2 mt-3 text-sm text-muted-foreground hover:text-accent transition-colors"
                            >
                                <Phone className="w-4 h-4" />
                                +233 257 669 095
                            </a>
                        </div>
                    </div>
                )}
            </header>
        </>
    )
}
