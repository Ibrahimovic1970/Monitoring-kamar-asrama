import { FaBell, FaUserCircle } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';

export default function Header() {
    const navigate = useNavigate();

    return (
        <header className="bg-white shadow-md border-b border-gray-200 px-6 py-4 flex justify-between items-center">
            <h1 className="text-xl font-bold text-gray-800 cursor-pointer" onClick={() => navigate('/')}>
                Asrama Monitor
            </h1>
            <div className="flex items-center space-x-5">
                <button className="relative p-2 text-gray-600 hover:text-gray-900 rounded-full hover:bg-gray-100">
                    <FaBell className="h-5 w-5" />
                    <span className="absolute top-1 right-1 h-3 w-3 bg-red-500 rounded-full"></span>
                </button>
                <div className="flex items-center space-x-2">
                    <FaUserCircle className="h-8 w-8 text-gray-700" />
                    <span className="text-sm font-medium text-gray-800">Admin</span>
                </div>
            </div>
        </header>
    );
}