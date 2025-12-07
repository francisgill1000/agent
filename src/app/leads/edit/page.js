// @ts-nocheck
"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import DropDown from "@/components/ui/DropDown";
import axios from "@/lib/axios";
import { cities, countries } from "@/lib/dropdowns";
import { useRouter } from 'next/navigation';
import { ChevronLeft } from "lucide-react";

import { useSearchParams } from "next/navigation";


let defaultPayload = {
    name: "",
    email: "",
    phone: "971012345678",
    whatsapp: "971012345678",
    country: "AE",
    city: "AE_DXB",
};

let options = {
    endpoint: "users",
    user_type: "customer",
    page_title: "Client"
};

const Create = () => {
    const searchParams = useSearchParams();
    const id = searchParams.get("id"); // <-- GET ID HERE
    const [open, setOpen] = useState(false);
    const [globalError, setGlobalError] = useState(null);
    const [loading, setLoading] = useState(false);
    const [form, setForm] = useState(defaultPayload);

    const handleChange = (f, v) => setForm((prev) => ({ ...prev, [f]: v }));;

    useEffect(() => {
        let trimmed = form.name.replaceAll(" ", "");
        setForm((prev) => ({ ...prev, ['email']: trimmed == '' ? '' : trimmed + "@gmail.com" }));
    }, [form.name]);

    const router = useRouter();

    const getInfo = async () => {
        setGlobalError(null);
        setLoading(true);
        try {
            let { data } = await axios.get('/users/' + id);

            setForm(data);

        } catch (error) {
            setGlobalError(error?.response?.data?.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getInfo()
    }, []);

    const onSubmit = async () => {
        setGlobalError(null);
        setLoading(true);
        try {
            await axios.put(options.endpoint + "/" + id, {
                ...form,
                user_type: options.user_type,
            });

            await new Promise((r) => setTimeout(r, 1500));

            router.push('/clients');

        } catch (error) {
            setGlobalError(error?.response?.data?.message);
        } finally {
            setLoading(false);
        }
    };


    return (
        <>
            <div className="flex flex-col">

                {/* Overlay */}
                <div
                    className="absolute inset-0 bg-black/50 backdrop-blur-sm"
                    onClick={() => router.push('/clients')}
                />

                {/* Mobile Drawer */}
                <div
                    className="
            relative mt-auto 
            bg-primary text-muted 
            rounded-t-3xl 
            shadow-2xl 
            w-full 
            max-h-[92vh]
            flex flex-col
            animate-in slide-in-from-bottom duration-300
        "
                >
                    {/* Header */}
                    <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
                        <h2 className="text-xl font-semibold tracking-wide">
                            Edit {options.page_title}
                        </h2>

                        <button
                            onClick={() => router.push('/clients')}
                            className="text-sm text-black bg-brand-400 p-1 rounded-full shadow"
                        >
                            <ChevronLeft />
                        </button>
                    </div>

                    {/* Body */}
                    <div className="px-6 py-5 space-y-5 overflow-y-auto flex-1">
                        <div className="space-y-1">
                            <label className="block text-xs font-medium">Name</label>
                            <Input
                                value={form.name}
                                onChange={(e) => handleChange("name", e.target.value)}
                                className="h-11 rounded-lg"
                            />
                        </div>

                        <div className="space-y-1">
                            <label className="block text-xs font-medium">Email</label>
                            <Input
                                type="email"
                                value={form.email}
                                onChange={(e) => handleChange("email", e.target.value)}
                                className="h-11 rounded-lg"
                            />
                        </div>

                        <div className="flex gap-4">
                            <div className="w-full space-y-1">
                                <label className="text-xs font-medium">Whatsapp (971012345678)</label>
                                <Input
                                    min="11"
                                    value={form.whatsapp}
                                    onChange={(e) => handleChange("whatsapp", e.target.value)}
                                    className="h-11 rounded-lg"
                                />
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <div className="w-full space-y-1">
                                <label className="text-xs font-medium">Phone (971012345678)</label>
                                <Input
                                    min="11"
                                    value={form.phone}
                                    onChange={(e) => handleChange("phone", e.target.value)}
                                    className="h-11 rounded-lg"
                                />
                            </div>
                        </div>

                        <div className="w-full space-y-1">
                            <label className="text-xs font-medium">Country</label>
                            <DropDown
                                items={countries}
                                value={form.country}
                                onChange={(v) => handleChange("country", v)}
                            />
                        </div>

                        <div className="w-full space-y-1">
                            <label className="text-xs font-medium">City</label>
                            <DropDown
                                items={cities}
                                value={form.city}
                                onChange={(v) => handleChange("city", v)}
                            />
                        </div>

                        {globalError && (
                            <div className="mt-2 p-3 border border-red-500 text-red-600 rounded-lg text-sm">
                                {globalError}
                            </div>
                        )}
                    </div>

                    {/* Footer */}
                    <div className="p-6 border-t border-white/10 bg-primary rounded-b-3xl">
                        <Button
                            onClick={onSubmit}
                            disabled={loading}
                            className="bg-brand-700 text-white w-full h-12 text-base font-medium rounded-xl shadow-md"
                        >
                            {loading ? "Saving..." : `Create ${options.page_title}`}
                        </Button>
                    </div>
                </div>
            </div>
        </>
    );

};

export default Create;
