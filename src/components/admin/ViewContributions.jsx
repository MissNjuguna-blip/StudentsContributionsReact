import React, { useEffect, useMemo, useState } from "react";
import api from "../context/api/api";
// import api from "../api/api";

const ViewContributions = () => {
  const [contributions, setContributions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [dateFilter, setDateFilter] = useState("");

  const [viewContribution, setViewContribution] = useState(null);
  const [deleteContribution, setDeleteContribution] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const fetchContributions = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("contributions/contributions");

      setContributions(response.data);
    } catch (err) {
      console.error("Failed to fetch contributions:", err);

      setError(
        err.response?.data?.detail ||
          "Unable to load contributions. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContributions();
  }, []);

  /* =========================================================
     FILTER CONTRIBUTIONS
  ========================================================= */

  const filteredContributions = useMemo(() => {
    const query = search.toLowerCase().trim();

    return contributions.filter((contribution) => {
      const matchesSearch =
        !query ||
        [
          contribution.student_name,
          contribution.admission_number,
          contribution.amount,
        ]
          .filter(Boolean)
          .some((value) =>
            String(value).toLowerCase().includes(query)
          );

      const matchesDate =
        !dateFilter ||
        contribution.contribution_date === dateFilter;

      return matchesSearch && matchesDate;
    });
  }, [contributions, search, dateFilter]);

  /* =========================================================
     STATISTICS
  ========================================================= */

  const totalAmount = useMemo(() => {
    return contributions.reduce(
      (total, contribution) =>
        total + Number(contribution.amount || 0),
      0
    );
  }, [contributions]);

  const filteredAmount = useMemo(() => {
    return filteredContributions.reduce(
      (total, contribution) =>
        total + Number(contribution.amount || 0),
      0
    );
  }, [filteredContributions]);

  const uniqueStudents = useMemo(() => {
    return new Set(
      contributions.map(
        (contribution) => contribution.student
      )
    ).size;
  }, [contributions]);

  /* =========================================================
     DELETE
  ========================================================= */

  const handleDelete = async () => {
    if (!deleteContribution) return;

    try {
      setDeleteLoading(true);

      await api.delete(
        `contributions/${deleteContribution.id}/`
      );

      setContributions((current) =>
        current.filter(
          (contribution) =>
            contribution.id !== deleteContribution.id
        )
      );

      setDeleteContribution(null);
    } catch (err) {
      console.error("Failed to delete contribution:", err);

      alert(
        err.response?.data?.detail ||
          "Failed to delete contribution."
      );
    } finally {
      setDeleteLoading(false);
    }
  };

  /* =========================================================
     CLEAR FILTERS
  ========================================================= */

  const clearFilters = () => {
    setSearch("");
    setDateFilter("");
  };

  const hasFilters = search || dateFilter;

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* =====================================================
            HEADER
        ===================================================== */}

        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

          <div>
            <p className="mb-1 text-sm font-semibold text-emerald-600">
              Finance Management
            </p>

            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Contributions
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Track and manage student contributions.
            </p>
          </div>

          <button
            type="button"
            onClick={fetchContributions}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            <svg
              className={`h-4 w-4 ${
                loading ? "animate-spin" : ""
              }`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M4 4v5h5M20 20v-5h-5M5.07 9A7.002 7.002 0 0117.9 6.1L20 8M19 15a7.002 7.002 0 01-12.9 2.9L4 16"
              />
            </svg>

            {loading ? "Loading..." : "Refresh"}
          </button>

        </div>

        {/* =====================================================
            STATISTICS
        ===================================================== */}

        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

          <StatCard
            title="Total Contributions"
            value={contributions.length}
            icon="↗"
            color="blue"
          />

          <StatCard
            title="Total Amount"
            value={`KES ${totalAmount.toLocaleString()}`}
            icon="KSh"
            color="green"
          />

          <StatCard
            title="Students Contributed"
            value={uniqueStudents}
            icon="👥"
            color="purple"
          />

          <StatCard
            title="Filtered Amount"
            value={`KES ${filteredAmount.toLocaleString()}`}
            icon="⌕"
            color="orange"
          />

        </div>

        {/* =====================================================
            MAIN CARD
        ===================================================== */}

        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          {/* ===================================================
              TOOLBAR
          =================================================== */}

          <div className="border-b border-slate-200 p-4 sm:p-5">

            <div className="flex flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">

              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Contribution History
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  View all recorded student contributions.
                </p>
              </div>

              <div className="flex w-full flex-col gap-3 sm:flex-row xl:w-auto">

                {/* Search */}

                <div className="relative w-full sm:w-72">

                  <svg
                    className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M21 21l-4.35-4.35m1.35-5.65a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>

                  <input
                    type="text"
                    value={search}
                    onChange={(e) =>
                      setSearch(e.target.value)
                    }
                    placeholder="Search student..."
                    className="w-full rounded-xl border border-slate-300 bg-slate-50 py-3 pl-10 pr-10 text-sm outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-100"
                  />

                  {search && (
                    <button
                      type="button"
                      onClick={() => setSearch("")}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                    >
                      ✕
                    </button>
                  )}

                </div>

                {/* Date */}

                <div className="w-full sm:w-auto">

                  <input
                    type="date"
                    value={dateFilter}
                    onChange={(e) =>
                      setDateFilter(e.target.value)
                    }
                    className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-100"
                  />

                </div>

                {hasFilters && (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
                  >
                    Clear
                  </button>
                )}

              </div>

            </div>

            {/* Filter information */}

            {hasFilters && (
              <div className="mt-4 flex items-center gap-2 text-sm text-slate-500">

                <span>
                  Showing{" "}
                  <strong className="text-slate-900">
                    {filteredContributions.length}
                  </strong>{" "}
                  of{" "}
                  <strong className="text-slate-900">
                    {contributions.length}
                  </strong>{" "}
                  contributions
                </span>

              </div>
            )}

          </div>

          {/* ===================================================
              LOADING
          =================================================== */}

          {loading && (
            <div className="flex min-h-[400px] items-center justify-center">

              <div className="text-center">

                <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-emerald-600" />

                <p className="mt-4 text-sm text-slate-500">
                  Loading contributions...
                </p>

              </div>

            </div>
          )}

          {/* ===================================================
              ERROR
          =================================================== */}

          {!loading && error && (
            <div className="m-5 rounded-xl border border-red-200 bg-red-50 p-5">

              <div className="flex gap-3">

                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-600">
                  !
                </div>

                <div>

                  <h3 className="font-semibold text-red-800">
                    Unable to load contributions
                  </h3>

                  <p className="mt-1 text-sm text-red-600">
                    {error}
                  </p>

                  <button
                    type="button"
                    onClick={fetchContributions}
                    className="mt-3 text-sm font-semibold text-red-700 underline"
                  >
                    Try again
                  </button>

                </div>

              </div>

            </div>
          )}

          {/* ===================================================
              EMPTY
          =================================================== */}

          {!loading &&
            !error &&
            filteredContributions.length === 0 && (
              <EmptyState
                hasFilters={Boolean(hasFilters)}
                clearFilters={clearFilters}
              />
            )}

          {/* ===================================================
              DESKTOP TABLE
          =================================================== */}

          {!loading &&
            !error &&
            filteredContributions.length > 0 && (
              <div className="hidden overflow-x-auto md:block">

                <table className="w-full">

                  <thead className="bg-slate-50">

                    <tr className="border-b border-slate-200">

                      <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Student
                      </th>

                      <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Admission
                      </th>

                      <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Amount
                      </th>

                      <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Contribution Date
                      </th>

                      <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Recorded
                      </th>

                      <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Actions
                      </th>

                    </tr>

                  </thead>

                  <tbody className="divide-y divide-slate-100">

                    {filteredContributions.map(
                      (contribution) => (
                        <ContributionRow
                          key={contribution.id}
                          contribution={contribution}
                          onView={() =>
                            setViewContribution(
                              contribution
                            )
                          }
                          onDelete={() =>
                            setDeleteContribution(
                              contribution
                            )
                          }
                        />
                      )
                    )}

                  </tbody>

                </table>

              </div>
            )}

          {/* ===================================================
              MOBILE
          =================================================== */}

          {!loading &&
            !error &&
            filteredContributions.length > 0 && (
              <div className="space-y-3 p-4 md:hidden">

                {filteredContributions.map(
                  (contribution) => (
                    <ContributionCard
                      key={contribution.id}
                      contribution={contribution}
                      onView={() =>
                        setViewContribution(
                          contribution
                        )
                      }
                      onDelete={() =>
                        setDeleteContribution(
                          contribution
                        )
                      }
                    />
                  )
                )}

              </div>
            )}

        </div>

      </div>

      {/* =======================================================
          VIEW MODAL
      ======================================================= */}

      {viewContribution && (
        <ContributionDetailsModal
          contribution={viewContribution}
          onClose={() =>
            setViewContribution(null)
          }
        />
      )}

      {/* =======================================================
          DELETE MODAL
      ======================================================= */}

      {deleteContribution && (
        <DeleteContributionModal
          contribution={deleteContribution}
          loading={deleteLoading}
          onClose={() =>
            !deleteLoading &&
            setDeleteContribution(null)
          }
          onConfirm={handleDelete}
        />
      )}

    </div>
  );
};


/* =============================================================
   STAT CARD
============================================================= */

const StatCard = ({
  title,
  value,
  icon,
  color,
}) => {

  const styles = {
    blue: {
      icon: "bg-blue-100 text-blue-600",
    },

    green: {
      icon: "bg-emerald-100 text-emerald-600",
    },

    purple: {
      icon: "bg-purple-100 text-purple-600",
    },

    orange: {
      icon: "bg-orange-100 text-orange-600",
    },
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

      <div className="flex items-center justify-between">

        <div className="min-w-0">

          <p className="text-sm font-medium text-slate-500">
            {title}
          </p>

          <p className="mt-2 truncate text-2xl font-bold text-slate-900 sm:text-3xl">
            {value}
          </p>

        </div>

        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-sm font-bold ${styles[color].icon}`}
        >
          {icon}
        </div>

      </div>

    </div>
  );
};


/* =============================================================
   TABLE ROW
============================================================= */

const ContributionRow = ({
  contribution,
  onView,
  onDelete,
}) => {

  return (
    <tr className="transition hover:bg-slate-50">

      {/* Student */}

      <td className="px-6 py-4">

        <div className="flex items-center gap-3">

          <StudentAvatar
            name={contribution.student_name}
          />

          <div>

            <p className="font-semibold text-slate-900">
              {contribution.student_name}
            </p>

            <p className="text-xs text-slate-500">
              Contribution #{contribution.id}
            </p>

          </div>

        </div>

      </td>

      {/* Admission */}

      <td className="px-6 py-4">

        <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-sm font-medium text-slate-700">
          {contribution.admission_number}
        </span>

      </td>

      {/* Amount */}

      <td className="px-6 py-4">

        <span className="font-bold text-emerald-600">
          KES{" "}
          {Number(
            contribution.amount || 0
          ).toLocaleString()}
        </span>

      </td>

      {/* Contribution date */}

      <td className="px-6 py-4 text-sm text-slate-600">
        {formatDate(
          contribution.contribution_date
        )}
      </td>

      {/* Created */}

      <td className="px-6 py-4 text-sm text-slate-500">
        {formatDateTime(
          contribution.created_at
        )}
      </td>

      {/* Actions */}

      <td className="px-6 py-4">

        <div className="flex justify-end gap-2">

          <button
            type="button"
            onClick={onView}
            className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-600 transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-600"
          >
            View
          </button>

          <button
            type="button"
            onClick={onDelete}
            className="rounded-lg border border-red-200 px-3 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50"
          >
            Delete
          </button>

        </div>

      </td>

    </tr>
  );
};


/* =============================================================
   MOBILE CARD
============================================================= */

const ContributionCard = ({
  contribution,
  onView,
  onDelete,
}) => {

  return (
    <div className="rounded-xl border border-slate-200 p-4">

      <div className="flex items-start justify-between gap-3">

        <div className="flex min-w-0 items-center gap-3">

          <StudentAvatar
            name={contribution.student_name}
          />

          <div className="min-w-0">

            <h3 className="truncate font-semibold text-slate-900">
              {contribution.student_name}
            </h3>

            <p className="text-sm text-slate-500">
              {contribution.admission_number}
            </p>

          </div>

        </div>

        <span className="shrink-0 rounded-lg bg-emerald-50 px-2 py-1 text-xs font-bold text-emerald-600">
          KES{" "}
          {Number(
            contribution.amount || 0
          ).toLocaleString()}
        </span>

      </div>

      <div className="mt-4 grid grid-cols-2 gap-3">

        <div className="rounded-lg bg-slate-50 p-3">

          <p className="text-xs text-slate-400">
            Contribution Date
          </p>

          <p className="mt-1 text-sm font-semibold text-slate-700">
            {formatDate(
              contribution.contribution_date
            )}
          </p>

        </div>

        <div className="rounded-lg bg-slate-50 p-3">

          <p className="text-xs text-slate-400">
            Contribution ID
          </p>

          <p className="mt-1 text-sm font-semibold text-slate-700">
            #{contribution.id}
          </p>

        </div>

      </div>

      <div className="mt-4 grid grid-cols-2 gap-2">

        <button
          type="button"
          onClick={onView}
          className="rounded-lg bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-600"
        >
          View
        </button>

        <button
          type="button"
          onClick={onDelete}
          className="rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-red-600"
        >
          Delete
        </button>

      </div>

    </div>
  );
};


/* =============================================================
   AVATAR
============================================================= */

const StudentAvatar = ({ name }) => {

  const initials = String(name || "")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");

  return (
    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-sm font-bold text-emerald-700">
      {initials || "ST"}
    </div>
  );
};


/* =============================================================
   VIEW MODAL
============================================================= */

const ContributionDetailsModal = ({
  contribution,
  onClose,
}) => {

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-sm"
      onClick={onClose}
    >

      <div
        className="w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >

        {/* Header */}

        <div className="border-b border-slate-200 p-6">

          <div className="flex items-start justify-between">

            <div>

              <p className="text-sm font-semibold text-emerald-600">
                Contribution Record
              </p>

              <h2 className="mt-1 text-xl font-bold text-slate-900">
                Contribution Details
              </h2>

            </div>

            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
            >
              ✕
            </button>

          </div>

        </div>

        {/* Content */}

        <div className="p-6">

          {/* Student */}

          <div className="flex items-center gap-4">

            <StudentAvatar
              name={contribution.student_name}
            />

            <div>

              <h3 className="text-lg font-bold text-slate-900">
                {contribution.student_name}
              </h3>

              <p className="text-sm text-slate-500">
                {contribution.admission_number}
              </p>

            </div>

          </div>

          {/* Amount */}

          <div className="mt-6 rounded-2xl bg-emerald-50 p-5">

            <p className="text-sm font-medium text-emerald-700">
              Contribution Amount
            </p>

            <p className="mt-1 text-3xl font-bold text-emerald-700">
              KES{" "}
              {Number(
                contribution.amount || 0
              ).toLocaleString()}
            </p>

          </div>

          {/* Details */}

          <div className="mt-5 grid gap-3 sm:grid-cols-2">

            <DetailItem
              label="Contribution ID"
              value={`#${contribution.id}`}
            />

            <DetailItem
              label="Admission Number"
              value={
                contribution.admission_number
              }
            />

            <DetailItem
              label="Contribution Date"
              value={formatDate(
                contribution.contribution_date
              )}
            />

            <DetailItem
              label="Recorded On"
              value={formatDateTime(
                contribution.created_at
              )}
            />

          </div>

        </div>

        {/* Footer */}

        <div className="border-t border-slate-200 bg-slate-50 p-4">

          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            Close
          </button>

        </div>

      </div>

    </div>
  );
};


/* =============================================================
   DETAIL ITEM
============================================================= */

const DetailItem = ({
  label,
  value,
}) => {

  return (
    <div className="rounded-xl bg-slate-50 p-4">

      <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
        {label}
      </p>

      <p className="mt-1 font-semibold text-slate-900">
        {value || "-"}
      </p>

    </div>
  );
};


/* =============================================================
   DELETE MODAL
============================================================= */

const DeleteContributionModal = ({
  contribution,
  loading,
  onClose,
  onConfirm,
}) => {

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >

      <div
        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >

        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600">
          !
        </div>

        <h2 className="mt-5 text-xl font-bold text-slate-900">
          Delete contribution?
        </h2>

        <p className="mt-2 text-sm leading-6 text-slate-500">

          Are you sure you want to delete the contribution of{" "}

          <span className="font-semibold text-slate-800">
            KES{" "}
            {Number(
              contribution.amount || 0
            ).toLocaleString()}
          </span>{" "}

          made by{" "}

          <span className="font-semibold text-slate-800">
            {contribution.student_name}
          </span>
          ?

          <br />

          <span className="mt-2 inline-block text-red-600">
            The student's contribution total will also be recalculated.
          </span>

        </p>

        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">

          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onConfirm}
            disabled={loading}
            className="rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading
              ? "Deleting..."
              : "Yes, Delete"}
          </button>

        </div>

      </div>

    </div>
  );
};


/* =============================================================
   EMPTY STATE
============================================================= */

const EmptyState = ({
  hasFilters,
  clearFilters,
}) => {

  return (
    <div className="flex min-h-[350px] flex-col items-center justify-center px-6 text-center">

      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 text-2xl">
        💰
      </div>

      <h3 className="mt-4 text-lg font-semibold text-slate-900">

        {hasFilters
          ? "No matching contributions"
          : "No contributions yet"}

      </h3>

      <p className="mt-1 max-w-sm text-sm text-slate-500">

        {hasFilters
          ? "Try changing your search or date filter."
          : "Recorded contributions will appear here."}

      </p>

      {hasFilters && (
        <button
          type="button"
          onClick={clearFilters}
          className="mt-4 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
        >
          Clear Filters
        </button>
      )}

    </div>
  );
};


/* =============================================================
   DATE FORMATTERS
============================================================= */

const formatDate = (date) => {

  if (!date) return "-";

  return new Date(date).toLocaleDateString(
    "en-KE",
    {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }
  );
};


const formatDateTime = (date) => {

  if (!date) return "-";

  return new Date(date).toLocaleDateString(
    "en-KE",
    {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }
  );
};


export default ViewContributions;
