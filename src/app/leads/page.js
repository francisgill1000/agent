"use client";

import React, { useState, useEffect } from "react";
import { leadStatusClass } from '@/lib/utils';
import { parseApiError, useDebounce } from "@/lib/utils";
import axios from "@/lib/axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MenuActions } from "@/components/Common/MenuActions";
import Filters from "@/components/Common/Filters";
import { leads_status } from "@/lib/dropdowns";
import LeadItem from "@/components/Lead/Item";

let PAGE_TITLE = "Leads";
let ENDPOINT = "leads";

let options = { page_title: PAGE_TITLE, endpoint: ENDPOINT }

export default function Page() {

  const [status, setStatus] = useState(null);
  const [data, setData] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 500);

  const [currentPage, setCurrentPage] = useState(1);
  const [perPage, setPerPage] = useState(25);
  const [total, setTotalAttendance] = useState(0);

  const fetchDropdowns = async () => {
    try {

      let customers = await axios.get(`user-list`, {
        params: { user_type: "customer" }
      });

      setCustomers(customers.data);


    } catch (error) {
      setGlobalError((error?.response?.data?.message));
    } finally {
    }
  };

  useEffect(() => {
    fetchDropdowns();
  }, []);

  // Fetch function (search passed explicitly)
  const fetchRecords = async () => {
    try {
      setIsLoading(true);

      const params = { page: currentPage, per_page: perPage, status: status, search: debouncedSearch, user_type: options.user_type };

      const { data } = await axios.get(options.endpoint, { params });

      if (data && Array.isArray(data.data)) {
        setData(data.data);
        setCurrentPage(data.current_page || 1);
        setTotalAttendance(data.total || 0);
      } else {
        throw new Error("Invalid data structure received from API.");
      }

      setIsLoading(false);
    } catch (error) {
      setError(parseApiError(error));
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchRecords();
  }, [currentPage, perPage, status, debouncedSearch]); // no search here

  const router = useRouter();

  const handleEdit = () => {
    router.push(`/clients/edit?id=${lead.id}`);   // 👈 route for your drawer
  };

  const handleDelete = async () => {
    await axios.delete(`/users/${lead.id}`)
    fetchRecords()
  };


  return (
    <div className="flex-grow space-y-2 overflow-y-auto">

      <div className="flex items-center justify-between py-3 p-5  rounded-xl bg-primary">
        <h1 className="text-xl font-bold text-gray-900 dark:text-white">
          {options.page_title}
        </h1>

        <Link href={'leads/create'}>
          <button className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-400 text-black shadow-lg hover:scale-105 transition">
            <span className="material-symbols-outlined">add</span>
          </button>
        </Link>
      </div>

      <div className="flex items-center justify-between rounded-xl">
        <Filters filters={leads_status} active={status} onChange={(id) => setStatus(id)} />
      </div>

      <div className="space-y-5 mt-5">
        {data.map((item, index) => (
          <LeadItem
            key={index}
            item={item}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
          // <div key={index} className={`border-l-4 ${leadStatusClass[item?.status].border} flex cursor-pointer bg-primary items-center p-3 justify-between gap-4 rounded-xl min-h-[72px]`}>
          //   <div className="flex items-center gap-4">
          //     <img
          //       className="h-10 w-10 rounded-full"
          //       src="https://ui-avatars.com/api/?name=User&background=00ffcc&color=000"
          //       alt="Profile Avatar"
          //     />

          //     <div className="flex flex-col">
          //       <p className="text-base font-medium">{item?.customer?.name}</p>
          //       <p className="text-sm text-gray-500">{item?.status}</p>
          //     </div>
          //   </div>

          //   <MenuActions onEdit={handleEdit} onDelete={handleDelete} />

          // </div>
        ))}
      </div>

    </div>
  );
}


