import { User } from "lucide-react";
import "./globals.css";
import BottomNav from "@/components/Common/BottomNav";
import Header from "@/components/Common/Header";

export const metadata = {
  title: "Agent Tracker",
  description: "Agent Tracker",
};

export default function RootLayout({ children }) {

  return (
    <html lang="en">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined"
          rel="stylesheet"
        />
      </head>
      <body className="bg-[#050505] text-white font-display">
        <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden">

          <Header />
          <main className="flex-1 p-5">
            {children}
          </main>
          <BottomNav />
        </div>
      </body>
    </html>
  );
}
