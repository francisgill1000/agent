import { MoreVertical, PencilIcon, TrashIcon } from "lucide-react";
import { useEffect, useRef, useState } from "react";

export function MenuActions({ onEdit, onDelete }) {
    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);

    const toggleMenu = () => setIsOpen(prev => !prev);

    const handleEdit = () => {
        onEdit?.();  // 👈 call parent callback
        setIsOpen(false);
    };

    const handleDelete = () => {
        onDelete?.(); // 👈 call parent callback
        setIsOpen(false);
    };

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    return (
        <div className="relative inline-block text-left" ref={dropdownRef}>

            <button
                type="button"
                onClick={toggleMenu}
                aria-expanded={isOpen}
                aria-label="More options"
                className="p-1 rounded-full text-gray-400 hover:text-gray-600"
            >
                <MoreVertical className="h-5 w-5" />
            </button>

            {isOpen && (
                <div
                    className="absolute right-0 z-10 mt-2 w-40 rounded-lg shadow-xl text-black bg-brand-400"
                >
                    <button
                        onClick={handleEdit}
                        className="flex items-center w-full px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700"
                    >
                        <PencilIcon className="mr-3 h-4 w-4" /> Edit
                    </button>

                    <button
                        onClick={handleDelete}
                        className="flex items-center w-full px-4 py-2 text-sm hover:bg-gray-100 dark:hover:bg-gray-700"
                    >
                        <TrashIcon className="mr-3 h-4 w-4" /> Delete
                    </button>
                </div>
            )}
        </div>
    );
}