import { useEffect, useState } from 'react';
import gsap from 'gsap';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Dashboard from './pages/Dashboard.jsx';
import Kamar from './pages/Kamar.jsx';
import Penghuni from './pages/Penghuni.jsx';
import Kehadiran from './pages/Kehadiran.jsx';
import Laporan from './pages/Laporan.jsx';
import Notifikasi from './pages/Notifikasi.jsx';
import Pengaturan from './pages/Pengaturan.jsx';

export default function App() {
  // State global: kamar dengan struktur objek
  const [rooms, setRooms] = useState([
    {
      id: "Kamar A",
      capacity: 6,
      occupants: ["Budi Santoso"],
      status: "occupied"
    },
    {
      id: "Kamar B",
      capacity: 6,
      occupants: [],
      status: "available"
    },
    {
      id: "Kamar C",
      capacity: 6,
      occupants: [],
      status: "available"
    },
    {
      id: "Kamar D",
      capacity: 6,
      occupants: ["Siti Rahayu", "Agus Firmansyah"],
      status: "occupied"
    }
  ]);

  const addPenghuniToRoom = (nama, kamarId) => {
    setRooms(prev => {
      const existingRoom = prev.find(r => r.id === kamarId);

      if (existingRoom) {
        // Cek kapasitas
        if (existingRoom.occupants.length >= existingRoom.capacity) {
          alert(`Kamar ${kamarId} sudah penuh! Maksimal ${existingRoom.capacity} orang.`);
          return prev;
        }

        // Tambah penghuni
        return prev.map(room => {
          if (room.id === kamarId) {
            const newOccupants = [...room.occupants, nama];
            return {
              ...room,
              occupants: newOccupants,
              status: newOccupants.length > 0 ? "occupied" : "available"
            };
          }
          return room;
        });
      } else {
        // Buat kamar baru
        const newRoom = {
          id: kamarId,
          capacity: 6,
          occupants: [nama],
          status: "occupied"
        };
        return [...prev, newRoom];
      }
    });
  };

  useEffect(() => {
    gsap.from('.app-container', {
      duration: 0.8,
      y: 20,
      opacity: 1,
      ease: 'power2.out',
    });
  }, []);

  return (
    <BrowserRouter>
      <div className="flex h-screen bg-gray-50 app-container">
        <Routes>
          <Route path="/" element={<Dashboard rooms={rooms} />} />
          <Route path="/kamar" element={<Kamar rooms={rooms} />} />
          <Route path="/penghuni" element={<Penghuni rooms={rooms} addPenghuniToRoom={addPenghuniToRoom} />} />
          <Route path="/kehadiran" element={<Kehadiran />} />
          <Route path="/laporan" element={<Laporan />} />
          <Route path="/notifikasi" element={<Notifikasi />} />
          <Route path="/pengaturan" element={<Pengaturan />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}