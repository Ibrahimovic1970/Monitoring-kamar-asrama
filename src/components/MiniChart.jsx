import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function MiniChart({ stats }) {
    const barsRef = useRef([]);

    useEffect(() => {
        barsRef.current.forEach((bar, i) => {
            gsap.fromTo(
                bar,
                { height: 0 },
                {
                    height: `${(stats[Object.keys(stats)[i]] / stats.total) * 100}%`,
                    duration: 1,
                    delay: 0.2 * i,
                    ease: 'power2.out',
                }
            );
        });
    }, [stats]);

    const items = [
        { label: 'Terisi', key: 'occupied', color: 'bg-green-500' },
        { label: 'Tersedia', key: 'available', color: 'bg-indigo-500' },
        { label: 'Perbaikan', key: 'maintenance', color: 'bg-rose-500' },
    ];

    return (
        <div>
            <div className="flex space-x-6 mb-4">
                {items.map((item, i) => (
                    <div key={item.key} className="flex-1">
                        <div className="text-center mb-2">
                            <p className="text-sm font-medium text-gray-700">{item.label}</p>
                            <p className="text-lg font-bold text-gray-900">{stats[item.key]}</p>
                        </div>
                        <div className="h-32 bg-gray-100 rounded-lg relative flex items-end justify-center">
                            <div
                                ref={(el) => (barsRef.current[i] = el)}
                                className={`w-12 ${item.color} rounded-t-lg`}
                                style={{ height: '0%' }}
                            ></div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}