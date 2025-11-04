import { useRef, useEffect } from 'react';
import gsap from 'gsap';
import StatusBadge from './StatusBadge.jsx';

export default function RoomCard({ room }) {
    const cardRef = useRef(null);

    useEffect(() => {
        gsap.set(cardRef.current, { scale: 0.97, opacity: 0 });
        gsap.to(cardRef.current, {
            scale: 1,
            opacity: 1,
            duration: 0.5,
            ease: 'back.out(1.4)',
        });
    }, []);

    const occupancy = room.occupants.length;
    const capacity = room.capacity;

    return (
        <div
            ref={cardRef}
            className="bg-white rounded-xl shadow-sm p-5 border border-gray-200 hover:shadow-md transition-all duration-300 cursor-pointer group"
        >
            <div className="flex justify-between items-start mb-3">
                <h3 className="text-lg font-semibold text-gray-800">{room.id}</h3>
                <StatusBadge status={room.status} />
            </div>
            <p className="text-gray-600 text-sm">
                {occupancy > 0 ? (
                    <span>
                        {occupancy} dari {capacity} orang
                    </span>
                ) : (
                    <span className="text-gray-400">Kosong</span>
                )}
            </p>
            {occupancy > 0 && (
                <div className="mt-2 pt-2 border-t border-gray-100">
                    <ul className="space-y-1">
                        {room.occupants.slice(0, 2).map((name, i) => (
                            <li key={i} className="text-xs text-gray-700">• {name}</li>
                        ))}
                        {room.occupants.length > 2 && (
                            <li className="text-xs text-gray-500">+ {room.occupants.length - 2} lainnya</li>
                        )}
                    </ul>
                </div>
            )}
        </div>
    );
}