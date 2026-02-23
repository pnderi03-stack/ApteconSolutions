'use client';

import { useState, useEffect } from 'react';

export default function DarkModeToggle() {
    const [darkMode, setDarkMode] = useState(false);

    useEffect(() => {
        // Initialize dark mode based on local storage or default
        const isDark = localStorage.getItem('darkMode') === 'true';
        setDarkMode(isDark);
        const root = document.documentElement;
        if (isDark) {
            root.classList.add('dark');
        } else {
            root.classList.remove('dark');
        }
    }, []);

    const toggleDarkMode = () => {
        setDarkMode((prev) => {
            const newDarkMode = !prev;
            localStorage.setItem('darkMode', newDarkMode.toString());
            const root = document.documentElement;
            if (newDarkMode) {
                root.classList.add('dark');
            } else {
                root.classList.remove('dark');
            }
            return newDarkMode;
        });
    };

    return (
        <button
            className="hover:underline text-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
            onClick={toggleDarkMode}
        >
            {darkMode ? 'Light Mode' : 'Dark Mode'}
        </button>
    );
}