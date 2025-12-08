"use client";

import DropDown from "@/components/ui/DropDown";
import {
    User,
    MapPin,
    Calendar,
    UploadCloud,
} from "lucide-react";
import { useEffect, useState } from "react";

import axios from "@/lib/axios";
import { sources } from "@/lib/dropdowns";
import useUser from "@/hooks/useUser";
import { useRouter } from "next/navigation";

let defaultPayload = {
    customer_id: "",
    agent_id: "",
    source: "Facebook",
    status: "New",
    notes: "",
    attachments: [],
    lat: null,
    lon: null,
    address: "Fetching location..."
};

export default function RecordAttendance() {

    const router = useRouter();

    const [attachments, setAttachments] = useState([]);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    const [customers, setCustomers] = useState([]);
    const [form, setForm] = useState(defaultPayload);

    const fetchLocation = () => {
        if (!navigator.geolocation) {
            alert("Geolocation is not supported by your browser");
            return;
        }

        navigator.geolocation.getCurrentPosition(
            async (position) => {
                const lat = position.coords.latitude;
                const lon = position.coords.longitude;

                const { data } = await axios.get(`location`, {
                    params: { lat, lon }
                });

                console.log(data);

                setForm((prev) => ({ ...prev, ...data }));

            },
            (error) => {
                console.error("Error getting location:", error);
                alert("Unable to get your location");
            },
            { enableHighAccuracy: true }
        );
    };


    useEffect(() => {
        fetchLocation();
    }, []);


    const fetchDropdowns = async () => {
        try {

            let customers = await axios.get(`user-list`, {
                params: { user_type: "customer" }
            });

            setCustomers(customers.data);

        } catch (error) {
            setError((error?.response?.data?.message));
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchDropdowns();
    }, []);

    const handleChange = (field, value) => {
        console.log(field, value);
        setForm((prev) => ({ ...prev, [field]: value }));
    };

    const handleFileUpload = (e) => {
        let files = Array.from(e.target.files);

        // Limit max 5 files
        if (attachments.length + files.length > 5) {
            alert("You can upload max 5 files.");
            return;
        }

        const readers = files.map((file) => {
            return new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.onload = () =>
                    resolve({
                        name: file.name,
                        type: file.type,
                        preview: reader.result, // base64
                    });
                reader.onerror = reject;
                reader.readAsDataURL(file);
            });
        });

        Promise.all(readers).then((results) => {
            const updated = [...attachments, ...results];
            setAttachments(updated);
            handleChange("attachments", updated.map((f) => f.preview)); // only base64 for backend
        });
    };

    const removeAttachment = (index) => {
        const updated = attachments.filter((_, i) => i !== index);
        setAttachments(updated);
        handleChange("attachments", updated.map((f) => f.preview));
    };

    const onSubmit = async () => {
        setError(null);
        setLoading(true);
        try {

            await axios.post(`leads`, form);

            await new Promise(resolve => setTimeout(resolve, 2000));

            // inform to parent component
            console.log({ title: `Lead`, description: `Lead Save successfully` });

            router.push(`/leads`)

        } catch (error) {
            console.log(error);

            setError((error?.response?.data?.message));
        } finally {
            setLoading(false);
        }
    };

    if (loading) return;

    return (
        <div className="flex-grow space-y-6 overflow-y-auto">


            {/* <div className="bg-primary p-5 rounded-2xl space-y-5">
                <div className="flex items-start gap-4">
                    <Calendar className="text-brand-400 h-5 w-5 shrink-0" />
                    <div className="space-y-0.5">
                        <p className="text-sm text-muted-foreground">Date & Time</p>
                        <p className="font-semibold leading-tight">
                            Oct 26, 2023 • 09:41 AM
                        </p>
                    </div>
                </div>
            </div> */}

            <div className="bg-primary p-5 rounded-2xl space-y-5">
                <div className="flex items-start gap-4">
                    <MapPin className="text-brand-400 h-5 w-5 shrink-0" />
                    <div>
                        {form?.address}
                    </div>
                </div>
            </div>

            <div className="bg-primary px-2 py-5 rounded-2xl space-y-5">
                <DropDown
                    items={customers}
                    value={form.customer_id}
                    onChange={(e) => handleChange("customer_id", e)}
                    placeholder="Select Customer"
                />
            </div>

            <div className="bg-primary px-4 py-6 rounded-2xl space-y-5">

                <div className="flex flex-wrap gap-3">
                    {sources.map((filter, index) => (
                        <button
                            key={index}
                            onClick={() => handleChange("source", filter.id)}
                            className={`flex h-10 items-center justify-center px-5 rounded-full transition-all
                    ${form.source === filter.id
                                    ? "bg-brand-400 text-black font-medium"
                                    : "bg-gray-100/50 text-gray-500 dark:bg-white/5 dark:text-gray-300"
                                }
                `}
                        >
                            <span className="text-sm font-medium">{filter.name}</span>
                        </button>
                    ))}
                </div>

            </div>

            <div className="bg-primary p-5 rounded-2xl space-y-5">
                <textarea
                    onChange={(e) => handleChange("notes", e.target.value)}
                    rows="4"
                    placeholder="Add any relevant details..."
                    className="w-full p-4 bg-primary border rounded-lg text-text-primary-light dark:text-text-primary-dark placeholder-text-secondary-light dark:placeholder-text-secondary-dark focus:ring-brand-400 focus:border-brand-400"
                ></textarea>
            </div>

            <div className="bg-primary p-5 rounded-2xl space-y-5">
                <div className="flex items-center justify-center w-full">
                    <label
                        htmlFor="dropzone-file"
                        className="flex flex-col items-center justify-center w-full h-32 rounded-lg cursor-pointer bg-primary hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                    >
                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                            <UploadCloud className="text-brand-400 w-10 h-10 mb-2" />

                            <p className="mb-2 text-sm text-text-secondary-light dark:text-text-secondary-dark">
                                <span className="font-semibold text-brand-400">
                                    Click to upload
                                </span>{" "}
                                or drag and drop
                            </p>

                            <p className="text-xs text-text-secondary-light dark:text-text-secondary-dark">
                                Photo or Document (MAX. 5MB)
                            </p>
                        </div>

                        <input
                            id="dropzone-file"
                            type="file"
                            className="hidden"
                            multiple
                            accept="image/*,application/pdf"
                            onChange={handleFileUpload}
                        />
                    </label>
                </div>
            </div>

            {attachments.length > 0 && (
                <div className="bg-primary p-5 rounded-2xl space-y-5">
                    <div className="grid grid-cols-3 gap-4">
                        {attachments.map((file, index) => (
                            <div
                                key={index}
                                className="relative bg-primary p-3 rounded-lg border flex items-center justify-center"
                            >
                                {/* If image */}
                                {file.type.startsWith("image/") && (
                                    <img
                                        src={file.preview}
                                        className="w-20 h-20 object-cover rounded-md"
                                    />
                                )}

                                {/* If PDF */}
                                {file.type === "application/pdf" && (
                                    <div className="text-center">
                                        <p className="text-xs font-semibold">PDF</p>
                                        <span className="text-xs">{file.name}</span>
                                    </div>
                                )}

                                {/* Remove Button */}
                                <button
                                    onClick={() => removeAttachment(index)}
                                    className="absolute -top-2 -right-2 bg-red-500 text-white w-6 h-6 rounded-full flex items-center justify-center"
                                >
                                    ✕
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            )}

            {error && (
                <div className="mb-4 p-3 border border-red-500  text-red-700 rounded-lg" role="alert">
                    {error}
                </div>
            )}

            <div className="space-y-5  rounded-xl mb-15">
                <div className="w-full space-y-1">
                    <button onClick={onSubmit} disabled={loading} className="w-full bg-brand-400 text-black font-bold p-3 rounded-full">
                        {loading ? "Saving..." : `Save`}
                    </button>
                </div>
            </div>
        </div>
    );
}
