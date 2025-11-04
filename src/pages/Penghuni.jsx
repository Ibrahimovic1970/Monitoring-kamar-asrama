import { useEffect, useState } from 'react';
import gsap from 'gsap';
import Header from '../components/Header.jsx';
import Sidebar from '../components/Sidebar.jsx';
import CustomNotification from '../components/CustomNotification.jsx';

export default function Penghuni({ rooms, addPenghuniToRoom }) {
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({
        nama: '',
        kamar: '', // sekarang string
        status: 'Aktif'
    });
    const [error, setError] = useState('');
    const [showNotification, setShowNotification] = useState(false);
    const [notificationMessage, setNotificationMessage] = useState('');

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (name === 'kamar') setError(''); // Reset error saat ketik
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Validasi: pastikan nama diisi
        if (!formData.nama.trim()) {
            setError("Nama penghuni wajib diisi");
            return;
        }

        // Validasi: pastikan kamar diisi
        if (!formData.kamar.trim()) {
            setError("Nama kamar wajib diisi");
            return;
        }

        const kamarId = formData.kamar.trim();
        const selectedRoom = rooms.find(r => r.id === kamarId);

        if (selectedRoom) {
            // Cek kapasitas
            if (selectedRoom.occupants.length >= selectedRoom.capacity) {
                setError(`Kamar "${kamarId}" sudah penuh! Maksimal ${selectedRoom.capacity} orang.`);
                return;
            }

            // Simpan data
            addPenghuniToRoom(formData.nama, kamarId);

            // Notifikasi premium
            setNotificationMessage(`🎉 Penghuni ${formData.nama} berhasil ditambahkan ke ${kamarId} — selamat datang!`);
            setShowNotification(true);
        } else {
            // Buat kamar baru
            addPenghuniToRoom(formData.nama, kamarId);

            // Notifikasi premium
            setNotificationMessage(`✨ Kamar baru "${kamarId}" berhasil dibuat dan diisi oleh ${formData.nama} — selamat datang!`);
            setShowNotification(true);
        }

        // Reset form
        setFormData({ nama: '', kamar: '', status: 'Aktif' });
        setShowForm(false);
        setError('');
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
                    <div className="flex justify-between items-center mb-6">
                        <h1 className="text-2xl font-bold text-gray-900">Daftar Penghuni</h1>
                        <button
                            onClick={() => setShowForm(true)}
                            className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition-colors"
                        >
                            + Tambah Penghuni
                        </button>
                    </div>

                    <p className="text-gray-600 mb-6">Kelola data penghuni asrama.</p>

                    {showForm && (
                        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 mb-6 fade-in">
                            <h2 className="text-lg font-semibold text-gray-800 mb-4">Form Tambah Penghuni</h2>
                            <form onSubmit={handleSubmit}>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Nama</label>
                                        <input
                                            type="text"
                                            name="nama"
                                            value={formData.nama}
                                            onChange={handleInputChange}
                                            required
                                            placeholder="Contoh: Movic"
                                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700">Kamar</label>
                                        <input
                                            type="text"
                                            name="kamar"
                                            value={formData.kamar}
                                            onChange={handleInputChange}
                                            required
                                            placeholder="Contoh: Kamar A, Kamar B, dll"
                                            className={`mt-1 block w-full px-3 py-2 border ${error ? 'border-red-500' : 'border-gray-300'
                                                } rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500`}
                                        />
                                        {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
                                    </div>
                                </div>
                                <div className="mb-4">
                                    <label className="block text-sm font-medium text-gray-700">Status</label>
                                    <select
                                        name="status"
                                        value={formData.status}
                                        onChange={handleInputChange}
                                        className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                                    >
                                        <option value="Aktif">Aktif</option>
                                        <option value="Non-Aktif">Non-Aktif</option>
                                    </select>
                                </div>
                                <div className="flex justify-end space-x-3">
                                    <button
                                        type="button"
                                        onClick={() => setShowForm(false)}
                                        className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50"
                                    >
                                        Batal
                                    </button>
                                    <button
                                        type="submit"
                                        className="px-4 py-2 bg-blue-600 border border-transparent rounded-md text-sm font-medium text-white hover:bg-blue-700"
                                    >
                                        Simpan
                                    </button>
                                </div>
                            </form>
                        </div>
                    )}

                    {/* Daftar Penghuni */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 fade-in">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b border-gray-200">
                                    <th className="py-3 px-4 text-left text-sm font-medium text-gray-800">No</th>
                                    <th className="py-3 px-4 text-left text-sm font-medium text-gray-800">Nama</th>
                                    <th className="py-3 px-4 text-left text-sm font-medium text-gray-800">Kamar</th>
                                    <th className="py-3 px-4 text-left text-sm font-medium text-gray-800">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {rooms
                                    .flatMap(room =>
                                        room.occupants.map((occupant, index) => ({
                                            id: `${room.id}-${index}`,
                                            nama: occupant,
                                            kamar: room.id,
                                            status: 'Aktif'
                                        }))
                                    )
                                    .map((p, i) => (
                                        <tr key={p.id} className="border-b border-gray-100 hover:bg-gray-50">
                                            <td className="py-3 px-4 text-sm text-gray-700">{i + 1}</td>
                                            <td className="py-3 px-4 text-sm font-medium text-gray-900">{p.nama}</td>
                                            <td className="py-3 px-4 text-sm text-gray-700">{p.kamar}</td>
                                            <td className="py-3 px-4 text-sm">
                                                <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                                                    Aktif
                                                </span>
                                            </td>
                                        </tr>
                                    ))}
                            </tbody>
                        </table>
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