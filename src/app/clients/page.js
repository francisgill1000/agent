"use client";

import React, { useState, useEffect } from "react";
import { RefreshCw, User } from "lucide-react";

import { parseApiError, useDebounce } from "@/lib/utils";
import axios from "@/lib/axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { MenuActions } from "@/components/Common/MenuActions";
import ClientItem from "@/components/Client/Item";

const PAGE_TITLE = "Clients";
const ENDPOINT = "users";
const USER_TYPE = "customer";


const options = { page_title: PAGE_TITLE, endpoint: ENDPOINT, user_type: USER_TYPE };

export default function Page() {

  const [status, setStatus] = useState(null);
  const [data, setData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 500);

  const [currentPage, setCurrentPage] = useState(1);
  const [perPage, setPerPage] = useState(25);
  const [total, setTotalAttendance] = useState(0);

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

  const router = useRouter();

  const handleEdit = () => {
    router.push(`/clients/edit?id=${id}`);   // 👈 route for your drawer
  };

  const handleDelete = async () => {
    await axios.delete(`/users/${id}`)
    fetchRecords()
  };

  useEffect(() => {
    fetchRecords();
  }, [currentPage, perPage, status, debouncedSearch]); // no search here


  return (
    <div className="flex-grow space-y-2 overflow-y-auto min-h-500">
      <div className="flex items-center justify-between gap-4 p-2">
        <h1 className="text-xl font-bold text-gray-900 dark:text-white">
          {options.page_title}
        </h1>

        <Link href={'clients/create'}>
          <button className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-400 text-black shadow-lg hover:scale-105 transition">
            <span className="material-symbols-outlined">add</span>
          </button>
        </Link>

      </div>

      <div className="space-y-2">
        {data.map((item, index) => (

          <ClientItem
            key={index}
            item={item}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />

          // <div key={index} className="flex cursor-pointer bg-primary items-center p-3 justify-between gap-4 rounded-xl">

          //   <div className="flex items-center gap-4">
          //     <img
          //       className="h-10 w-10 rounded-full"
          //       src="https://ui-avatars.com/api/?name=User&background=00ffcc&color=000"
          //       alt="Profile Avatar"
          //     />

          //     <div className="flex flex-col">
          //       <p className="text-base font-medium">{deal.name}</p>
          //       <p className="text-sm text-gray-500">{deal.whatsapp}</p>
          //     </div>
          //   </div>

          //   <MenuActions onEdit={handleEdit} onDelete={handleDelete} />

          // </div>
        ))}
      </div>

    </div>
  );
}


