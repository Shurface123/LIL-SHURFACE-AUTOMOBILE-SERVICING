import Link from "next/link"
import { Phone, Mail, MapPin, Clock, Wrench, Facebook, Instagram, Twitter } from "lucide-react"

export function SharedFooter() {
    const currentYear = new Date().getFullYear()

    return (
        <footer className="bg-primary text-primary-foreground">
            {/* Main Footer */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* Brand */}
                    <div className="lg:col-span-1">
                        <div className="flex items-center gap-3 mb-5">
                            <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
                                <Wrench className="w-5 h-5 text-white" />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg leading-tight">Lil Shurface</h3>
                                <p className="text-xs text-white/70 leading-tight">Automobile Servicing</p>
                            </div>
                        </div>
                        <p className="text-sm text-white/70 leading-relaxed mb-6">
                            Professional 24-hour auto-service workshop specializing in hybrid vehicles, diesel electronics, ECM repairs,
                            and general servicing across Tema & East Legon, Ghana.
                        </p>
                        <div className="flex gap-3">
                            <a href="#" aria-label="Facebook" className="w-9 h-9 bg-white/10 hover:bg-accent rounded-lg flex items-center justify-center transition-colors">
                                <Facebook className="w-4 h-4" />
                            </a>
                            <a href="#" aria-label="Instagram" className="w-9 h-9 bg-white/10 hover:bg-accent rounded-lg flex items-center justify-center transition-colors">
                                <Instagram className="w-4 h-4" />
                            </a>
                            <a href="#" aria-label="Twitter / X" className="w-9 h-9 bg-white/10 hover:bg-accent rounded-lg flex items-center justify-center transition-colors">
                                <Twitter className="w-4 h-4" />
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-bold text-base mb-5">Quick Links</h4>
                        <ul className="space-y-3 text-sm text-white/70">
                            {[
                                { href: "/about", label: "About Us" },
                                { href: "/services", label: "All Services" },
                                { href: "/pricing", label: "Pricing" },
                                { href: "/gallery", label: "Gallery" },
                                { href: "/vehicles", label: "Vehicle Showcase" },
                                { href: "/maintenance-scheduler", label: "Maintenance Scheduler" },
                                { href: "/booking", label: "Book Service" },
                                { href: "/customer-portal", label: "Customer Portal" },
                            ].map((link) => (
                                <li key={link.href}>
                                    <Link href={link.href} className="hover:text-accent transition-colors hover:translate-x-1 inline-flex items-center gap-1">
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 className="font-bold text-base mb-5">Our Services</h4>
                        <ul className="space-y-3 text-sm text-white/70">
                            {[
                                { href: "/services/hybrid", label: "Hybrid Vehicle Services" },
                                { href: "/services/diesel", label: "Diesel Electronic Vehicles" },
                                { href: "/services/ecm", label: "ECM & Control Board" },
                                { href: "/services/ac", label: "AC Installation & Services" },
                                { href: "/services/diagnostics", label: "Car Programming & Diagnostics" },
                                { href: "/services/abs", label: "ABS Testing & Calibration" },
                            ].map((link) => (
                                <li key={link.href}>
                                    <Link href={link.href} className="hover:text-accent transition-colors">
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="font-bold text-base mb-5">Contact Us</h4>
                        <ul className="space-y-4 text-sm text-white/70">
                            <li>
                                <a href="tel:+233257669095" className="flex items-start gap-3 hover:text-accent transition-colors group">
                                    <Phone className="w-4 h-4 mt-0.5 text-accent flex-shrink-0" />
                                    <span>+233 257 669 095</span>
                                </a>
                            </li>
                            <li>
                                <a href="tel:+233502371207" className="flex items-start gap-3 hover:text-accent transition-colors">
                                    <Phone className="w-4 h-4 mt-0.5 text-accent flex-shrink-0" />
                                    <span>+233 502 371 207</span>
                                </a>
                            </li>
                            <li>
                                <a href="mailto:lovelacejohnbaidoo@gmail.com" className="flex items-start gap-3 hover:text-accent transition-colors">
                                    <Mail className="w-4 h-4 mt-0.5 text-accent flex-shrink-0" />
                                    <span>lovelacejohnbaidoo@gmail.com</span>
                                </a>
                            </li>
                            <li className="flex items-start gap-3">
                                <MapPin className="w-4 h-4 mt-0.5 text-accent flex-shrink-0" />
                                <span>Tema Community 9 & East Legon Hills, Ghana</span>
                            </li>
                            <li className="flex items-start gap-3">
                                <Clock className="w-4 h-4 mt-0.5 text-accent flex-shrink-0" />
                                <div>
                                    <p className="text-white font-medium">Open 24/7</p>
                                    <p className="text-white/60 text-xs">Emergency services available</p>
                                </div>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-white/10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-sm text-white/50">
                    <p>&copy; {currentYear} Lil Shurface Automobile Servicing. All rights reserved.</p>
                    <div className="flex items-center gap-6">
                        <Link href="/sitemap" className="hover:text-white/80 transition-colors">Sitemap</Link>
                        <Link href="/knowledge-base" className="hover:text-white/80 transition-colors">Knowledge Base</Link>
                        <Link href="/contact" className="hover:text-white/80 transition-colors">Support</Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}
