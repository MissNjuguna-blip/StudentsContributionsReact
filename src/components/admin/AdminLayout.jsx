import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";

const AdminLayout = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="min-h-screen bg-slate-100">

            {/* ==================================================
                SIDEBAR
            ================================================== */}

            <Sidebar
                isOpen={isOpen}
                setIsOpen={setIsOpen}
            />


            {/* ==================================================
                MAIN AREA
            ================================================== */}

            {/* 
                IMPORTANT:
                Sidebar is fixed and has w-72.
                Therefore on desktop we add lg:ml-72
                so the content does not go underneath it.
            */}

            <div className="min-h-screen flex flex-col lg:ml-72">


                {/* ==================================================
                    MOBILE HEADER
                ================================================== */}

                <header className="md:hidden sticky top-0 z-30 h-16 bg-white border-b border-slate-200 shadow-sm">

                    <div className="h-full px-4 flex items-center justify-between">

                        {/* Left side */}

                        <div className="flex items-center">

                            <button
                                type="button"
                                onClick={() => setIsOpen(true)}
                                aria-label="Open navigation"
                                className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center hover:bg-emerald-100 transition"
                            >
                                <i className="bi bi-list text-xl"></i>
                            </button>

                            <div className="ml-3">

                                <h1 className="font-bold text-slate-800 leading-tight">
                                    Contributions
                                </h1>

                                <p className="text-xs text-slate-400">
                                    Management System
                                </p>

                            </div>

                        </div>


                        {/* Mobile status */}

                        <div className="flex items-center gap-2">

                            <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>

                            <span className="text-xs font-medium text-slate-500">
                                Admin
                            </span>

                        </div>

                    </div>

                </header>


                {/* ==================================================
                    DESKTOP TOP BAR
                ================================================== */}

                <header className="hidden md:flex h-16 bg-white border-b border-slate-200 items-center justify-between px-6 lg:px-8">

                    {/* Page identity */}

                    <div>

                        <h1 className="font-bold text-slate-800">
                            Admin Panel
                        </h1>

                        <p className="text-xs text-slate-400">
                            Students Contributions Management
                        </p>

                    </div>


                    {/* Admin indicator */}

                    <div className="flex items-center gap-3">

                        <div className="flex items-center gap-2 px-3 py-2 bg-emerald-50 rounded-xl">

                            <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>

                            <span className="text-sm font-medium text-emerald-700">
                                Administrator
                            </span>

                        </div>

                        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white flex items-center justify-center font-bold shadow-sm">
                            A
                        </div>

                    </div>

                </header>


                {/* ==================================================
                    PAGE CONTENT
                ================================================== */}

                <main className="flex-1 p-4 sm:p-5 md:p-6 lg:p-8 overflow-x-hidden">

                    <div className="w-full max-w-7xl mx-auto">

                        <Outlet />

                    </div>

                </main>


                {/* ==================================================
                    FOOTER
                ================================================== */}

                <footer className="hidden md:block px-6 lg:px-8 py-4 border-t border-slate-200 bg-white">

                    <div className="max-w-7xl mx-auto flex items-center justify-between">

                        <p className="text-xs text-slate-400">
                            © 2026 Students Contributions System
                        </p>

                        <div className="flex items-center gap-2 text-xs text-slate-400">

                            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full"></span>

                            System online

                        </div>

                    </div>

                </footer>

            </div>

        </div>
    );
};

export default AdminLayout;