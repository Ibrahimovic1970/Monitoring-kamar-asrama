import { useEffect } from 'react';
import gsap from 'gsap';
import Header from '../components/Header.jsx';
import Sidebar from '../components/Sidebar.jsx';

export default function Kehadiran() {
    useEffect(() => {
        gsap.from('.fade-in', {
            duration: 0.6,
            y: 20,
            opacity: 1,
            stagger: 0.1,
            ease: 'power2.out',
        });
    }, []);

    return (
        <div className="flex flex-col w-full">
            <Header />
            <div className="flex flex-1 overflow-hidden">
                <Sidebar />
                <main className="flex-1 p-6 overflow-y-auto bg-white">
                    <h1 className="text-2xl font-bold text-gray-900 mb-2">Kehadiran Penghuni</h1>
                    <p className="text-gray-600 mb-6">Catat dan pantau kehadiran harian penghuni.</p>

                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 fade-in">
                        <div className="text-center">
                            <div className="w-16 h-16 bg-blue-100 rounded-full mx-auto flex items-center justify-center mb-4">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14" />
                                </svg>
                            </div>
                            <h3 className="text-lg font-medium text-gray-800">Belum ada data kehadiran hari ini</h3>
                            <p className="text-gray-500 mt-1">Silakan catat kehadiran penghuni.</p>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}