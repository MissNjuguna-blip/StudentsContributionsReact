import { useEffect, useState } from "react";
import api from "../context/api/api";

const AdminDashboard = () => {
    const [dashboard, setDashboard] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // ============================================================
    // FETCH DASHBOARD DATA
    // ============================================================

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await api.get(
                    "core/dashboard/"
                );

                console.log(
                    "Dashboard response:",
                    response.data
                );

                setDashboard(response.data);

            } catch (error) {
                console.error(
                    "Dashboard error:",
                    error
                );

                if (error.response?.data) {
                    const backendError =
                        error.response.data;

                    if (
                        typeof backendError === "object"
                    ) {
                        const message =
                            Object.values(
                                backendError
                            )
                                .flat()
                                .join(" ");

                        setError(message);
                    } else {
                        setError(
                            backendError
                        );
                    }
                } else {
                    setError(
                        "Unable to load dashboard data."
                    );
                }

            } finally {
                setLoading(false);
            }
        };

        fetchDashboard();

    }, []);


    // ============================================================
    // FORMAT CURRENCY
    // ============================================================

    const formatCurrency = (value) => {
        if (
            value === null ||
            value === undefined ||
            value === ""
        ) {
            return "0.00";
        }

        return Number(value).toLocaleString(
            "en-KE",
            {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
            }
        );
    };


    // ============================================================
    // FORMAT MONTH
    // ============================================================

    const formatMonth = (month) => {
        if (!month) {
            return "";
        }

        const date = new Date(
            `${month}-01T00:00:00`
        );

        return date.toLocaleDateString(
            "en-KE",
            {
                month: "short",
                year: "numeric",
            }
        );
    };


    // ============================================================
    // LOADING
    // ============================================================

    if (loading) {
        return (
            <div className="space-y-6">

                <div>
                    <div className="h-8 w-64 bg-slate-200 rounded-lg animate-pulse"></div>

                    <div className="h-4 w-80 bg-slate-200 rounded mt-3 animate-pulse"></div>
                </div>


                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

                    {[1, 2, 3, 4].map(
                        (item) => (
                            <div
                                key={item}
                                className="h-36 bg-white rounded-2xl border border-slate-200 animate-pulse"
                            ></div>
                        )
                    )}

                </div>


                <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

                    {[1, 2].map(
                        (item) => (
                            <div
                                key={item}
                                className="h-80 bg-white rounded-2xl border border-slate-200 animate-pulse"
                            ></div>
                        )
                    )}

                </div>

            </div>
        );
    }


    // ============================================================
    // ERROR
    // ============================================================

    if (error) {
        return (
            <div className="space-y-6">

                <div>
                    <p className="text-sm font-semibold text-emerald-600 uppercase tracking-wide">
                        Dashboard
                    </p>

                    <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mt-1">
                        Admin Dashboard
                    </h1>
                </div>


                <div className="bg-red-50 border border-red-200 rounded-2xl p-5 flex items-start gap-4">

                    <div className="w-11 h-11 rounded-xl bg-red-100 text-red-600 flex items-center justify-center shrink-0">
                        <i className="bi bi-exclamation-triangle text-xl"></i>
                    </div>

                    <div>
                        <h3 className="font-bold text-red-800">
                            Unable to load dashboard
                        </h3>

                        <p className="text-sm text-red-700 mt-1">
                            {error}
                        </p>
                    </div>

                </div>

            </div>
        );
    }


    const summary =
        dashboard?.summary || {};

    const recentContributions =
        dashboard?.recent_contributions || [];

    const topContributors =
        dashboard?.top_contributors || [];

    const monthlyContributions =
        dashboard?.monthly_contributions || [];


    // ============================================================
    // DASHBOARD
    // ============================================================

    return (
        <div className="space-y-6">

            {/* ==================================================
                HEADER
            ================================================== */}

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

                <div>

                    <div className="flex items-center gap-3">

                        <div className="w-11 h-11 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center">

                            <i className="bi bi-speedometer2 text-xl"></i>

                        </div>

                        <div>

                            <p className="text-sm font-semibold text-emerald-600 uppercase tracking-wide">
                                Overview
                            </p>

                            <h1 className="text-2xl md:text-3xl font-bold text-slate-900">
                                Admin Dashboard
                            </h1>

                        </div>

                    </div>

                    <p className="text-slate-500 mt-2">
                        Monitor students and contribution
                        activity from one place.
                    </p>

                </div>


                {/* Status */}

                <div className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 rounded-xl shadow-sm">

                    <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full"></span>

                    <span className="text-sm font-medium text-slate-600">
                        System Online
                    </span>

                </div>

            </div>


            {/* ==================================================
                SUMMARY CARDS
            ================================================== */}

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">


                {/* STUDENTS */}

                <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition">

                    <div className="flex items-start justify-between">

                        <div>

                            <p className="text-sm text-slate-500 font-medium">
                                Total Students
                            </p>

                            <h2 className="text-3xl font-bold text-slate-900 mt-2">
                                {summary.total_students || 0}
                            </h2>

                        </div>

                        <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">

                            <i className="bi bi-people-fill text-xl"></i>

                        </div>

                    </div>

                    <div className="mt-4 flex items-center gap-2 text-xs text-slate-400">

                        <i className="bi bi-person-check text-blue-500"></i>

                        Registered students

                    </div>

                </div>


                {/* TOTAL CONTRIBUTIONS */}

                <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition">

                    <div className="flex items-start justify-between">

                        <div>

                            <p className="text-sm text-slate-500 font-medium">
                                Total Contributions
                            </p>

                            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mt-2">

                                KES{" "}
                                {formatCurrency(
                                    summary.total_contributions
                                )}

                            </h2>

                        </div>

                        <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">

                            <i className="bi bi-cash-stack text-xl"></i>

                        </div>

                    </div>

                    <div className="mt-4 flex items-center gap-2 text-xs text-slate-400">

                        <i className="bi bi-wallet2 text-emerald-500"></i>

                        Total amount collected

                    </div>

                </div>


                {/* CONTRIBUTION COUNT */}

                <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition">

                    <div className="flex items-start justify-between">

                        <div>

                            <p className="text-sm text-slate-500 font-medium">
                                Contribution Records
                            </p>

                            <h2 className="text-3xl font-bold text-slate-900 mt-2">
                                {summary.contribution_count || 0}
                            </h2>

                        </div>

                        <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">

                            <i className="bi bi-receipt text-xl"></i>

                        </div>

                    </div>

                    <div className="mt-4 flex items-center gap-2 text-xs text-slate-400">

                        <i className="bi bi-bar-chart text-purple-500"></i>

                        Recorded contributions

                    </div>

                </div>


                {/* AVERAGE */}

                <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition">

                    <div className="flex items-start justify-between">

                        <div>

                            <p className="text-sm text-slate-500 font-medium">
                                Average Contribution
                            </p>

                            <h2 className="text-2xl md:text-3xl font-bold text-slate-900 mt-2">

                                KES{" "}
                                {formatCurrency(
                                    summary.average_contribution
                                )}

                            </h2>

                        </div>

                        <div className="w-12 h-12 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center">

                            <i className="bi bi-graph-up-arrow text-xl"></i>

                        </div>

                    </div>

                    <div className="mt-4 flex items-center gap-2 text-xs text-slate-400">

                        <i className="bi bi-calculator text-orange-500"></i>

                        Average per contribution

                    </div>

                </div>

            </div>


            {/* ==================================================
                RECENT + TOP CONTRIBUTORS
            ================================================== */}

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">


                {/* ==================================================
                    RECENT CONTRIBUTIONS
                ================================================== */}

                <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">

                    <div className="px-5 py-5 border-b border-slate-100 flex items-center justify-between">

                        <div>

                            <h2 className="font-bold text-slate-900">
                                Recent Contributions
                            </h2>

                            <p className="text-xs text-slate-400 mt-1">
                                Latest contribution activity
                            </p>

                        </div>

                        <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">

                            <i className="bi bi-clock-history"></i>

                        </div>

                    </div>


                    <div className="overflow-x-auto">

                        {recentContributions.length === 0 ? (

                            <div className="p-8 text-center">

                                <i className="bi bi-inbox text-3xl text-slate-300"></i>

                                <p className="text-sm text-slate-500 mt-3">
                                    No contributions recorded yet.
                                </p>

                            </div>

                        ) : (

                            <table className="w-full">

                                <thead>

                                    <tr className="bg-slate-50 text-left">

                                        <th className="px-5 py-3 text-xs font-semibold text-slate-500 uppercase">
                                            Student
                                        </th>

                                        <th className="px-5 py-3 text-xs font-semibold text-slate-500 uppercase">
                                            Amount
                                        </th>

                                        <th className="px-5 py-3 text-xs font-semibold text-slate-500 uppercase">
                                            Date
                                        </th>

                                    </tr>

                                </thead>


                                <tbody className="divide-y divide-slate-100">

                                    {recentContributions
                                        .slice(0, 6)
                                        .map(
                                            (item) => (
                                                <tr
                                                    key={
                                                        item.id
                                                    }
                                                    className="hover:bg-slate-50 transition"
                                                >

                                                    <td className="px-5 py-4">

                                                        <div className="flex items-center gap-3">

                                                            <div className="w-9 h-9 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-sm font-bold">

                                                                {item.student_name
                                                                    ?.charAt(
                                                                        0
                                                                    )
                                                                    ?.toUpperCase()}

                                                            </div>

                                                            <div>

                                                                <p className="text-sm font-semibold text-slate-800">

                                                                    {
                                                                        item.student_name
                                                                    }

                                                                </p>

                                                                <p className="text-xs text-slate-400">

                                                                    {
                                                                        item.admission_number
                                                                    }

                                                                </p>

                                                            </div>

                                                        </div>

                                                    </td>


                                                    <td className="px-5 py-4">

                                                        <span className="text-sm font-bold text-emerald-600">

                                                            KES{" "}
                                                            {formatCurrency(
                                                                item.amount
                                                            )}

                                                        </span>

                                                    </td>


                                                    <td className="px-5 py-4">

                                                        <span className="text-xs text-slate-500">

                                                            {item.contribution_date
                                                                ? new Date(
                                                                      item.contribution_date
                                                                  ).toLocaleDateString(
                                                                      "en-KE"
                                                                  )
                                                                : "-"
                                                            }

                                                        </span>

                                                    </td>

                                                </tr>
                                            )
                                        )}

                                </tbody>

                            </table>

                        )}

                    </div>

                </div>


                {/* ==================================================
                    TOP CONTRIBUTORS
                ================================================== */}

                <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">

                    <div className="px-5 py-5 border-b border-slate-100 flex items-center justify-between">

                        <div>

                            <h2 className="font-bold text-slate-900">
                                Top Contributors
                            </h2>

                            <p className="text-xs text-slate-400 mt-1">
                                Students with the highest totals
                            </p>

                        </div>

                        <div className="w-10 h-10 rounded-xl bg-yellow-50 text-yellow-600 flex items-center justify-center">

                            <i className="bi bi-trophy"></i>

                        </div>

                    </div>


                    <div className="p-5">

                        {topContributors.length === 0 ? (

                            <div className="py-8 text-center">

                                <i className="bi bi-trophy text-3xl text-slate-300"></i>

                                <p className="text-sm text-slate-500 mt-3">
                                    No contributor data yet.
                                </p>

                            </div>

                        ) : (

                            <div className="space-y-3">

                                {topContributors
                                    .slice(0, 6)
                                    .map(
                                        (
                                            item,
                                            index
                                        ) => (
                                            <div
                                                key={
                                                    item.student_id
                                                }
                                                className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition"
                                            >

                                                {/* Rank */}

                                                <div
                                                    className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm ${
                                                        index ===
                                                        0
                                                            ? "bg-yellow-100 text-yellow-700"
                                                            : index ===
                                                              1
                                                            ? "bg-slate-200 text-slate-700"
                                                            : index ===
                                                              2
                                                            ? "bg-orange-100 text-orange-700"
                                                            : "bg-slate-100 text-slate-500"
                                                    }`}
                                                >

                                                    {index +
                                                        1}

                                                </div>


                                                {/* Avatar */}

                                                <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">

                                                    {item.student_name
                                                        ?.charAt(
                                                            0
                                                        )
                                                        ?.toUpperCase()}

                                                </div>


                                                {/* Student */}

                                                <div className="flex-1 min-w-0">

                                                    <p className="font-semibold text-sm text-slate-800 truncate">

                                                        {
                                                            item.student_name
                                                        }

                                                    </p>

                                                    <p className="text-xs text-slate-400">

                                                        {
                                                            item.admission_number
                                                        }

                                                    </p>

                                                </div>


                                                {/* Amount */}

                                                <div className="text-right">

                                                    <p className="font-bold text-sm text-emerald-600">

                                                        KES{" "}
                                                        {formatCurrency(
                                                            item.total_contribution
                                                        )}

                                                    </p>

                                                    <p className="text-[11px] text-slate-400">
                                                        Total
                                                    </p>

                                                </div>

                                            </div>
                                        )
                                    )}

                            </div>

                        )}

                    </div>

                </div>

            </div>


            {/* ==================================================
                MONTHLY CONTRIBUTIONS
            ================================================== */}

            <div className="bg-white border border-slate-200 rounded-2xl shadow-sm">

                <div className="px-5 md:px-6 py-5 border-b border-slate-100">

                    <div className="flex items-center gap-3">

                        <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">

                            <i className="bi bi-bar-chart-line"></i>

                        </div>

                        <div>

                            <h2 className="font-bold text-slate-900">
                                Monthly Contributions
                            </h2>

                            <p className="text-xs text-slate-400 mt-1">
                                Contribution performance over time
                            </p>

                        </div>

                    </div>

                </div>


                <div className="p-5 md:p-6">

                    {monthlyContributions.length ===
                    0 ? (

                        <div className="py-10 text-center">

                            <i className="bi bi-bar-chart text-4xl text-slate-300"></i>

                            <p className="text-sm text-slate-500 mt-3">
                                No monthly contribution data available.
                            </p>

                        </div>

                    ) : (

                        <div className="space-y-5">

                            {monthlyContributions.map(
                                (item) => {

                                    const max =
                                        Math.max(
                                            ...monthlyContributions.map(
                                                (
                                                    contribution
                                                ) =>
                                                    Number(
                                                        contribution.total
                                                    )
                                            ),
                                            1
                                        );

                                    const percentage =
                                        (
                                            Number(
                                                item.total
                                            ) /
                                            max
                                        ) *
                                        100;

                                    return (
                                        <div
                                            key={
                                                item.month
                                            }
                                        >

                                            <div className="flex items-center justify-between mb-2">

                                                <div>

                                                    <p className="text-sm font-semibold text-slate-700">

                                                        {formatMonth(
                                                            item.month
                                                        )}

                                                    </p>

                                                    <p className="text-xs text-slate-400">

                                                        {
                                                            item.count
                                                        }{" "}
                                                        contribution
                                                        {item.count !==
                                                        1
                                                            ? "s"
                                                            : ""}

                                                    </p>

                                                </div>


                                                <p className="text-sm font-bold text-emerald-600">

                                                    KES{" "}
                                                    {formatCurrency(
                                                        item.total
                                                    )}

                                                </p>

                                            </div>


                                            <div className="h-3 bg-slate-100 rounded-full overflow-hidden">

                                                <div
                                                    className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full transition-all duration-700"
                                                    style={{
                                                        width: `${percentage}%`,
                                                    }}
                                                ></div>

                                            </div>

                                        </div>
                                    );
                                }
                            )}

                        </div>

                    )}

                </div>

            </div>


            {/* ==================================================
                QUICK ACTIONS
            ================================================== */}

            <div>

                <div className="flex items-center gap-3 mb-4">

                    <div className="w-9 h-9 rounded-lg bg-slate-200 text-slate-600 flex items-center justify-center">

                        <i className="bi bi-lightning-charge"></i>

                    </div>

                    <div>

                        <h2 className="font-bold text-slate-900">
                            Quick Actions
                        </h2>

                        <p className="text-xs text-slate-400">
                            Frequently used actions
                        </p>

                    </div>

                </div>


                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">


                    <a
                        href="/admin-dashboard/register-student"
                        className="bg-white border border-slate-200 rounded-2xl p-5 hover:border-blue-300 hover:shadow-md transition group"
                    >

                        <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition">

                            <i className="bi bi-person-plus text-xl"></i>

                        </div>

                        <h3 className="font-bold text-slate-800 mt-4">
                            Register Student
                        </h3>

                        <p className="text-xs text-slate-400 mt-1">
                            Add a new student
                        </p>

                    </a>


                    <a
                        href="/admin-dashboard/register-contribution"
                        className="bg-white border border-slate-200 rounded-2xl p-5 hover:border-emerald-300 hover:shadow-md transition group"
                    >

                        <div className="w-11 h-11 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center group-hover:bg-emerald-600 group-hover:text-white transition">

                            <i className="bi bi-cash-stack text-xl"></i>

                        </div>

                        <h3 className="font-bold text-slate-800 mt-4">
                            Record Contribution
                        </h3>

                        <p className="text-xs text-slate-400 mt-1">
                            Record a student payment
                        </p>

                    </a>


                    <a
                        href="/admin-dashboard/view-student"
                        className="bg-white border border-slate-200 rounded-2xl p-5 hover:border-purple-300 hover:shadow-md transition group"
                    >

                        <div className="w-11 h-11 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center group-hover:bg-purple-600 group-hover:text-white transition">

                            <i className="bi bi-people text-xl"></i>

                        </div>

                        <h3 className="font-bold text-slate-800 mt-4">
                            View Students
                        </h3>

                        <p className="text-xs text-slate-400 mt-1">
                            Manage registered students
                        </p>

                    </a>


                    <a
                        href="/admin-dashboard/view-contribution"
                        className="bg-white border border-slate-200 rounded-2xl p-5 hover:border-orange-300 hover:shadow-md transition group"
                    >

                        <div className="w-11 h-11 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center group-hover:bg-orange-600 group-hover:text-white transition">

                            <i className="bi bi-receipt text-xl"></i>

                        </div>

                        <h3 className="font-bold text-slate-800 mt-4">
                            Contributions
                        </h3>

                        <p className="text-xs text-slate-400 mt-1">
                            View contribution records
                        </p>

                    </a>

                </div>

            </div>

        </div>
    );
};

export default AdminDashboard;