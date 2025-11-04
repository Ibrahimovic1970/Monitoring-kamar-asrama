import { useEffect } from 'react';
import gsap from 'gsap';
import Header from '../components/Header.jsx';
import Sidebar from '../components/Sidebar.jsx';

export default function Pengaturan() {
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
                    <h1 className="text-2xl font-bold text-gray-900 mb-2">Pengaturan Sistem</h1>
                    <p className="text-gray-600 mb-6">Kelola konfigurasi sistem dan akun admin.</p>

                    <div className="space-y-6 fade-in">
                        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200">
                            <h3 className="font-semibold text-gray-800 mb-3">Akun Admin</h3>
                            <div className="flex items-center space-x-4">
                                <div className="w-12 h-12 bg-blue-400 rounded-full flex items-center justify-center text-white font-bold">
                                    A
                                </div>
                                <div>
                                    <p className="font-medium">Admin</p>
                                    <p className="text-sm text-gray-500">admin@asrama.id</p>
                                </div>
                            </div>
                            <button className="mt-4 text-sm text-blue-600 hover:underline">Ganti Password</button>
                        </div>

                        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200">
                            <h3 className="font-semibold text-gray-800 mb-3">Konfigurasi Umum</h3>
                            <p className="text-gray-600 mb-4">Atur nama asrama, jumlah kamar, dan lainnya.</p>
                            <button className="bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-700 transition-colors">
                                Edit Konfigurasi
                            </button>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    );
}