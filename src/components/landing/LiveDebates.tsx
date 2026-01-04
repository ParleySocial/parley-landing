import Link from 'next/link';
import DebateCard from '@/components/ui/DebateCard';

const MOCK_DEBATES = [
    {
        id: '1',
        title: 'Universal Basic Income: Necessary or Harmful?',
        category: 'Economics',
        host: 'EconProf',
        viewers: 1240,
        status: 'live' as const,
    },
    {
        id: '2',
        title: 'AI Art vs Human Creativity: The Future of Culture',
        category: 'Technology',
        host: 'ArtistX',
        viewers: 856,
        status: 'live' as const,
    },
    {
        id: '3',
        title: 'Is Space Exploration Worth the Cost?',
        category: 'Science',
        host: 'AstroGeek',
        viewers: 0,
        status: 'upcoming' as const,
        time: 'Starts in 2h',
    },
    {
        id: '4',
        title: 'Classical vs Modern Architecture',
        category: 'Design',
        host: 'ArchDaily',
        viewers: 0,
        status: 'upcoming' as const,
        time: 'Tomorrow, 10:00 AM',
    },
    {
        id: '5',
        title: 'The Ethics of Genetic Engineering',
        category: 'Ethics',
        host: 'BioEthicsLab',
        viewers: 0,
        status: 'upcoming' as const,
        time: 'Tomorrow, 2:00 PM',
    },
    {
        id: '6',
        title: 'Blockchain: Revolution or Bubble?',
        category: 'Finance',
        host: 'CryptoKing',
        viewers: 0,
        status: 'upcoming' as const,
        time: 'Fri, 8:00 PM',
    },
];

export default function LiveDebates() {
    return (
        <section id="live-debates" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
            <div className="flex items-end justify-between mb-10">
                <div>
                    <h2 className="text-3xl font-bold text-white sm:text-4xl text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
                        Trending Debates
                    </h2>
                    <p className="mt-2 text-muted-gray">Join the conversation happening right now.</p>
                </div>
                <Link href="/signup" className="hidden sm:block text-neon-cyan hover:text-neon-magenta transition-colors font-medium">
                    View all &rarr;
                </Link>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {MOCK_DEBATES.map((debate) => (
                    <DebateCard key={debate.id} debate={debate} />
                ))}
            </div>

            <div className="mt-10 text-center sm:hidden">
                <Link href="/signup" className="text-neon-cyan hover:text-neon-magenta transition-colors font-medium">
                    View all debates &rarr;
                </Link>
            </div>
        </section>
    );
}
