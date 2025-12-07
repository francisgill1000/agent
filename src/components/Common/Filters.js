import { leadStatusClass } from "@/lib/utils";

export default function Filters({
    filters = [],
    active,
    onChange,
    className = ""
}) {
    return (
        <div className={`flex gap-2 py-3 ${className} overflow-auto`}>
            {[{ id: null, name: "All" }, ...filters].map((filter, index) => {
                // Determine if this filter is active
                const isActive = active === filter.id;
                const bgClass = isActive ? leadStatusClass[active]?.bg || "bg-brand-400 " : "bg-gray-500/40";
                const textClass = isActive ? leadStatusClass[active]?.text || "text-black" : "bg-gray-500/40";
                return (
                    <button
                        key={index}
                        onClick={() => onChange(filter.id)}
                        className={`flex h-9 shrink-0 items-center justify-center gap-x-2 px-4 rounded-full ${bgClass} ${textClass}`}
                    >
                        <p className="text-sm font-medium leading-normal">
                            {filter.name}
                        </p>
                    </button>
                );
            })}
        </div>
    );
}
