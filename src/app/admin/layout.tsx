import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'E-Cell Admin Panel',
    description: 'Authorized personnel only',
};

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="dark min-h-screen bg-[#050505] text-white">
            {children}
        </div>
    );
}
