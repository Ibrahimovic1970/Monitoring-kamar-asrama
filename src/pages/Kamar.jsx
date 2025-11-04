import { useEffect, useState } from 'react';
import gsap from 'gsap';
import Header from '../components/Header.jsx';
import Sidebar from '../components/Sidebar.jsx';
import RoomCard from '../components/RoomCard.jsx';
import CustomNotification from '../components/CustomNotification.jsx';

export default function Kamar({ rooms }) {
    const [showNotification, setShowNotification] = useState(false);
    const [notificationMessage, setNotificationMessage] = useState('');

    const handleRoomClick = (roomId) => {
        // Kalimat premium & profesional
        const messages = [
            `✨ ${roomId} siap dikelola — tambahkan penghuni baru!`,
            `🎯 ${roomId} dipilih — kelola status dan penghuninya sekarang.`,
            `🚀 ${roomId} aktif — mulai pantau kehadiran penghuninya.`
        ];
        const randomMessage = messages[Math.floor(Math.random() * messages.length)];

        setNotificationMessage(randomMessage);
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
                    <h1 className="text-2xl font-bold text-gray-900 mb-2">Daftar Kamar</h1>
                    <p className="text-gray-600 mb-6">Kelola semua kamar asrama di sini.</p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 fade-in">
                        {rooms.map(room => (
                            <div
                                key={room.id}
                                onClick={() => handleRoomClick(room.id)}
                                className="cursor-pointer"
                            >
                                <RoomCard room={room} />
                            </div>
                        ))}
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