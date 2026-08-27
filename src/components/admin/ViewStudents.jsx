import React, { useEffect, useMemo, useState } from "react";
import api from "../context/api/api";
// import api from "../api/api";

const ViewStudents = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  const [viewStudent, setViewStudent] = useState(null);
  const [deleteStudentData, setDeleteStudentData] = useState(null);
  const [deleteLoading, setDeleteLoading] = useState(false);

  const fetchStudents = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("students/students/");

      setStudents(response.data);
    } catch (err) {
      console.error("Failed to fetch students:", err);

      setError(
        err.response?.data?.detail ||
        "Unable to load students. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const filteredStudents = useMemo(() => {
    const query = search.toLowerCase().trim();

    if (!query) {
      return students;
    }

    return students.filter((student) =>
      [
        student.first_name,
        student.second_name,
        student.full_name,
        student.admission_number,
      ]
        .filter(Boolean)
        .some((value) =>
          String(value).toLowerCase().includes(query)
        )
    );
  }, [students, search]);

  const totalContributions = useMemo(() => {
    return students.reduce(
      (total, student) =>
        total + Number(student.total_contribution || 0),
      0
    );
  }, [students]);

  const handleDelete = async () => {
    if (!deleteStudentData) return;

    try {
      setDeleteLoading(true);

      await api.delete(
        `students/${deleteStudentData.id}/`
      );

      setStudents((current) =>
        current.filter(
          (student) =>
            student.id !== deleteStudentData.id
        )
      );

      setDeleteStudentData(null);
    } catch (err) {
      console.error("Failed to delete student:", err);

      alert(
        err.response?.data?.detail ||
        "Failed to delete student."
      );
    } finally {
      setDeleteLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">

        {/* ================= HEADER ================= */}
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

          <div>
            <p className="mb-1 text-sm font-semibold text-blue-600">
              Student Management
            </p>

            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Students
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              View and manage registered students.
            </p>
          </div>

          <button
            type="button"
            onClick={fetchStudents}
            disabled={loading}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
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

        {/* ================= STATISTICS ================= */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

          <StatCard
            title="Total Students"
            value={students.length}
            color="blue"
            icon={
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M17 20h5v-2a4 4 0 00-4-4h-1M9 20H4v-2a4 4 0 014-4h1m4-8a4 4 0 110 8 4 4 0 010-8zm6 4a3 3 0 100-6 3 3 0 000 6z"
                />
              </svg>
            }
          />

          <StatCard
            title="Search Results"
            value={filteredStudents.length}
            color="purple"
            icon={
              <svg
                className="h-6 w-6"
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
            }
          />

          <StatCard
            title="Total Contributions"
            value={`KES ${totalContributions.toLocaleString()}`}
            color="green"
            icon={
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M12 8c-1.657 0-3 1.12-3 2.5S10.343 13 12 13s3 1.12 3 2.5S13.657 18 12 18m0-10V6m0 12v-2m0-10a6 6 0 100 12 6 6 0 000-12z"
                />
              </svg>
            }
          />

        </div>

        {/* ================= STUDENTS ================= */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

          {/* Toolbar */}
          <div className="border-b border-slate-200 p-4 sm:p-5">

            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

              <div>
                <h2 className="text-lg font-bold text-slate-900">
                  Student Directory
                </h2>

                <p className="text-sm text-slate-500">
                  Search by name or admission number.
                </p>
              </div>

              <div className="relative w-full lg:max-w-md">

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
                  placeholder="Search students..."
                  className="w-full rounded-xl border border-slate-300 bg-slate-50 py-3 pl-10 pr-10 text-sm outline-none transition focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-100"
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

            </div>
          </div>

          {/* Loading */}
          {loading && (
            <div className="flex min-h-[350px] items-center justify-center">
              <div className="text-center">

                <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600" />

                <p className="mt-4 text-sm text-slate-500">
                  Loading students...
                </p>

              </div>
            </div>
          )}

          {/* Error */}
          {!loading && error && (
            <div className="m-5 rounded-xl border border-red-200 bg-red-50 p-5">

              <div className="flex gap-3">

                <div className="text-red-500">
                  ⚠
                </div>

                <div>
                  <h3 className="font-semibold text-red-800">
                    Unable to load students
                  </h3>

                  <p className="mt-1 text-sm text-red-600">
                    {error}
                  </p>

                  <button
                    onClick={fetchStudents}
                    className="mt-3 text-sm font-semibold text-red-700 underline"
                  >
                    Try again
                  </button>
                </div>

              </div>

            </div>
          )}

          {/* Empty */}
          {!loading &&
            !error &&
            filteredStudents.length === 0 && (
              <EmptyState search={search} />
            )}

          {/* Desktop */}
          {!loading &&
            !error &&
            filteredStudents.length > 0 && (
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
                        Contribution
                      </th>

                      <th className="px-6 py-4 text-left text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Registered
                      </th>

                      <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider text-slate-500">
                        Actions
                      </th>

                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100">

                    {filteredStudents.map((student) => (
                      <tr
                        key={student.id}
                        className="transition hover:bg-slate-50"
                      >

                        <td className="px-6 py-4">

                          <div className="flex items-center gap-3">

                            <StudentAvatar
                              student={student}
                            />

                            <div>
                              <p className="font-semibold text-slate-900">
                                {student.full_name}
                              </p>

                              <p className="text-xs text-slate-500">
                                Student #{student.id}
                              </p>
                            </div>

                          </div>

                        </td>

                        <td className="px-6 py-4">
                          <span className="rounded-lg bg-slate-100 px-3 py-1.5 text-sm font-medium text-slate-700">
                            {student.admission_number}
                          </span>
                        </td>

                        <td className="px-6 py-4">
                          <span className="font-semibold text-emerald-600">
                            KES{" "}
                            {Number(
                              student.total_contribution || 0
                            ).toLocaleString()}
                          </span>
                        </td>

                        <td className="px-6 py-4 text-sm text-slate-500">
                          {formatDate(student.created_at)}
                        </td>

                        <td className="px-6 py-4">

                          <div className="flex justify-end gap-2">

                            <button
                              onClick={() =>
                                setViewStudent(student)
                              }
                              className="rounded-lg border border-slate-200 px-3 py-2 text-sm font-semibold text-slate-600 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600"
                            >
                              View
                            </button>

                            <button
                              onClick={() =>
                                setDeleteStudentData(student)
                              }
                              className="rounded-lg border border-red-200 px-3 py-2 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                            >
                              Delete
                            </button>

                          </div>

                        </td>

                      </tr>
                    ))}

                  </tbody>

                </table>

              </div>
            )}

          {/* Mobile */}
          {!loading &&
            !error &&
            filteredStudents.length > 0 && (
              <div className="space-y-3 p-4 md:hidden">

                {filteredStudents.map((student) => (
                  <div
                    key={student.id}
                    className="rounded-xl border border-slate-200 p-4"
                  >

                    <div className="flex items-start justify-between gap-3">

                      <div className="flex items-center gap-3">

                        <StudentAvatar
                          student={student}
                        />

                        <div>
                          <h3 className="font-semibold text-slate-900">
                            {student.full_name}
                          </h3>

                          <p className="text-sm text-slate-500">
                            {student.admission_number}
                          </p>
                        </div>

                      </div>

                      <span className="rounded-lg bg-emerald-50 px-2 py-1 text-xs font-semibold text-emerald-600">
                        KES{" "}
                        {Number(
                          student.total_contribution || 0
                        ).toLocaleString()}
                      </span>

                    </div>

                    <div className="mt-4 grid grid-cols-2 gap-2">

                      <button
                        onClick={() =>
                          setViewStudent(student)
                        }
                        className="rounded-lg bg-blue-50 px-3 py-2 text-sm font-semibold text-blue-600"
                      >
                        View
                      </button>

                      <button
                        onClick={() =>
                          setDeleteStudentData(student)
                        }
                        className="rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-red-600"
                      >
                        Delete
                      </button>

                    </div>

                  </div>
                ))}

              </div>
            )}

        </div>

      </div>

      {/* ================= VIEW MODAL ================= */}
      {viewStudent && (
        <StudentDetailsModal
          student={viewStudent}
          onClose={() => setViewStudent(null)}
        />
      )}

      {/* ================= DELETE MODAL ================= */}
      {deleteStudentData && (
        <DeleteModal
          student={deleteStudentData}
          loading={deleteLoading}
          onClose={() =>
            !deleteLoading &&
            setDeleteStudentData(null)
          }
          onConfirm={handleDelete}
        />
      )}

    </div>
  );
};


/* =========================================================
   STAT CARD
========================================================= */

const StatCard = ({
  title,
  value,
  color,
  icon,
}) => {

  const colors = {
    blue: "bg-blue-100 text-blue-600",
    purple: "bg-purple-100 text-purple-600",
    green: "bg-emerald-100 text-emerald-600",
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

      <div className="flex items-center justify-between">

        <div>
          <p className="text-sm font-medium text-slate-500">
            {title}
          </p>

          <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
            {value}
          </h2>
        </div>

        <div
          className={`flex h-12 w-12 items-center justify-center rounded-xl ${colors[color]}`}
        >
          {icon}
        </div>

      </div>

    </div>
  );
};


/* =========================================================
   AVATAR
========================================================= */

const StudentAvatar = ({ student }) => {

  const first =
    student.first_name?.charAt(0)?.toUpperCase() || "";

  const second =
    student.second_name?.charAt(0)?.toUpperCase() || "";

  return (
    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700">
      {first}
      {second}
    </div>
  );
};


/* =========================================================
   EMPTY STATE
========================================================= */

const EmptyState = ({ search }) => {
  return (
    <div className="flex min-h-[350px] flex-col items-center justify-center px-6 text-center">

      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 text-2xl">
        👨‍🎓
      </div>

      <h3 className="mt-4 text-lg font-semibold text-slate-900">
        {search
          ? "No students found"
          : "No students registered"}
      </h3>

      <p className="mt-1 max-w-sm text-sm text-slate-500">
        {search
          ? "Try searching with a different name or admission number."
          : "Students will appear here once they are registered."}
      </p>

    </div>
  );
};


/* =========================================================
   VIEW STUDENT MODAL
========================================================= */

const StudentDetailsModal = ({
  student,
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

        <div className="border-b border-slate-200 p-6">

          <div className="flex items-start justify-between">

            <div>
              <p className="text-sm font-medium text-blue-600">
                Student Profile
              </p>

              <h2 className="mt-1 text-xl font-bold text-slate-900">
                Student Details
              </h2>
            </div>

            <button
              onClick={onClose}
              className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
            >
              ✕
            </button>

          </div>

        </div>

        <div className="p-6">

          <div className="flex items-center gap-4">

            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-100 text-xl font-bold text-blue-700">
              {student.first_name?.charAt(0)}
              {student.second_name?.charAt(0)}
            </div>

            <div>

              <h3 className="text-xl font-bold text-slate-900">
                {student.full_name}
              </h3>

              <p className="text-sm text-slate-500">
                Admission No. {student.admission_number}
              </p>

            </div>

          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">

            <DetailItem
              label="First Name"
              value={student.first_name}
            />

            <DetailItem
              label="Second Name"
              value={student.second_name}
            />

            <DetailItem
              label="Admission Number"
              value={student.admission_number}
            />

            <DetailItem
              label="Contribution"
              value={`KES ${Number(
                student.total_contribution || 0
              ).toLocaleString()}`}
              green
            />

            <DetailItem
              label="Registered"
              value={formatDate(student.created_at)}
            />

            <DetailItem
              label="Student ID"
              value={`#${student.id}`}
            />

          </div>

        </div>

        <div className="border-t border-slate-200 bg-slate-50 p-4">
          <button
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


/* =========================================================
   DETAIL ITEM
========================================================= */

const DetailItem = ({
  label,
  value,
  green = false,
}) => {

  return (
    <div className="rounded-xl bg-slate-50 p-4">

      <p className="text-xs font-medium uppercase tracking-wide text-slate-400">
        {label}
      </p>

      <p
        className={`mt-1 font-semibold ${
          green
            ? "text-emerald-600"
            : "text-slate-900"
        }`}
      >
        {value || "-"}
      </p>

    </div>
  );
};


/* =========================================================
   DELETE MODAL
========================================================= */

const DeleteModal = ({
  student,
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
          ⚠
        </div>

        <h2 className="mt-5 text-xl font-bold text-slate-900">
          Delete student?
        </h2>

        <p className="mt-2 text-sm leading-6 text-slate-500">
          Are you sure you want to delete{" "}
          <span className="font-semibold text-slate-800">
            {student.full_name}
          </span>
          ? This action cannot be undone.
        </p>

        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">

          <button
            type="button"
            onClick={onClose}
            disabled={loading}
            className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50 disabled:opacity-50"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onConfirm}
            disabled={loading}
            className="rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading
              ? "Deleting..."
              : "Yes, Delete Student"}
          </button>

        </div>

      </div>

    </div>
  );
};


/* =========================================================
   DATE FORMATTER
========================================================= */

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

export default ViewStudents;
