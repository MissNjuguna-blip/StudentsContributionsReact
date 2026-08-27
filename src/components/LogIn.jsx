
// import { AuthContext } from "../context/AuthContext";
import { useContext, useState } from "react";
import api from "./context/api/api";
import { AuthContext } from "./context/AuthContext";
import { useNavigate } from "react-router-dom";
// import api from "../api/api";

const LogIn = () => {
    const { setToken, setUser } = useContext(AuthContext);

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();

        setLoading(true);
        setError("");

        // Basic frontend validation
        if (!username.trim() || !password.trim()) {
            setError("Username and password are required.");
            setLoading(false);
            return;
        }

        const data = {
            username: username.trim(),
            password,
        };

        try {
            const res = await api.post(
                "core/login/",
                data
            );

            console.log("Login response:", res.data);

            const {
                access,
                refresh,
                user,
            } = res.data;

            /*
             * Your system only has one role:
             * ADMIN
             */
            const userData = {
                id: user.id,
                username: user.username,
                role: "admin",
            };

            // Save authentication information in Context
            setToken(access);
            setUser(userData);

            // Save authentication information in localStorage
            localStorage.setItem(
                "access_token",
                access
            );

            localStorage.setItem(
                "refresh",
                refresh
            );

            localStorage.setItem(
                "user",
                JSON.stringify(userData)
            );

            // Redirect admin to dashboard
            navigate("/admin-dashboard");

        } catch (error) {
            console.error("Login error:", error);

            if (error.response) {
                setError(
                    error.response.data?.error ||
                    "Invalid username or password."
                );
            } else if (error.request) {
                setError(
                    "Unable to connect to the server. Please check your connection."
                );
            } else {
                setError(
                    "Something went wrong. Please try again."
                );
            }

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 flex items-center justify-center px-4">

            {/* Main container */}
            <div className="w-full max-w-5xl grid md:grid-cols-2 bg-white rounded-3xl shadow-2xl overflow-hidden">

                {/* =====================================================
                    LEFT SIDE - BRANDING
                ====================================================== */}

                <div className="hidden md:flex relative bg-gradient-to-br from-emerald-600 to-teal-700 p-12 text-white flex-col justify-between">

                    {/* Decorative circles */}
                    <div className="absolute -top-20 -right-20 w-64 h-64 bg-white/10 rounded-full"></div>

                    <div className="absolute -bottom-24 -left-24 w-72 h-72 bg-white/10 rounded-full"></div>

                    <div className="relative z-10">

                        {/* Logo */}
                        <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center mb-8">
                            <span className="text-3xl">
                                🎓
                            </span>
                        </div>

                        <h1 className="text-4xl font-bold leading-tight">
                            Students
                            <br />
                            Contributions
                        </h1>

                        <p className="mt-5 text-emerald-50 text-lg leading-relaxed max-w-sm">
                            Manage student contributions,
                            track payments and keep
                            contribution records organized
                            in one place.
                        </p>

                    </div>

                    {/* Bottom information */}
                    <div className="relative z-10">

                        <div className="flex items-center gap-3 mb-4">

                            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                                ✓
                            </div>

                            <span className="text-sm">
                                Secure administrator access
                            </span>

                        </div>

                        <p className="text-sm text-emerald-100">
                            © 2026 Students Contributions System
                        </p>

                    </div>

                </div>


                {/* =====================================================
                    RIGHT SIDE - LOGIN FORM
                ====================================================== */}

                <div className="p-8 sm:p-12 md:p-14">

                    {/* Mobile logo */}
                    <div className="md:hidden flex justify-center mb-8">

                        <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center">

                            <span className="text-3xl">
                                🎓
                            </span>

                        </div>

                    </div>


                    {/* Heading */}
                    <div className="mb-8">

                        <p className="text-emerald-600 font-semibold text-sm uppercase tracking-wider">
                            Administrator
                        </p>

                        <h2 className="text-3xl font-bold text-slate-900 mt-2">
                            Welcome back
                        </h2>

                        <p className="text-slate-500 mt-2">
                            Sign in to manage student contributions.
                        </p>

                    </div>


                    {/* Error message */}
                    {error && (
                        <div className="mb-6 flex items-start gap-3 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl">

                            <span className="text-lg">
                                ⚠️
                            </span>

                            <p className="text-sm">
                                {error}
                            </p>

                        </div>
                    )}


                    {/* Login form */}
                    <form
                        onSubmit={handleLogin}
                        className="space-y-5"
                    >

                        {/* Username */}
                        <div>

                            <label
                                htmlFor="username"
                                className="block text-sm font-medium text-slate-700 mb-2"
                            >
                                Username
                            </label>

                            <div className="relative">

                                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                                    👤
                                </div>

                                <input
                                    id="username"
                                    type="text"
                                    value={username}
                                    onChange={(e) =>
                                        setUsername(e.target.value)
                                    }
                                    placeholder="Enter your username"
                                    required
                                    disabled={loading}
                                    autoComplete="username"
                                    className="w-full pl-12 pr-4 py-3.5 border border-slate-200 rounded-xl outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 disabled:bg-slate-100"
                                />

                            </div>

                        </div>


                        {/* Password */}
                        <div>

                            <label
                                htmlFor="password"
                                className="block text-sm font-medium text-slate-700 mb-2"
                            >
                                Password
                            </label>

                            <div className="relative">

                                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                                    🔒
                                </div>

                                <input
                                    id="password"
                                    type={
                                        showPassword
                                            ? "text"
                                            : "password"
                                    }
                                    value={password}
                                    onChange={(e) =>
                                        setPassword(e.target.value)
                                    }
                                    placeholder="Enter your password"
                                    required
                                    disabled={loading}
                                    autoComplete="current-password"
                                    className="w-full pl-12 pr-12 py-3.5 border border-slate-200 rounded-xl outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 disabled:bg-slate-100"
                                />

                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowPassword(!showPassword)
                                    }
                                    disabled={loading}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-emerald-600 transition disabled:opacity-50"
                                >
                                    {showPassword
                                        ? "🙈"
                                        : "👁️"}
                                </button>

                            </div>

                        </div>


                        {/* Security information */}
                        <div className="flex items-center justify-between text-sm">

                            <div className="flex items-center gap-2 text-slate-500">

                                <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>

                                Secure login

                            </div>

                            <span className="text-slate-400">
                                Admin access only
                            </span>

                        </div>


                        {/* Submit button */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-3.5 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-semibold rounded-xl shadow-lg shadow-emerald-600/20 hover:from-emerald-700 hover:to-teal-700 hover:shadow-xl transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                        >

                            {loading ? (
                                <>
                                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>

                                    Signing in...
                                </>
                            ) : (
                                <>
                                    Sign in

                                    <span>
                                        →
                                    </span>
                                </>
                            )}

                        </button>

                        {/* SignUp link */}
                    <div className="mt-8 text-center">
                        <p className="text-sm text-slate-500">
                             Have no account?{" "}
                            <button
                                type="button"
                                onClick={() =>
                                    navigate("/signup")
                                }
                                className="font-semibold text-emerald-600 hover:text-emerald-700"
                            >Sign Up</button>
                        </p>
                    </div>

                    </form>


                    {/* Footer */}
                    <div className="mt-10 pt-6 border-t border-slate-100 text-center">

                        <p className="text-xs text-slate-400">
                            Authorized administrators only
                        </p>

                    </div>

                </div>

            </div>

        </div>
    );
};

export default LogIn;