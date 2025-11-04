import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function StatCard({ title, value, color }) {
    const valueRef = useRef(null);

    useEffect(() => {
        if (valueRef.current) {
            gsap.fromTo(
                valueRef.current,
                { opacity: 0, y: 10 },
                { opacity: 1, y: 0, duration: 1, ease: 'power2.out' }
            );
            gsap.fromTo(
                valueRef.current,
                { innerText: 0 },
                {
                    innerText: value,
                    duration: 2,
                    ease: 'power1.out',
                    onUpdate: function () {
                        valueRef.current.textContent = Math.round(this.targets()[0].innerText);
                    },
                }
            );
        }
    }, [value]);

    return (
        <div className="bg-white p-5 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-gray-600 text-sm">{title}</p>
                    <p ref={valueRef} className="text-2xl font-bold mt-1 text-gray-900">
                        0
                    </p>
                </div>
                <div className={`w-12 h-12 rounded-lg ${color} flex items-center justify-center`}>
                    <span className="text-white text-xl font-bold">{value > 99 ? '∞' : ''}</span>
                </div>
            </div>
        </div>
    );
}