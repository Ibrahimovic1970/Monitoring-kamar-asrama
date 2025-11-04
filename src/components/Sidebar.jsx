import { useState } from 'react';
import { FaHome, FaDoorOpen, FaUser, FaCalendarCheck, FaChartLine, FaBell, FaCogs } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

export default function Sidebar() {
    const [activeMenu, setActiveMenu] = useState('/');
    const navigate = useNavigate();

    const menuItems = [
        { name: 'Dashboard', icon: <FaHome />, key: '/', path: '/' },
        { name: 'Kamar', icon: <FaDoorOpen />, key: '/kamar', path: '/kamar' },
        { name: 'Penghuni', icon: <FaUser />, key: '/penghuni', path: '/penghuni' },
        { name: 'Kehadiran', icon: <FaCalendarCheck />, key: '/kehadiran', path: '/kehadiran' },
        { name: 'Laporan', icon: <FaChartLine />, key: '/laporan', path: '/laporan' },
        { name: 'Notifikasi', icon: <FaBell />, key: '/notifikasi', path: '/notifikasi' },
        { name: 'Pengaturan', icon: <FaCogs />, key: '/pengaturan', path: '/pengaturan' },
    ];

    return (
        <aside className="w-64 bg-gradient-to-b from-violet-600 to-indigo-800 text-white h-full flex flex-col">
            {/* Logo Area */}
            <div className="p-5 border-b border-violet-500">
                <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-lg bg-white/20 backdrop-blur-sm flex items-center justify-center">
                        <div className="w-6 h-6 bg-white rounded-sm"></div>
                    </div>
                    <span className="font-bold text-lg">Asrama Monitor</span>
                </div>
            </div>

            {/* Menu */}
            <nav className="flex-1 py-6 px-4 space-y-2">
                {menuItems.map((item) => (
                    <button
                        key={item.key}
                        onClick={() => {
                            setActiveMenu(item.key);
                            navigate(item.path);
                        }}
                        className={`flex items-center w-full px-4 py-3 rounded-xl text-left transition-all ${activeMenu === item.key
                                ? 'bg-white/20 backdrop-blur-sm text-white font-medium'
                                : 'hover:bg-white/10'
                            }`}
                    >
                        <span className="mr-3 text-lg">{item.icon}</span>
                        <span>{item.name}</span>
                    </button>
                ))}
            </nav>

            {/* Admin Profile */}
            <div className="p-5 border-t border-violet-500">
                <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 rounded-full bg-blue-400 flex items-center justify-center text-white font-bold">
                        A
                    </div>
                    <div>
                        <p className="font-medium">Admin</p>
                        <p className="text-xs opacity-80">admin@asrama.id</p>
                    </div>
                </div>
            </div>
        </aside>
    );
}