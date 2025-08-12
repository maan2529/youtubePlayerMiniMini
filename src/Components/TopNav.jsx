import React from "react";
import { FaBars, FaSearch, FaVideo, FaBell } from "react-icons/fa";

export default function TopNav({ onMenuClick }) {
    return (
        <header className="fixed top-0 left-0 right-0 bg-white border-b border-gray-200/50 h-15 flex items-center justify-between px-4 md:px-6 z-40 mb-16">
            {/* Left Section */}
            <div className="flex items-center space-x-4">
                <button
                    className="text-xl p-2 rounded-full hover:bg-gray-100"
                    onClick={onMenuClick}
                >
                    <FaBars />
                </button>
                <div className="flex items-center space-x-1 cursor-pointer">
                    <img
                        src="/logo.png"
                        alt="Logo"
                        className="h-5"
                    />
                    <span className="font-bold text-lg hidden sm:inline">MyTube</span>
                </div>
            </div>

            {/* Center Section (Search) */}
            <div className="flex-1 flex justify-center px-4">
                <div className="hidden sm:flex w-full max-w-xl">
                    <input
                        type="text"
                        placeholder="Search"
                        className="flex-1 border border-gray-300 rounded-l-full px-4 py-1 text-sm focus:outline-none focus:border-blue-500"
                    />
                    <button className="bg-gray-100 border border-gray-300 rounded-r-full px-4 flex items-center justify-center hover:bg-gray-200">
                        <FaSearch className="text-gray-600" />
                    </button>
                </div>
                <button className="sm:hidden p-2 rounded-full hover:bg-gray-100">
                    <FaSearch />
                </button>
            </div>

            {/* Right Section */}
            <div className="flex items-center space-x-4">
                <button className="p-2 rounded-full hover:bg-gray-100">
                    <FaVideo />
                </button>
                <button className="p-2 rounded-full hover:bg-gray-100 relative">
                    <FaBell />
                    <span className="absolute top-1 right-1 bg-red-600 text-white text-xs px-1 rounded-full">
                        3
                    </span>
                </button>
                <img
                    src="https://via.placeholder.com/32"
                    alt="User Avatar"
                    className="w-8 h-8 rounded-full cursor-pointer"
                />
            </div>
        </header>
    );
}
