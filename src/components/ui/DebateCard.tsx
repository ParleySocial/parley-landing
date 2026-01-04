import Image from 'next/image';
import Link from 'next/link';

interface DebateProps {
    id: string;
    title: string;
    category: string;
    host: string;
    viewers: number;
    status: 'live' | 'upcoming' | 'ended';
    time?: string;
    imageUrl?: string;
}

export default function DebateCard({ debate }: { debate: DebateProps }) {
    return (
        <Link href="/signup" className="group relative block overflow-hidden rounded-2xl bg-white/5 border border-white/10 hover:border-neon-cyan/50 transition-all duration-300 hover:transform hover:-translate-y-1 hover:shadow-[0_10px_30px_-10px_rgba(0,255,255,0.3)]">
            {/* Image / Gradient Placeholder */}
            <div className="relative h-48 w-full overflow-hidden bg-gray-900">
                <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-black animate-gradient" />
                {/* Overlay Badge */}
                <div className="absolute top-3 left-3 flex gap-2">
                    <span className="rounded-full bg-black/60 backdrop-blur-md px-3 py-1 text-xs font-bold text-white border border-white/10">
                        {debate.category}
                    </span>
                    {debate.status === 'live' && (
                        <span className="flex items-center gap-1 rounded-full bg-red-600/90 px-3 py-1 text-xs font-bold text-white animate-pulse">
                            <span className="h-2 w-2 rounded-full bg-white" />
                            LIVE
                        </span>
                    )}
                </div>
            </div>

            <div className="p-5 space-y-3">
                <h3 className="line-clamp-2 text-xl font-bold text-white group-hover:text-neon-cyan transition-colors">
                    {debate.title}
                </h3>

                <div className="flex items-center justify-between text-sm text-muted-gray">
                    <div className="flex items-center gap-2">
                        <div className="h-6 w-6 rounded-full bg-gradient-to-r from-neon-cyan to-neon-magenta" />
                        <span>by <span className="text-white font-medium">{debate.host}</span></span>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-3 flex items-center justify-between text-xs font-medium text-muted-gray">
                    <span>
                        {debate.status === 'live' ? `${debate.viewers} watching` : debate.time}
                    </span>
                    <span className="group-hover:translate-x-1 transition-transform text-white">
                        Join Event &rarr;
                    </span>
                </div>
            </div>
        </Link>
    );
}
