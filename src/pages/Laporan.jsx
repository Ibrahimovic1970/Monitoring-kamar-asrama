import { useEffect, useState } from 'react';
import gsap from 'gsap';
import Header from '../components/Header.jsx';
import Sidebar from '../components/Sidebar.jsx';
import CustomNotification from '../components/CustomNotification.jsx';

export default function Laporan() {
    const [showNotification, setShowNotification] = useState(false);
    const [notificationMessage, setNotificationMessage] = useState('');

    const handleDownload = () => {
        setNotificationMessage("Mengunduh laporan bulanan...");
        setShowNotification(true);

        // Simulasi download
        setTimeout(() => {
            setNotificationMessage("Laporan bulanan berhasil diunduh!");
            setShowNotification(true);
        }, 1500);
    };

    const handleSelectPeriod = () => {
        setNotificationMessage("Fitur ini akan segera tersedia!");
        setShowNotification(true);
    };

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
                    <h1 className="text-2xl font-bold text-gray-900 mb-2">Laporan Asrama</h1>
                    <p className="text-gray-600 mb-6">Unduh dan lihat laporan statistik bulanan.</p>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 fade-in">
                        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200">
                            <h3 className="font-semibold text-gray-800 mb-3">Laporan Bulanan</h3>
                            <p className="text-gray-600 mb-4">Statistik penghuni, kamar, dan kehadiran bulan ini.</p>
                            <button
                                onClick={handleDownload}
                                className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors"
                            >
                                Unduh PDF
                            </button>
                        </div>
                        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200">
                            <h3 className="font-semibold text-gray-800 mb-3">Laporan Periode</h3>
                            <p className="text-gray-600 mb-4">Pilih rentang waktu untuk melihat laporan.</p>
                            <button
                                onClick={handleSelectPeriod}
                                className="bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-700 transition-colors"
                            >
                                Pilih Rentang
                            </button>
                        </div>
                    </div>

                    {/* Notifikasi Modal */}
                    <CustomNotification
                        message={notificationMessage}
                        isOpen={showNotification}
                        onClose={() => setShowNotification(false)}
                    />
                </main>
            </div>
        </div>
    );
}