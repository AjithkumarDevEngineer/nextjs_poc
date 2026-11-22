
import type { ReactNode } from "react";
import Footer from "@/components/footer/Footer";
import Header from "@/components/header/Header";
import Sidebar from "@/components/sidebar/Sidebar";
import Navbar from "@/components/navbar/Navbar";

type LayoutProps = {
  children: ReactNode;
};

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="grid h-screen grid-rows-[4.5rem_2.5rem_minmax(0,1fr)_2.5rem] overflow-hidden">

      {/* Header */}
      <header className="z-50 flex items-center justify-between border-b border-gray-200 bg-white px-6 shadow-sm">
        <Header />
      </header>

      {/* Navbar */}
      <nav className="z-40 border-b border-gray-200 bg-white">
        <Navbar />
      </nav>

      {/* Sidebar + Main */}
      <div className="grid min-h-0 grid-cols-[240px_minmax(0,1fr)]">

        {/* Sidebar - Separate Scroll */}
        <aside className="min-h-0 overflow-y-auto border-r border-gray-200 bg-white">
          <Sidebar />
        </aside>

        {/* Main Content - Separate Scroll */}
        <main className="min-h-0 overflow-y-auto bg-gray-50 p-4">
          {children}
        </main>

      </div>

      {/* Footer */}
      <footer className="z-50 flex items-center justify-center border-t border-gray-200 bg-white">
        <Footer />
      </footer>

    </div>
  );
}
