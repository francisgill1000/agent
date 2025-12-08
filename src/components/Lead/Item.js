"use client";

import { useState, useRef, useEffect } from "react";
import { leadStatusClass } from "@/lib/utils";
import { MenuActions } from "@/components/Common/MenuActions";

export default function LeadItem({ item, onEdit, onDelete }) {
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
        <div className={`${leadStatusClass[item?.status].border} bg-primary p-1 rounded-xl overflow-hidden border-l-4 transition-all`}
            onClick={() => setOpen(!open)}
            style={{ borderColor: leadStatusClass[item?.status]?.border }}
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
                        <p className="text-base font-medium">{item?.customer?.name}</p>
                        <p className="text-sm text-gray-500">{item?.status}</p>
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
                            <p><strong>Phone:</strong> {item?.customer?.phone ?? "N/A"}</p>
                        </div>

                        <div className="flex items-center gap-3">
                            <span className="material-symbols-outlined text-brand-400">mail</span>
                            <p><strong>Email:</strong> {item?.customer?.email ?? "N/A"}</p>
                        </div>

                        {/* <div className="flex items-center gap-3">
                            <span className="material-symbols-outlined text-brand-400">calendar_month</span>
                            <p><strong>Created:</strong> {item?.created_at}</p>
                        </div> */}

                        <div className="flex items-center gap-3">
                            <span className="material-symbols-outlined text-brand-400">notes</span>
                            <p><strong>Notes:</strong> {item?.notes ?? "No notes available"}</p>
                        </div>

                        <div className="flex items-center gap-3">
                            <span className="material-symbols-outlined text-brand-400">share</span>
                            <p><strong>Source:</strong> {item?.source ?? "N/A"}</p>
                        </div>

                        <div className="flex items-center gap-3">
                            <span className="material-symbols-outlined text-brand-400">place</span>
                            <p>{item?.address ?? "N/A"}</p>
                        </div>


                        <div className="flex items-start gap-3 col-span-1 sm:col-span-2">
                            <span className="material-symbols-outlined text-brand-400">attach_file</span>

                            <div className="flex flex-wrap gap-2">

                                {Array.isArray(item?.attachments) && item.attachments.length > 0 ? (
                                    item.attachments.map((url, index) => {

                                        // Extract filename from URL
                                        const fileName = url.split("/").pop();

                                        // Detect file extension
                                        const ext = fileName.split(".").pop().toLowerCase();

                                        // Select icon based on extension
                                        const icon = ext === "pdf"
                                            ? "picture_as_pdf"
                                            : ["jpg", "jpeg", "png", "gif", "webp"].includes(ext)
                                                ? "image"
                                                : ["doc", "docx"].includes(ext)
                                                    ? "description"
                                                    : "insert_drive_file";

                                        // Random color per file pill (optional)
                                        const colors = ["#4ECDC4", "#FF6B6B", "#FFD93D", "#1A8FE3"];
                                        const color = colors[index % colors.length];

                                        return (
                                            <a
                                                key={index}
                                                href={url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="flex items-center gap-2 px-3 py-1.5 rounded-lg 
                       bg-white/5 border border-white/10 hover:bg-white/10 
                       transition group"
                                                style={{ borderLeft: `4px solid ${color}` }}
                                            >
                                                <span className="material-symbols-outlined text-sm group-hover:scale-110 transition">
                                                    {icon}
                                                </span>

                                                <span className="text-xs truncate max-w-[150px]" title={fileName}>
                                                    {fileName}
                                                </span>
                                            </a>
                                        );
                                    })
                                ) : (
                                    <p className="text-gray-400">No attachments</p>
                                )}

                            </div>
                        </div>


                    </div>

                    {/* Bottom Divider */}
                    <div className="w-full h-px bg-gradient-to-r from-brand-400/20 via-brand-400 to-brand-400/20"></div>
                </div>
            </div>
        </div>
    );
}
