import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import api from "../context/api/api";
// import api from "../api/api";

const Sidebar = ({ isOpen, setIsOpen }) => {
    const navigate = useNavigate();
    const { setToken, setUser } = useContext(AuthContext);

    // Navigation items
    const menuItems = [
        {
            name: "Dashboard",
            path: "/admin-dashboard",
            icon: "📊",
            end: true,
        },
        {
            name: "Register Student",
            path: "/admin-dashboard/register-student",
            icon: "👨‍🎓",
        },
        {
            name: "Register Contribution",
            path: "/admin-dashboard/register-contribution",
            icon: "💰",
        },
        {
            name: "View Students",
            path: "/admin-dashboard/view-student",
            icon: "👥",
        },
        {
            name: "View Contributions",
            path: "/admin-dashboard/view-contribution",
            icon: "📋",
        },
    ];
    // Logout
    const handleLogout = async () => {
        const refresh = localStorage.getItem("refresh");
        try {
            if (refresh) {
                await api.post("core/logout/", {
                    refresh,
                });
            }
        } catch (error) {
            console.error("Logout error:", error);
        } finally {
            // Clear authentication
            localStorage.removeItem("access_token");
            localStorage.removeItem("refresh");
            localStorage.removeItem("user");
            setToken(null);
            setUser(null);
            navigate("/login");
        }
    };
    return (
        <>
            {/* Mobile overlay */}
            {isOpen && (
                <div
                    onClick={() => setIsOpen(false)}
                    className="fixed inset-0 bg-black/50 z-40 lg:hidden"
                ></div>
            )}
            {/* Sidebar */}
            <aside
                className={`
                    fixed top-0 left-0 z-50
                    h-screen w-72
                    bg-slate-950
                    text-white
                    flex flex-col
                    shadow-2xl
                    transition-transform duration-300
                    ${isOpen
                        ? "translate-x-0"
                        : "-translate-x-full"
                    }
                    lg:translate-x-0
                `}
            >
                {/* =====================================================
                    LOGO / BRAND
                ====================================================== */}
                <div className="h-20 px-6 flex items-center justify-between border-b border-slate-800">
                    <div className="flex items-center gap-3">
                        <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg">
                            <span className="text-2xl">
                                🎓
                            </span>
                        </div>
                        <div>
                            <h1 className="font-bold text-lg leading-tight">
                                Students
                            </h1>
                            <p className="text-xs text-slate-400">
                                Contributions
                            </p>
                        </div>
                    </div>
                    {/* Mobile close button */}
                    <button
                        onClick={() => setIsOpen(false)}
                        className="lg:hidden text-slate-400 hover:text-white text-xl"
                    >
                        ✕
                    </button>
                </div>
                {/* =====================================================
                    ADMIN PROFILE
                ====================================================== */}
                <div className="px-5 py-6">
                    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
                        <div className="flex items-center gap-3">
                            <div className="w-11 h-11 rounded-full bg-emerald-600 flex items-center justify-center font-bold text-lg">
                                A
                            </div>
                            <div className="min-w-0">
                                <p className="font-semibold truncate">
                                    Administrator
                                </p>
                                <div className="flex items-center gap-2 mt-1">
                                    <span className="w-2 h-2 bg-emerald-400 rounded-full"></span>
                                    <span className="text-xs text-slate-400">
                                        Online
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {/* =====================================================
                    NAVIGATION
                ====================================================== */}
                <nav className="flex-1 px-4 overflow-y-auto">
                    <p className="px-3 mb-3 text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Main Menu
                    </p>
                    <div className="space-y-2">
                        {menuItems.map((item) => (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                end={item.end}
                                onClick={() => setIsOpen(false)}
                                className={({ isActive }) =>
                                    `
                                    flex items-center gap-3
                                    px-4 py-3
                                    rounded-xl
                                    transition-all duration-200
                                    group
                                    ${
                                        isActive
                                            ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg shadow-emerald-900/30"
                                            : "text-slate-400 hover:bg-slate-900 hover:text-white"
                                    }
                                    `
                                }
                            >
                                <span className="text-xl w-6 text-center">
                                    {item.icon}
                                </span>
                                <span className="font-medium text-sm">
                                    {item.name}
                                </span>
                            </NavLink>
                        ))}
                    </div>
                </nav>
                {/* =====================================================
                    BOTTOM SECTION
                ====================================================== */}
                <div className="p-4 border-t border-slate-800">
                    {/* Security information */}
                    <div className="mb-4 px-3 py-3 rounded-xl bg-emerald-950/40 border border-emerald-900/50">
                        <div className="flex items-center gap-2">
                            <span className="text-emerald-400">
                                🔒
                            </span>
                            <div>
                                <p className="text-xs font-medium text-emerald-300">
                                    Secure System
                                </p>
                                <p className="text-[11px] text-slate-500">
                                    Admin access only
                                </p>
                            </div>
                        </div>
                    </div>
                    {/* Logout */}
                    <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-950/40 hover:text-red-300 transition-all duration-200"
                    >
                        <span className="text-xl">
                            <i className="bi bi-box-arrow-right text-red-700"></i>
                        </span>
                        <span className="font-medium text-sm">
                            Logout
                        </span>
                    </button>
                </div>
            </aside>
        </>
    );
};

export default Sidebar;