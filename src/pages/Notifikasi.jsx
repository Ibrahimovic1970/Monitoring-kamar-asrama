import { useEffect } from 'react';
import gsap from 'gsap';
import Header from '../components/Header.jsx';
import Sidebar from '../components/Sidebar.jsx';

const mockNotifikasi = [
    { id: 1, judul: 'Kamar 103 Perlu Perbaikan', waktu: '2 jam lalu', status: 'unread' },
    { id: 2, judul: 'Penghuni Baru Daftar', waktu: '1 hari lalu', status: 'read' },
    { id: 3, judul: 'Kamar 105 Tersedia', waktu: '3 hari lalu', status: 'read' },
];

export default function Notifikasi() {
    useEffect(() => {
        gsap.from('.fade-in', {
            duration: 0.6,
            y: 20,
            opacity: 1,
            stagger: 0.1,
            ease: 'power2.out',
        });
    }, []);

    const markAsRead = (id) => {
        alert(`Notifikasi ID ${id} telah dibaca.`);
    };

    return (
        <div className="flex flex-col w-full">
            <Header />
            <div className="flex flex-1 overflow-hidden">
                <Sidebar />
                <main className="flex-1 p-6 overflow-y-auto bg-white">
                    <h1 className="text-2xl font-bold text-gray-900 mb-2">Notifikasi</h1>
                    <p className="text-gray-600 mb-6">Lihat semua peringatan dan update sistem.</p>

                    <div className="space-y-4 fade-in">
                        {mockNotifikasi.map(notif => (
                            <div
                                key={notif.id}
                                className={`p-4 rounded-xl border ${notif.status === 'unread'
                                        ? 'bg-blue-50 border-blue-200'
                                        : 'bg-white border-gray-200'
                                    }`}
                            >
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h3 className="font-medium text-gray-900">{notif.judul}</h3>
                                        <p className="text-sm text-gray-500 mt-1">{notif.waktu}</p>
                                    </div>
                                    {notif.status === 'unread' && (
                                        <button
                                            onClick={() => markAsRead(notif.id)}
                                            className="text-xs text-blue-600 hover:underline"
                                        >
                                            Tandai sudah dibaca
                                        </button>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </main>
            </div>
        </div>
    );
};