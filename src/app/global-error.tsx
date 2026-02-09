'use client';

export default function GlobalError({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    return (
        <html>
            <body>
                <div className="flex h-screen w-full flex-col items-center justify-center bg-black text-white">
                    <h2 className="text-2xl font-bold text-red-500">Critical Error</h2>
                    <p className="mb-4 text-gray-400">Something went wrong globally.</p>
                    <button
                        onClick={() => reset()}
                        className="rounded bg-red-600 px-4 py-2 font-bold text-white hover:bg-red-700"
                    >
                        Try again
                    </button>
                </div>
            </body>
        </html>
    );
}
