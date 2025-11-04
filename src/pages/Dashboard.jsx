import { useEffect, useState } from 'react';
import gsap from 'gsap';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header.jsx';
import Sidebar from '../components/Sidebar.jsx';
import StatCard from '../components/StatCard.jsx';
import RoomCard from '../components/RoomCard.jsx';
import MiniChart from '../components/MiniChart.jsx';
import CustomNotification from '../components/CustomNotification.jsx';

export default function Dashboard({ rooms }) {
    const navigate = useNavigate();
    const [showNotification, setShowNotification] = useState(false);
    const [notificationMessage, setNotificationMessage] = useState('');

    const stats = {
        total: rooms.length,
        occupied: rooms.filter(r => r.occupants.length > 0).length,
        available: rooms.filter(r => r.occupants.length === 0).length,
        maintenance: 0,
    };

    const handleAddPenghuni = () => {
        navigate('/penghuni');
        setNotificationMessage("✨ Siapkan data penghuni baru — klik tombol + Tambah Penghuni!");
        setShowNotification(true);
    };

    const handleDownloadLaporan = () => {
        setNotificationMessage("📥 Laporan bulanan sedang dipersiapkan — tunggu sebentar...");
        setShowNotification(true);

        // Simulasi proses download
        setTimeout(() => {
            setNotificationMessage("✅ Laporan bulanan berhasil diunduh — cek folder download Anda!");
            setShowNotification(true);
        }, 2000);
    };

    const handleViewNotifikasi = () => {
        navigate('/notifikasi');
        setNotificationMessage("🔔 Lihat semua peringatan kamar terbaru — jangan lewatkan update penting!");
        setShowNotification(true);
    };

    const handleViewAllRooms = () => {
        navigate('/kamar');
        setNotificationMessage("🏠 Semua kamar tersedia — kelola status dan penghuninya sekarang!");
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
                    {/* Welcome */}
                    <div className="mb-8">
                        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
                        <p className="text-gray-600">Selamat datang kembali, Admin!</p>
                    </div>

                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 fade-in">
                        <StatCard title="Total Kamar" value={stats.total} color="bg-blue-500" />
                        <StatCard title="Terisi" value={stats.occupied} color="bg-green-500" />
                        <StatCard title="Tersedia" value={stats.available} color="bg-indigo-500" />
                        <StatCard title="Perbaikan" value={stats.maintenance} color="bg-rose-500" />
                    </div>

                    {/* Quick Actions + Chart */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8 fade-in">
                        <div className="lg:col-span-2 space-y-6">
                            <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200">
                                <h2 className="font-semibold text-gray-800 mb-4">Ringkasan Kamar</h2>
                                <MiniChart stats={stats} />
                            </div>
                        </div>
                        <div className="space-y-4">
                            {/* Tambah Penghuni */}
                            <div
                                onClick={handleAddPenghuni}
                                className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow cursor-pointer group"
                            >
                                <div className="flex items-start space-x-3">
                                    <div className="w-10 h-10 rounded-lg bg-green-100 text-green-700 flex items-center justify-center">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h3 className="font-medium text-gray-900">Tambah Penghuni</h3>
                                        <p className="text-sm text-gray-600 mt-1">Daftarkan penghuni baru ke kamar</p>
                                    </div>
                                </div>
                            </div>

                            {/* Laporan Bulanan */}
                            <div
                                onClick={handleDownloadLaporan}
                                className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow cursor-pointer group"
                            >
                                <div className="flex items-start space-x-3">
                                    <div className="w-10 h-10 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h3 className="font-medium text-gray-900">Laporan Bulanan</h3>
                                        <p className="text-sm text-gray-600 mt-1">Unduh laporan status asrama</p>
                                    </div>
                                </div>
                            </div>

                            {/* Notifikasi */}
                            <div
                                onClick={handleViewNotifikasi}
                                className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow cursor-pointer group"
                            >
                                <div className="flex items-start space-x-3">
                                    <div className="w-10 h-10 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center">
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.64V5a2 2 0 10-4 0v.362C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
                                        </svg>
                                    </div>
                                    <div>
                                        <h3 className="font-medium text-gray-900">Notifikasi</h3>
                                        <p className="text-sm text-gray-600 mt-1">Lihat peringatan kamar</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Recent Rooms */}
                    <div className="fade-in">
                        <div className="flex justify-between items-center mb-4">
                            <h2 className="text-lg font-semibold text-gray-800">Kamar Terbaru</h2>
                            <button
                                onClick={handleViewAllRooms}
                                className="text-sm text-blue-600 hover:underline"
                            >
                                Lihat semua
                            </button>
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                            {rooms.slice(0, 6).map(room => (
                                <RoomCard key={room.id} room={room} />
                            ))}
                        </div>
                    </div>

                    {/* Footer */}
                    <div className="mt-12 text-center text-gray-500 text-sm pb-6">
                        © {new Date().getFullYear()} Asrama Monitor — Sistem Pengelolaan Asrama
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