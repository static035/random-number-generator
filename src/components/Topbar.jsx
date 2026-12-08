export default function Topbar() {
    return (
        <header className="w-full px-6 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 bg-gray-950/60 border-b border-gray-800 backdrop-blur-sm">
            <h1 className="text-xl font-bold tracking-tight text-white">
                Random Number Generator
            </h1>
            <p className="text-sm text-gray-400">
                by{' '}
                <a href="https://github.com/static035" target="_blank" className="font-medium text-teal-400 hover:text-teal-300 hover:underline transition-colors">
                    static035
                </a>
            </p>
        </header>
    )
}