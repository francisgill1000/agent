"use client";

import { useState, useRef, useEffect } from "react";
import { leadStatusClass, timeAgo } from "@/lib/utils";
import { MenuActions } from "@/components/Common/MenuActions";
import { cities } from "@/lib/dropdowns";

export default function ClientItem({ item, onEdit, onDelete }) {
    const [open, setOpen] = useState(false);
    const contentRef = useRef(null);

    const [height, setHeight] = useState("0px");

    // Smooth height animation
    useEffect(() => {
        if (open) {
            setHeight(`${contentRef.current.scrollHeight}px`);
        } else {
            setHeight("0px");
        }
    }, [open]);

    return (
        <div className={`rounded-xl bg-primary overflow-hidden border-l-4 transition-all`}
            onClick={() => setOpen(!open)}
        >
            {/* Row Header */}
            <div className="flex cursor-pointer items-center p-3 justify-between gap-4">
                <div className="flex items-center gap-4">
                    <img
                        className="h-10 w-10 rounded-full"
                        src="https://ui-avatars.com/api/?name=User&background=00ffcc&color=000"
                        alt="Avatar"
                    />

                    <div className="flex flex-col">
                        <p className="text-base font-medium">{item?.name}</p>
                        <p className="text-sm text-gray-500">{item?.phone}</p>
                    </div>
                </div>

                <div onClick={(e) => e.stopPropagation()}>
                    <MenuActions onEdit={() => onEdit(item)} onDelete={() => onDelete(item)} />
                </div>
            </div>


            {/* Accordion Section */}
            <div
                ref={contentRef}
                style={{
                    height,
                    transition: "height 0.35s cubic-bezier(0.4, 0, 0.2, 1)",
                }}
                className="px-5 overflow-hidden"
            >
                <div className="p-5 rounded-xl bg-[#1a1a1c]  mt-2 
                   space-y-4 animate-fadeIn">

                    {/* Gradient Divider */}
                    <div className="w-full h-px bg-gradient-to-r from-brand-400/20 via-brand-400 to-brand-400/20"></div>

                    {/* Info Grid */}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-5 text-sm text-gray-200">

                        <div className="flex items-center gap-3">
                            <span className="material-symbols-outlined text-brand-400">call</span>
                            <p>P: {item?.phone ?? "N/A"}</p>
                        </div>

                        <div className="flex items-center gap-3">
                            <span className="material-symbols-outlined text-brand-400">call</span>
                            <p>W: {item?.whatsapp ?? "N/A"}</p>
                        </div>

                        <div className="flex items-center gap-3">
                            <span className="material-symbols-outlined text-brand-400">mail</span>
                            <p>E: {item?.email ?? "N/A"}</p>
                        </div>

                        <div className="flex items-center gap-3">
                            <span className="material-symbols-outlined text-brand-400">place</span>
                            <p>{cities.find(e => e.id == item?.city)?.name ?? "N/A"}, {item?.country ?? "N/A"}</p>
                        </div>

                        <div className="flex items-center gap-3">
                            <span className="material-symbols-outlined text-brand-400">calendar_month</span>
                            <p><strong>Created At:</strong> {timeAgo(item.created_at)}</p>
                        </div>

                    </div>

                    {/* Bottom Divider */}
                    <div className="w-full h-px bg-gradient-to-r from-brand-400/20 via-brand-400 to-brand-400/20"></div>
                </div>
            </div>
        </div>
    );
}
