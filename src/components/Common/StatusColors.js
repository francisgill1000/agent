import { leadStatusClass } from "@/lib/utils";

export default function StatusColor({
    filters = [],
    active,
    onChange,
    className = ""
}) {
    return (
        <div className={`w-full flex flex-wrap gap-1 py-3 ${className}`}>
            {[...filters].map((filter, index) => {
                // Determine if this filter is active
                const bgClass = leadStatusClass[filter.id]?.bg || "bg-brand-400";
                const textClass = leadStatusClass[filter.id]?.text || "text-black";
                return (
                    <button
                        key={index}
                        onClick={() => onChange(filter.id)}
                        className={`flex h-5 items-center justify-center p-4 rounded-full m-1 ${bgClass} ${textClass}`}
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
