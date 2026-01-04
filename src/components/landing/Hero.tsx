import Link from 'next/link';

export default function Hero() {
    return (
        <section className="relative flex min-h-[80vh] flex-col items-center justify-center overflow-hidden px-4 text-center sm:px-6 lg:px-8">
            {/* Background Gradients */}
            <div className="absolute top-0 left-1/2 -z-10 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-neon-cyan/20 blur-[100px]" />
            <div className="absolute bottom-0 right-0 -z-10 h-[400px] w-[400px] rounded-full bg-neon-magenta/20 blur-[100px]" />

            <div className="mx-auto max-w-4xl space-y-8">
                <h1 className="text-5xl font-extrabold tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl">
                    <span className="block drop-shadow-lg">Global</span>
                    <span className="block text-transparent bg-clip-text bg-gradient-to-r from-neon-cyan via-white to-neon-magenta animate-pulse">
                        Debate Network
                    </span>
                </h1>

                <p className="mx-auto max-w-2xl text-lg text-muted-gray sm:text-xl md:text-2xl">
                    Parley is the premier platform for live, interactive debates.
                    Challenge ideas, host discussions, and watch the world's best debaters in real-time.
                </p>

                <div className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
                    <Link
                        href="/signup"
                        className="group relative inline-flex items-center justify-center overflow-hidden rounded-full bg-white/10 px-8 py-4 text-lg font-bold text-white backdrop-blur-sm transition-all hover:bg-white/20 hover:scale-105 border border-white/20 hover:border-neon-cyan/50"
                    >
                        <span className="absolute inset-0 bg-gradient-to-r from-neon-cyan/20 to-neon-magenta/20 opacity-0 transition-opacity group-hover:opacity-100" />
                        <span className="relative">Start Debating</span>
                    </Link>

                    <Link
                        href="#live-debates"
                        className="inline-flex items-center justify-center rounded-full px-8 py-4 text-lg font-medium text-white transition-all hover:text-neon-cyan"
                    >
                        Watch Live &rarr;
                    </Link>
                </div>
            </div>
        </section>
    );
}
