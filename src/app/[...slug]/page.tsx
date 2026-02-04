import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Metadata } from "next";

type Props = {
    params: Promise<{ slug: string[] }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
    const { slug } = await params;
    const title = slug.map((s) => s.charAt(0).toUpperCase() + s.slice(1)).join(" ");
    return {
        title: `${title} | SAVALINE`,
        description: "Premium invisible climate solutions. Page coming soon.",
    };
}

export default async function PlaceholderPage({ params }: Props) {
    const { slug } = await params;
    const pageTitle = slug.join(" / ").toUpperCase();

    return (
        <main className="min-h-screen bg-background flex flex-col items-center justify-center relative overflow-hidden">
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none" />

            <div className="container relative z-10 flex flex-col items-center text-center px-4">
                <div className="mb-6 inline-flex items-center justify-center rounded-full bg-primary/10 px-4 py-1.5 backdrop-blur-sm">
                    <span className="text-xs font-bold uppercase tracking-widest text-primary">
                        Coming Soon
                    </span>
                </div>

                <h1 className="font-display text-5xl md:text-7xl font-bold tracking-tighter text-foreground mb-6 max-w-4xl">
                    {pageTitle}
                </h1>

                <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mb-12 leading-relaxed">
                    This section of our digital ecosystem is currently being engineered.
                    We are crafting a premium experience to match our invisible climate solutions.
                </p>

                <div className="flex flex-col sm:flex-row gap-4">
                    <Link
                        href="/"
                        className="group inline-flex items-center gap-2 rounded-full px-8 py-4 bg-foreground text-background font-medium transition-all hover:bg-foreground/90"
                    >
                        Return Home
                        <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </Link>
                    <Link
                        href="/contact"
                        className="inline-flex items-center gap-2 rounded-full px-8 py-4 border border-border bg-background font-medium transition-colors hover:bg-muted"
                    >
                        Contact Us
                    </Link>
                </div>
            </div>

            {/* Decorative Grid */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#8882_1px,transparent_1px),linear-gradient(to_bottom,#8882_1px,transparent_1px)] bg-[size:14rem_14rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20 pointer-events-none" />
        </main>
    );
}
