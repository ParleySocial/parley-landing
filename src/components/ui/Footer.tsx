import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="border-t border-white/10 bg-black/50 py-12 backdrop-blur-sm">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
                    <p className="text-sm text-muted-gray">
                        &copy; {new Date().getFullYear()} Parley Debate. All rights reserved.
                    </p>
                    <div className="flex gap-8">
                        <Link href="/cookies" className="text-sm font-medium text-muted-gray hover:text-white transition-colors">
                            Cookies
                        </Link>
                        <Link href="/privacy" className="text-sm font-medium text-muted-gray hover:text-white transition-colors">
                            Privacy Policy
                        </Link>
                        <Link href="/terms" className="text-sm font-medium text-muted-gray hover:text-white transition-colors">
                            Terms & Conditions
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
