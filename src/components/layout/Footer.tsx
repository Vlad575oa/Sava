"use client";

import Link from "next/link";
import { ArrowUpRight, Send, Globe } from "lucide-react";

const VKIcon = ({ className }: { className?: string }) => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
    >
        <path d="M15 21.5c-7.5 0-10-5.5-10-14H8c0 5 1.5 7 3.5 7v-7h3.5v4c2 0 3-3 4.5-9h3.5c-1 4-3.5 7-3.5 7s2.5 1 4 5h-4c-1.5-2.5-3.5-3-3.5-3v3h-2" />
    </svg>
);

export function Footer() {
    return (
        <footer className="bg-foreground text-background py-24 border-t border-border">
            <div className="container">

                {/* Top Section: CTA & Branding */}
                <div className="flex flex-col md:flex-row justify-between items-start mb-24 gap-12">
                    <div>
                        <Link href="/" className="inline-block mb-8">
                            <span className="font-display text-4xl font-bold tracking-tight text-white">
                                SAVA<span className="opacity-50">LINE</span>
                            </span>
                        </Link>
                        <p className="max-w-md text-white/60 text-lg leading-relaxed">
                            Engineering invisible climate solutions for the world's most demanding architectural projects.
                        </p>
                        <div className="mt-8 flex gap-4">
                            <a href="#" onClick={(e) => e.preventDefault()} className="p-3 rounded-full border border-white/10 hover:bg-white/10 transition-colors text-white">
                                <Send className="h-5 w-5" />
                                <span className="sr-only">Telegram</span>
                            </a>
                            <a href="#" onClick={(e) => e.preventDefault()} className="p-3 rounded-full border border-white/10 hover:bg-white/10 transition-colors text-white">
                                <VKIcon className="h-5 w-5" />
                                <span className="sr-only">VK</span>
                            </a>
                        </div>
                    </div>

                    <div className="flex flex-col items-start md:items-end">
                        <h3 className="font-display text-lg font-bold uppercase tracking-widest text-primary mb-6">Start a Project</h3>
                        <a href="mailto:hello@sava-line.com" className="text-3xl md:text-5xl font-medium text-white hover:text-primary transition-colors mb-2">
                            hello@sava-line.com
                        </a>
                        <p className="text-white/40">+7 (495) 123-45-67</p>
                    </div>
                </div>

                {/* Middle Section: Links */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-12 border-t border-white/10 pt-16 mb-16">
                    <div>
                        <h4 className="font-mono text-xs font-bold text-white/40 uppercase mb-6">Products</h4>
                        <ul className="space-y-4">
                            {["Slot Diffusers", "Concealed Grilles", "Floor Convectors", "Nozzles", "Air Curtains"].map(item => (
                                <li key={item}>
                                    <Link href={`/products/${item.toLowerCase().replace(/ /g, '-')}`} className="text-white/80 hover:text-white transition-colors">{item}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-mono text-xs font-bold text-white/40 uppercase mb-6">Resources</h4>
                        <ul className="space-y-4">
                            {["Technical Catalog", "BIM Models", "Installation Guides", "Case Studies"].map(item => (
                                <li key={item}>
                                    <Link href={`/resources/${item.toLowerCase().replace(/ /g, '-')}`} className="text-white/80 hover:text-white transition-colors flex items-center gap-2 group">
                                        {item} <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-mono text-xs font-bold text-white/40 uppercase mb-6">Company</h4>
                        <ul className="space-y-4">
                            {["About SAVA", "Production", "Certificates", "Careers"].map(item => (
                                <li key={item}>
                                    <Link href={`/company/${item.toLowerCase().replace(/ /g, '-')}`} className="text-white/80 hover:text-white transition-colors">{item}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h4 className="font-mono text-xs font-bold text-white/40 uppercase mb-6">Region</h4>
                        <ul className="space-y-4">
                            <li>
                                <Link href="#" className="text-white flex items-center gap-2">
                                    <span className="w-2 h-2 rounded-full bg-green-500"></span> Moscow (HQ)
                                </Link>
                            </li>
                            <li>
                                <Link href="#" className="text-white/60 hover:text-white transition-colors">St. Petersburg</Link>
                            </li>
                            <li>
                                <Link href="#" className="text-white/60 hover:text-white transition-colors">Sochi</Link>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Section: Legal */}
                <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/10 text-xs text-white/30">
                    <p>© 2026 SAVA-LINE LLC. All rights reserved.</p>
                    <div className="flex gap-8 mt-4 md:mt-0">
                        <Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link href="/terms" className="hover:text-white transition-colors">Terms of Use</Link>
                        <Link href="/sitemap" className="hover:text-white transition-colors">Sitemap</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
