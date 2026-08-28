import { useState } from "react";
import api from "../context/api/api";

const RegisterStudents = () => {
    const [admissionNumber, setAdmissionNumber] = useState("");
    const [firstName, setFirstName] = useState("");
    const [secondName, setSecondName] = useState("");

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [registeredStudent, setRegisteredStudent] = useState(null);


    // ============================================================
    // RESET FORM
    // ============================================================

    const resetForm = () => {
        setAdmissionNumber("");
        setFirstName("");
        setSecondName("");
    };


    // ============================================================
    // HANDLE SUBMIT
    // ============================================================

    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);
        setError("");
        setSuccess("");
        setRegisteredStudent(null);


        // ========================================================
        // FRONTEND VALIDATION
        // ========================================================

        if (!admissionNumber.trim()) {
            setError("Please enter the student's admission number.");
            setLoading(false);
            return;
        }

        if (!firstName.trim()) {
            setError("Please enter the student's first name.");
            setLoading(false);
            return;
        }

        if (!secondName.trim()) {
            setError("Please enter the student's second name.");
            setLoading(false);
            return;
        }


        // ========================================================
        // DATA SENT TO DJANGO
        // ========================================================

        const data = {
            admission_number: admissionNumber.trim(),
            first_name: firstName.trim(),
            second_name: secondName.trim(),
        };


        try {

            const res = await api.post(
                "students/students/",
                data
            );

            console.log(
                "Student registration response:",
                res.data
            );


            // ====================================================
            // SUCCESS
            // ====================================================

            setSuccess(
                "Student registered successfully."
            );

            setRegisteredStudent(
                res.data
            );

            resetForm();


        } catch (error) {

            console.error(
                "Student registration error:",
                error
            );


            // ====================================================
            // BACKEND ERRORS
            // ====================================================

            if (error.response?.data) {

                const backendError =
                    error.response.data;


                if (
                    typeof backendError === "object"
                ) {

                    const messages =
                        Object.entries(
                            backendError
                        )
                            .map(
                                ([field, messages]) =>
                                    `${field}: ${
                                        Array.isArray(messages)
                                            ? messages.join(" ")
                                            : messages
                                    }`
                            )
                            .join(" ");


                    setError(messages);

                } else {

                    setError(
                        backendError
                    );

                }

            } else {

                setError(
                    "Unable to register student. Please check your connection and try again."
                );

            }

        } finally {

            setLoading(false);

        }
    };


    // ============================================================
    // UI
    // ============================================================

    return (

        <div className="w-full max-w-6xl mx-auto space-y-6">


            {/* ==================================================
                PAGE HEADER
            ================================================== */}

            <div>

                <div className="flex items-center gap-3">

                    <div className="w-11 h-11 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center">

                        <i className="bi bi-person-plus-fill text-xl"></i>

                    </div>


                    <div>

                        <p className="text-sm font-semibold text-emerald-600 uppercase tracking-wide">

                            Students

                        </p>


                        <h1 className="text-2xl md:text-3xl font-bold text-slate-900">

                            Register Student

                        </h1>

                    </div>

                </div>


                <p className="text-slate-500 mt-2">

                    Add a new student to the contributions management system.

                </p>

            </div>


            {/* ==================================================
                SUCCESS MESSAGE
            ================================================== */}

            {success && (

                <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex items-start gap-3">

                    <div className="w-9 h-9 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center flex-shrink-0">

                        <i className="bi bi-check-lg"></i>

                    </div>


                    <div className="min-w-0">

                        <p className="font-semibold text-emerald-800">

                            {success}

                        </p>


                        {registeredStudent && (

                            <p className="text-sm text-emerald-700 mt-1">

                                {registeredStudent.full_name ||
                                    `${registeredStudent.first_name} ${registeredStudent.second_name}`}

                                {" • "}

                                Admission No.{" "}

                                <span className="font-semibold">

                                    {registeredStudent.admission_number}

                                </span>

                            </p>

                        )}

                    </div>

                </div>

            )}


            {/* ==================================================
                ERROR MESSAGE
            ================================================== */}

            {error && (

                <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex items-start gap-3">

                    <div className="w-9 h-9 rounded-full bg-red-100 text-red-600 flex items-center justify-center flex-shrink-0">

                        <i className="bi bi-exclamation-triangle"></i>

                    </div>


                    <div className="min-w-0">

                        <p className="font-semibold text-red-800">

                            Unable to register student

                        </p>


                        <p className="text-sm text-red-700 mt-1">

                            {error}

                        </p>

                    </div>

                </div>

            )}


            {/* ==================================================
                CONTENT GRID
            ================================================== */}

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">


                {/* ==================================================
                    REGISTRATION FORM
                ================================================== */}

                <div className="xl:col-span-2">

                    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">


                        {/* Card Header */}

                        <div className="px-6 py-5 border-b border-slate-100">

                            <div className="flex items-center gap-3">

                                <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">

                                    <i className="bi bi-person-vcard"></i>

                                </div>


                                <div>

                                    <h2 className="font-bold text-slate-900">

                                        Student Information

                                    </h2>

                                    <p className="text-sm text-slate-500 mt-1">

                                        Enter the student's details below.

                                    </p>

                                </div>

                            </div>

                        </div>


                        {/* Form */}

                        <form
                            onSubmit={handleSubmit}
                            className="p-6 space-y-6"
                        >


                            {/* ==================================================
                                ADMISSION NUMBER
                            ================================================== */}

                            <div>

                                <label
                                    htmlFor="admission_number"
                                    className="block text-sm font-semibold text-slate-700 mb-2"
                                >

                                    Admission Number

                                </label>


                                <div className="relative">

                                    <i className="bi bi-hash absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"></i>


                                    <input
                                        id="admission_number"
                                        type="text"
                                        value={admissionNumber}
                                        onChange={(e) =>
                                            setAdmissionNumber(
                                                e.target.value
                                            )
                                        }
                                        placeholder="e.g. 01"
                                        disabled={loading}
                                        required
                                        className="w-full pl-11 pr-4 py-3.5 border border-slate-200 rounded-xl outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 disabled:bg-slate-100 disabled:cursor-not-allowed"
                                    />

                                </div>


                                <p className="text-xs text-slate-400 mt-2">

                                    Enter the student's unique admission number.

                                </p>

                            </div>


                            {/* ==================================================
                                NAME GRID
                            ================================================== */}

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">


                                {/* FIRST NAME */}

                                <div>

                                    <label
                                        htmlFor="first_name"
                                        className="block text-sm font-semibold text-slate-700 mb-2"
                                    >

                                        First Name

                                    </label>


                                    <div className="relative">

                                        <i className="bi bi-person absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"></i>


                                        <input
                                            id="first_name"
                                            type="text"
                                            value={firstName}
                                            onChange={(e) =>
                                                setFirstName(
                                                    e.target.value
                                                )
                                            }
                                            placeholder="e.g. John"
                                            disabled={loading}
                                            required
                                            className="w-full pl-11 pr-4 py-3.5 border border-slate-200 rounded-xl outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 disabled:bg-slate-100 disabled:cursor-not-allowed"
                                        />

                                    </div>

                                </div>


                                {/* SECOND NAME */}

                                <div>

                                    <label
                                        htmlFor="second_name"
                                        className="block text-sm font-semibold text-slate-700 mb-2"
                                    >

                                        Second Name

                                    </label>


                                    <div className="relative">

                                        <i className="bi bi-person absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"></i>


                                        <input
                                            id="second_name"
                                            type="text"
                                            value={secondName}
                                            onChange={(e) =>
                                                setSecondName(
                                                    e.target.value
                                                )
                                            }
                                            placeholder="e.g. Doe"
                                            disabled={loading}
                                            required
                                            className="w-full pl-11 pr-4 py-3.5 border border-slate-200 rounded-xl outline-none transition focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 disabled:bg-slate-100 disabled:cursor-not-allowed"
                                        />

                                    </div>

                                </div>

                            </div>


                            {/* ==================================================
                                PREVIEW
                            ================================================== */}

                            {(firstName || secondName || admissionNumber) && (

                                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">

                                    <div className="flex items-center gap-4">


                                        {/* Avatar */}

                                        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 text-white flex items-center justify-center text-lg font-bold flex-shrink-0">

                                            {firstName
                                                ? firstName
                                                    .charAt(0)
                                                    .toUpperCase()
                                                : "S"}

                                        </div>


                                        {/* Information */}

                                        <div className="min-w-0">

                                            <p className="font-bold text-slate-900 truncate">

                                                {firstName || "First Name"}{" "}

                                                {secondName || "Second Name"}

                                            </p>


                                            <p className="text-sm text-slate-500">

                                                Admission No:{" "}

                                                <span className="font-medium text-slate-700">

                                                    {admissionNumber ||
                                                        "Not provided"}

                                                </span>

                                            </p>

                                        </div>

                                    </div>

                                </div>

                            )}


                            {/* ==================================================
                                BUTTONS
                            ================================================== */}

                            <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row gap-3 sm:justify-between">


                                {/* Clear */}

                                <button
                                    type="button"
                                    onClick={resetForm}
                                    disabled={loading}
                                    className="px-6 py-3.5 border border-slate-200 text-slate-600 font-semibold rounded-xl hover:bg-slate-50 transition disabled:opacity-50 disabled:cursor-not-allowed"
                                >

                                    <i className="bi bi-arrow-counterclockwise mr-2"></i>

                                    Clear Form

                                </button>


                                {/* Submit */}

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="px-8 py-3.5 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-semibold rounded-xl shadow-lg shadow-emerald-600/20 hover:from-emerald-700 hover:to-teal-700 hover:shadow-xl transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-3"
                                >

                                    {loading ? (

                                        <>

                                            <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>

                                            Registering...

                                        </>

                                    ) : (

                                        <>

                                            <i className="bi bi-person-plus-fill"></i>

                                            Register Student

                                        </>

                                    )}

                                </button>

                            </div>

                        </form>

                    </div>

                </div>


                {/* ==================================================
                    RIGHT SIDE
                ================================================== */}

                <div className="space-y-6">


                    {/* ==================================================
                        STUDENT PREVIEW CARD
                    ================================================== */}

                    <div className="bg-gradient-to-br from-emerald-600 to-teal-700 rounded-2xl p-6 text-white shadow-lg">

                        <div className="flex items-center justify-between">

                            <div>

                                <p className="text-emerald-100 text-sm">

                                    Student

                                </p>

                                <h2 className="text-xl font-bold mt-1">

                                    Registration Preview

                                </h2>

                            </div>


                            <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center">

                                <i className="bi bi-person-vcard text-xl"></i>

                            </div>

                        </div>


                        {/* Avatar */}

                        <div className="flex justify-center mt-7">

                            <div className="w-20 h-20 rounded-full bg-white/20 border-4 border-white/20 flex items-center justify-center text-3xl font-bold">

                                {firstName
                                    ? firstName
                                        .charAt(0)
                                        .toUpperCase()
                                    : "S"}

                            </div>

                        </div>


                        {/* Name */}

                        <div className="text-center mt-4">

                            <p className="text-xl font-bold">

                                {firstName || secondName
                                    ? `${firstName} ${secondName}`.trim()
                                    : "Student Name"}

                            </p>


                            <p className="text-sm text-emerald-100 mt-1">

                                Admission No.{" "}

                                {admissionNumber ||
                                    "Not provided"}

                            </p>

                        </div>


                        {/* Status */}

                        <div className="mt-6 pt-5 border-t border-white/20">

                            <div className="flex items-center justify-center gap-2">

                                <span className="w-2 h-2 rounded-full bg-emerald-300"></span>

                                <span className="text-sm text-emerald-100">

                                    Ready for registration

                                </span>

                            </div>

                        </div>

                    </div>


                    {/* ==================================================
                        INFORMATION CARD
                    ================================================== */}

                    <div className="bg-white border border-slate-200 rounded-2xl p-6">

                        <div className="flex items-center gap-3 mb-5">

                            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center">

                                <i className="bi bi-info-circle"></i>

                            </div>


                            <div>

                                <h3 className="font-bold text-slate-900">

                                    Registration Guide

                                </h3>

                                <p className="text-xs text-slate-400">

                                    Before submitting

                                </p>

                            </div>

                        </div>


                        <div className="space-y-4">


                            <div className="flex gap-3">

                                <i className="bi bi-check-circle-fill text-emerald-500 mt-0.5"></i>

                                <p className="text-sm text-slate-500">

                                    Ensure the admission number is correct.

                                </p>

                            </div>


                            <div className="flex gap-3">

                                <i className="bi bi-check-circle-fill text-emerald-500 mt-0.5"></i>

                                <p className="text-sm text-slate-500">

                                    Enter the student's official first and second names.

                                </p>

                            </div>


                            <div className="flex gap-3">

                                <i className="bi bi-check-circle-fill text-emerald-500 mt-0.5"></i>

                                <p className="text-sm text-slate-500">

                                    Admission numbers should uniquely identify each student.

                                </p>

                            </div>


                            <div className="flex gap-3">

                                <i className="bi bi-shield-check text-emerald-500 mt-0.5"></i>

                                <p className="text-sm text-slate-500">

                                    Only authorized administrators can register students.

                                </p>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
};

export default RegisterStudents;