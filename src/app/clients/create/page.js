// @ts-nocheck
"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import DropDown from "@/components/ui/DropDown";
import axios from "@/lib/axios";
import { cities, countries } from "@/lib/dropdowns";
import { useRouter } from 'next/navigation';
import { ArrowLeft, Calendar, ChevronLeft, MapPin, UploadCloud, User } from "lucide-react";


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
    const [open, setOpen] = useState(false);
    const [globalError, setGlobalError] = useState(null);
    const [loading, setLoading] = useState(false);
    const [form, setForm] = useState(defaultPayload);

    useEffect(() => {
        setForm(defaultPayload)
    }, []);

    const handleChange = (f, v) => setForm((prev) => ({ ...prev, [f]: v }));;

    useEffect(() => {
        let trimmed = form.name.replaceAll(" ", "");
        setForm((prev) => ({ ...prev, ['email']: trimmed == '' ? '' : trimmed + "@gmail.com" }));
    }, [form.name]);

    const router = useRouter();

    const onSubmit = async () => {
        setGlobalError(null);
        setLoading(true);
        try {
            await axios.post(options.endpoint, {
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
            <div className="flex-grow space-y-6 overflow-y-auto">
                <div className="space-y-5 bg-primary p-3 rounded-xl ">
                    <label className="block  font-medium">Name</label>
                    <Input
                        value={form.name}
                        onChange={(e) => handleChange("name", e.target.value)}
                        className="h-11 rounded-lg"
                    />
                </div>

                <div className="space-y-5 bg-primary p-5 rounded-xl ">
                    <label className="block  font-medium">Email</label>
                    <Input
                        type="email"
                        value={form.email}
                        onChange={(e) => handleChange("email", e.target.value)}
                        className="h-11 rounded-lg"
                    />
                </div>

                <div className="space-y-5 bg-primary p-5 rounded-xl ">
                    <label className="block font-medium">Whatsapp (971012345678)</label>
                    <Input
                        min="11"
                        value={form.whatsapp}
                        onChange={(e) => handleChange("whatsapp", e.target.value)}
                        className="h-11 rounded-lg"
                    />
                </div>

                <div className="space-y-5 bg-primary p-5 rounded-xl ">
                    <label className="block font-medium">Phone (971012345678)</label>
                    <Input
                        min="11"
                        value={form.phone}
                        onChange={(e) => handleChange("phone", e.target.value)}
                        className="h-11 rounded-lg"
                    />
                </div>

                <div className="space-y-5 bg-primary p-5 rounded-xl ">
                    <label className="block font-medium">Country</label>
                    <DropDown
                        items={countries}
                        value={form.country}
                        onChange={(v) => handleChange("country", v)}
                        className="border"
                    />
                </div>

                <div className="space-y-5 bg-primary p-5 rounded-xl ">
                    <label className="block font-medium">City</label>
                    <DropDown
                        items={cities}
                        value={form.city}
                        onChange={(v) => handleChange("city", v)}
                        className="border"
                    />
                </div>

                {globalError && (
                    <div className="space-y-5 bg-primary p-5 rounded-xl ">

                        <div className="mt-2 p-3 border border-red-500 text-red-600 rounded-lg text-sm">
                            {globalError}
                        </div>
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
        </>
    );

};

export default Create;
