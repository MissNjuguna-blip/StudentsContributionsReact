import { useContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "./context/api/api";
import { AuthContext } from "./context/AuthContext";

const SignUp = () => {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [phoneNumber, setPhoneNumber] = useState("");

    // UI states
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] =
        useState(false);

    const navigate = useNavigate();
    const { setToken, setUser } = useContext(AuthContext);


    const handleSignup = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");
        setSuccess("");

        if (password !== confirmPassword) {
            setError("Passwords do not match.");
            setLoading(false);
            return;
        }

        const data = {
            username: username.trim(),
            password,
            phone_number: phoneNumber,
        };

        try {
            // Create account
            await api.post("core/register/", data);

            // Automatically login
            const loginRes = await api.post(
                "core/login/",
                {
                    username: username.trim(),
                    password: password,
                }
            );

            const {
                access,
                refresh,
                user,
            } = loginRes.data;

            // User information
            const userData = {
                id: user.id,
                username: user.username,
                role: "admin",
            };

            // Update AuthContext
            setToken(access);
            setUser(userData);

            // Save authentication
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

            setSuccess(
                "Admin account created successfully!"
            );

            // Clear form
            setUsername("");
            setPassword("");
            setConfirmPassword("");
            setPhoneNumber("");

            // Go directly to dashboard
            setTimeout(() => {
                navigate("/admin-dashboard", {
                    replace: true,
                });
            }, 1000);

        } catch (error) {
            console.error("Signup error:", error);

            if (error.response) {
                setError(
                    error.response.data?.error ||
                    error.response.data?.detail ||
                    "Unable to create account. Please try again."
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
        <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 flex items-center justify-center px-4 py-8">

            {/* Main container */}
            <div className="w-full max-w-5xl grid md:grid-cols-2 bg-white rounded-3xl shadow-2xl overflow-hidden">

                {/* =================================================
                    LEFT SIDE
                ================================================= */}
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
                            Students<br />Contributions
                        </h1>

                        <p className="mt-5 text-emerald-50 text-lg leading-relaxed max-w-sm">
                            Create an administrator account
                            to manage students, record
                            contributions and monitor
                            contribution records.
                        </p>
                    </div>

                    {/* Bottom */}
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

                {/* =================================================
                    RIGHT SIDE
                ================================================= */}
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
                            Create account
                        </h2>

                        <p className="text-slate-500 mt-2">
                            Set up your administrator account
                            to get started.
                        </p>
                    </div>

                    {/* Error */}
                    {error && (
                        <div className="mb-6 flex items-start gap-3 bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-xl">
                            <span className="text-lg">
                                ⚠
                            </span>

                            <p className="text-sm">
                                {error}
                            </p>
                        </div>
                    )}

                    {/* Success */}
                    {success && (
                        <div className="mb-6 flex items-start gap-3 bg-emerald-50 border border-emerald-200 text-emerald-700 px-4 py-3 rounded-xl">
                            <span className="text-lg">
                                ✓
                            </span>

                            <p className="text-sm">
                                {success}
                            </p>
                        </div>
                    )}

                    {/* Form */}
                    <form
                        onSubmit={handleSignup}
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
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                                    👤
                                </span>

                                <input
                                    id="username"
                                    type="text"
                                    value={username}
                                    onChange={(e) =>
                                        setUsername(e.target.value)
                                    }
                                    placeholder="Enter username"
                                    required
                                    disabled={loading}
                                    className="w-full pl-12 pr-4 py-3.5 border border-slate-200 rounded-xl outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 disabled:bg-slate-100"
                                />
                            </div>
                        </div>

                        {/* Phone number */}
                        <div>
                            <label
                                htmlFor="phone"
                                className="block text-sm font-medium text-slate-700 mb-2"
                            >
                                Phone Number
                            </label>

                            <div className="relative">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                                    📱
                                </span>

                                <input
                                    id="phone"
                                    type="tel"
                                    value={phoneNumber}
                                    onChange={(e) =>
                                        setPhoneNumber(e.target.value)
                                    }
                                    placeholder="e.g. 0112345678"
                                    required
                                    disabled={loading}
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
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                                    🔒
                                </span>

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
                                    placeholder="Create a password"
                                    required
                                    disabled={loading}
                                    className="w-full pl-12 pr-12 py-3.5 border border-slate-200 rounded-xl outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 disabled:bg-slate-100"
                                />

                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowPassword(!showPassword)
                                    }
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-emerald-600"
                                >
                                    {showPassword ? "🙈" : "👁️"}
                                </button>
                            </div>
                        </div>

                        {/* Confirm password */}
                        <div>
                            <label
                                htmlFor="confirmPassword"
                                className="block text-sm font-medium text-slate-700 mb-2"
                            >
                                Confirm Password
                            </label>

                            <div className="relative">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                                    🔐
                                </span>

                                <input
                                    id="confirmPassword"
                                    type={
                                        showConfirmPassword
                                            ? "text"
                                            : "password"
                                    }
                                    value={confirmPassword}
                                    onChange={(e) =>
                                        setConfirmPassword(e.target.value)
                                    }
                                    placeholder="Confirm your password"
                                    required
                                    disabled={loading}
                                    className="w-full pl-12 pr-12 py-3.5 border border-slate-200 rounded-xl outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 disabled:bg-slate-100"
                                />

                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowConfirmPassword(
                                            !showConfirmPassword
                                        )
                                    }
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-emerald-600"
                                >
                                    {showConfirmPassword ? "🙈" : "👁️"}
                                </button>
                            </div>
                        </div>

                        {/* Security information */}
                        <div className="flex items-center gap-2 text-sm text-slate-500">
                            <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
                            Administrator account
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-3.5 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-semibold rounded-xl shadow-lg shadow-emerald-600/20 hover:from-emerald-700 hover:to-teal-700 hover:shadow-xl transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                        >
                            {loading ? (
                                <>
                                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                                    Creating account...
                                </>
                            ) : (
                                <>
                                    Create account
                                    <span>→</span>
                                </>
                            )}
                        </button>
                    </form>

                    {/* Login link */}
                    <div className="mt-8 text-center">
                        <p className="text-sm text-slate-500">
                            Already have an account?{" "}

                            <button
                                type="button"
                                onClick={() =>
                                    navigate("/login")
                                }
                                className="font-semibold text-emerald-600 hover:text-emerald-700"
                            >
                                Sign in
                            </button>
                        </p>
                    </div>

                    {/* Footer */}
                    <div className="mt-8 pt-6 border-t border-slate-100 text-center">
                        <p className="text-xs text-slate-400">
                            Authorized administrators only
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SignUp;
