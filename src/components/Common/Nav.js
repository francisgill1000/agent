"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import {
  Home,
  FileText,
  Users,
  BarChart2,
  Settings,
  ShoppingCart,
  Calendar,
  MessageSquare,
  CreditCard,
  Bell,
  AppWindowIcon,
  Receipt,
  FileSignature,
  Briefcase,
  Banknote,
  PencilLine,
  Pen,
  WindIcon,
  AppWindow,
  Menu,
  ChartArea,
  Users2Icon,
  TentIcon,
  UserIcon,
  CircleQuestionMark,
  User2,
  Building,
  LucideWorkflow,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const menus = {
  default: [
    { name: "Home", href: "/", icon: <Home size={20} /> },
    { name: "Dashboard", href: "/sales", icon: <AppWindow size={20} /> },
    { name: "Agents", href: "/sales/agents", icon: <UserIcon size={20} /> },
    { name: "Customers", href: "/sales/customers", icon: <UserIcon size={20} /> },
    { name: "Leads", href: "/sales/leads", icon: <Banknote size={20} /> },
    { name: "Deals", href: "/sales/deals", icon: <BarChart2 size={20} /> },
    { name: "Todos", href: "/sales/todos", icon: <LucideWorkflow size={20} /> },
    { name: "Capture", href: "/sales/coordinates", icon: <LucideWorkflow size={20} /> },
  ],

};

const Nav = () => {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [showSidebar, setShowSidebar] = useState(false);

  // ✅ Extract only first part after /apps/
  const appSegment = pathname.split("/apps/")[1];
  const currentApp = appSegment ? appSegment.split("/")[0] : "default";

  const currentMenu = menus[currentApp] || menus["default"];

  const checkAuth = () => {
    const user = localStorage.getItem("user");
    const token = localStorage.getItem("token");
    setShowSidebar(!!(user && token));
  };

  useEffect(() => {
    checkAuth();
    const handleStorageChange = () => checkAuth();
    window.addEventListener("storage", handleStorageChange);
    window.addEventListener("authChange", handleStorageChange);
    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("authChange", handleStorageChange);
    };
  }, []);

  if (!showSidebar) return null;

  return (
    <motion.aside
      animate={{ width: sidebarOpen ? 256 : 50 }}
      transition={{ duration: 0.4, type: "spring" }}
      className={`flex flex-col ${!sidebarOpen && 'items-center'} border-r overflow-hidden`}
    >
      {/* Header */}
      <nav style={{ padding: '16.8px' }} className={`flex flex-col gap-3 ${sidebarOpen && 'bg-[#1b1b1b]'}  border-b`}>
        <div className="flex justify-between items-center gap-3 text-gray-300 hover:text-[#00ffcc] transition-all">
          {sidebarOpen && <span className="font-semibold capitalize">{currentApp} App</span>}
          <Menu onClick={() => setSidebarOpen(!sidebarOpen)} className="cursor-pointer" />
        </div>
      </nav>

      {/* Dynamic Menu */}
      <nav className="flex flex-col p-4 gap-3">
        {currentMenu.map((item, i) => (
          <Link key={i} href={item.href}>
            <button
              className={`flex items-center gap-3 text-gray-300 hover:text-[#00ffcc] transition-all ${pathname === item.href ? "text-[#00ffcc]" : ""
                }`}
            >
              {item.icon}
              {sidebarOpen && <span>{item.name}</span>}
            </button>
          </Link>
        ))}
      </nav>
    </motion.aside>
  );
};

export default Nav;
