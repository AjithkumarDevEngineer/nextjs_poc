
import type { ReactNode } from "react";
import Footer from "@/components/footer/Footer";
import Header from "@/components/header/Header";

type LayoutProps = {
  children: ReactNode;
};

export default function Layout({ children }: LayoutProps) {
  return (
    <div className="grid h-screen grid-rows-[5rem_minmax(0,1fr)_4.5rem] overflow-hidden">

      {/* Header */}
      <header className="sticky top-0 z-50 flex h-[72px] w-full items-center justify-between border-b border-gray-200 bg-white px-6 shadow-sm">
        <Header />
      </header>

      {/* Sidebar + Main */}
      <div className="grid min-h-0">
        {children}
      </div>

      {/* Footer */}
      <footer className="z-50 flex items-center justify-center border-t border-gray-200 bg-white">
        <Footer />
      </footer>

    </div>
  );
}
