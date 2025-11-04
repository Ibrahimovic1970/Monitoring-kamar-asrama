import { FaCheck, FaExclamationTriangle, FaUser } from 'react-icons/fa';

export default function StatusBadge({ status }) {
    const config = {
        available: {
            label: 'Tersedia',
            icon: <FaCheck className="h-4 w-4" />,
            className: 'bg-green-100 text-green-800 border-green-300',
        },
        occupied: {
            label: 'Terisi',
            icon: <FaUser className="h-4 w-4" />,
            className: 'bg-blue-100 text-blue-800 border-blue-300',
        },
        maintenance: {
            label: 'Perbaikan',
            icon: <FaExclamationTriangle className="h-4 w-4" />,
            className: 'bg-red-100 text-red-800 border-red-300',
        },
    };

    const { label, icon, className } = config[status] || config.maintenance;

    return (
        <span
            className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium ${className} border`}
        >
            {icon}
            <span className="ml-1">{label}</span>
        </span>
    );
}