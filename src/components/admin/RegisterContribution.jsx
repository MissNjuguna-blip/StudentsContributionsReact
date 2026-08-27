import { useEffect, useState } from "react";
import api from "../context/api/api";

const RegisterContribution = () => {
    // ============================================================
    // FORM STATE
    // ============================================================

    const [student, setStudent] = useState("");
    const [amount, setAmount] = useState("");

    // ============================================================
    // STUDENTS
    // ============================================================

    const [students, setStudents] = useState([]);
    const [loadingStudents, setLoadingStudents] = useState(false);

    // ============================================================
    // UI STATE
    // ============================================================

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // Backend returned student total
    const [studentTotal, setStudentTotal] = useState(null);


    // ============================================================
    // FETCH STUDENTS
    // ============================================================

    useEffect(() => {
        const fetchStudents = async () => {
            setLoadingStudents(true);
            setError("");

            try {
                const res = await api.get("students/students/");

                const data = Array.isArray(res.data)
                    ? res.data
                    : res.data.results || [];

                setStudents(data);

            } catch (error) {
                console.error(
                    "Error loading students:",
                    error
                );

                setError(
                    "Unable to load students. Please try again."
                );

            } finally {
                setLoadingStudents(false);
            }
        };

        fetchStudents();
    }, []);


    // ============================================================
    // SELECTED STUDENT
    // ============================================================

    const selectedStudent = students.find(
        (item) =>
            String(item.id) === String(student)
    );


    // ============================================================
    // FORMAT CURRENCY
    // ============================================================

    const formatCurrency = (value) => {
        if (!value) {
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
    // HANDLE SUBMIT
    // ============================================================

    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);
        setError("");
        setSuccess("");
        setStudentTotal(null);


        // --------------------------------------------------------
        // VALIDATION
        // --------------------------------------------------------

        if (!student) {
            setError(
                "Please select a student."
            );

            setLoading(false);
            return;
        }


        if (!amount || Number(amount) <= 0) {
            setError(
                "Contribution amount must be greater than zero."
            );

            setLoading(false);
            return;
        }


        // --------------------------------------------------------
        // DATA SENT TO DJANGO
        // --------------------------------------------------------

        const data = {
            student: Number(student),
            amount: amount,
        };


        try {

            const res = await api.post(
                "contributions/contributions",
                data
            );


            console.log(
                "Contribution response:",
                res.data
            );


            // ----------------------------------------------------
            // SUCCESS
            // ----------------------------------------------------

            setSuccess(
                "Contribution recorded successfully."
            );


            setStudentTotal(
                res.data.student_total
            );


            // Clear form
            setStudent("");
            setAmount("");


        } catch (error) {

            console.error(
                "Contribution error:",
                error
            );


            // ----------------------------------------------------
            // BACKEND ERRORS
            // ----------------------------------------------------

            if (error.response?.data) {

                const backendError =
                    error.response.data;


                if (
                    typeof backendError ===
                    "object"
                ) {

                    const messages =
                        Object.values(
                            backendError
                        )
                            .flat()
                            .join(" ");

                    setError(messages);

                } else {

                    setError(
                        backendError
                    );

                }

            } else {

                setError(
                    "Unable to record contribution. Please try again."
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
        <div className="w-full space-y-6">


            {/* ====================================================
                PAGE HEADER
            ===================================================== */}

            <div>

                <div className="flex items-center gap-3">

                    <div
                        className="
                            w-12 h-12
                            rounded-2xl
                            bg-emerald-100
                            text-emerald-600
                            flex
                            items-center
                            justify-center
                            shadow-sm
                        "
                    >
                        <i className="bi bi-cash-stack text-xl"></i>
                    </div>


                    <div>

                        <p
                            className="
                                text-xs
                                md:text-sm
                                font-bold
                                text-emerald-600
                                uppercase
                                tracking-wider
                            "
                        >
                            Contributions
                        </p>


                        <h1
                            className="
                                text-2xl
                                md:text-3xl
                                font-bold
                                text-slate-900
                            "
                        >
                            Register Contribution
                        </h1>

                    </div>

                </div>


                <p className="text-slate-500 mt-2">
                    Record a contribution made by a student.
                </p>

            </div>



            {/* ====================================================
                SUCCESS MESSAGE
            ===================================================== */}

            {success && (

                <div
                    className="
                        bg-emerald-50
                        border
                        border-emerald-200
                        rounded-2xl
                        p-4
                        flex
                        items-start
                        gap-3
                    "
                >

                    <div
                        className="
                            w-10 h-10
                            rounded-full
                            bg-emerald-100
                            text-emerald-600
                            flex
                            items-center
                            justify-center
                            shrink-0
                        "
                    >
                        <i className="bi bi-check-lg text-lg"></i>
                    </div>


                    <div>

                        <p className="font-semibold text-emerald-800">
                            {success}
                        </p>


                        {studentTotal && (

                            <p className="text-sm text-emerald-700 mt-1">

                                Updated student total:

                                <span className="font-bold ml-1">

                                    KES{" "}
                                    {formatCurrency(
                                        studentTotal
                                    )}

                                </span>

                            </p>

                        )}

                    </div>

                </div>

            )}



            {/* ====================================================
                ERROR MESSAGE
            ===================================================== */}

            {error && (

                <div
                    className="
                        bg-red-50
                        border
                        border-red-200
                        rounded-2xl
                        p-4
                        flex
                        items-start
                        gap-3
                    "
                >

                    <div
                        className="
                            w-10 h-10
                            rounded-full
                            bg-red-100
                            text-red-600
                            flex
                            items-center
                            justify-center
                            shrink-0
                        "
                    >
                        <i className="bi bi-exclamation-triangle"></i>
                    </div>


                    <div>

                        <p className="font-semibold text-red-800">
                            Unable to continue
                        </p>


                        <p className="text-sm text-red-700 mt-1">
                            {error}
                        </p>

                    </div>

                </div>

            )}



            {/* ====================================================
                MAIN CONTENT

                IMPORTANT:
                lg:grid-cols-3 means the summary only moves beside
                the form on large screens.

                On md screens, the form gets the full available
                width AFTER the sidebar.
            ===================================================== */}

            <div
                className="
                    grid
                    grid-cols-1
                    lg:grid-cols-3
                    gap-6
                    items-start
                "
            >


                {/* =================================================
                    CONTRIBUTION FORM
                ================================================== */}

                <div className="lg:col-span-2">

                    <div
                        className="
                            bg-white
                            rounded-2xl
                            border
                            border-slate-200
                            shadow-sm
                            overflow-hidden
                        "
                    >


                        {/* FORM HEADER */}

                        <div
                            className="
                                px-5
                                sm:px-6
                                py-5
                                border-b
                                border-slate-100
                                bg-white
                            "
                        >

                            <div className="flex items-center gap-3">

                                <div
                                    className="
                                        w-10 h-10
                                        rounded-xl
                                        bg-emerald-50
                                        text-emerald-600
                                        flex
                                        items-center
                                        justify-center
                                    "
                                >
                                    <i className="bi bi-wallet2"></i>
                                </div>


                                <div>

                                    <h2 className="font-bold text-slate-900">
                                        Contribution Details
                                    </h2>


                                    <p className="text-sm text-slate-500 mt-1">
                                        Enter the student's contribution
                                        information below.
                                    </p>

                                </div>

                            </div>

                        </div>



                        {/* =================================================
                            FORM
                        ================================================== */}

                        <form
                            onSubmit={handleSubmit}
                            className="
                                p-5
                                sm:p-6
                                space-y-6
                            "
                        >


                            {/* =================================================
                                STUDENT
                            ================================================== */}

                            <div>

                                <label
                                    htmlFor="student"
                                    className="
                                        block
                                        text-sm
                                        font-semibold
                                        text-slate-700
                                        mb-2
                                    "
                                >
                                    Student
                                </label>


                                <div className="relative">

                                    <i
                                        className="
                                            bi bi-person
                                            absolute
                                            left-4
                                            top-1/2
                                            -translate-y-1/2
                                            text-slate-400
                                            pointer-events-none
                                        "
                                    ></i>


                                    <select
                                        id="student"
                                        value={student}
                                        onChange={(e) =>
                                            setStudent(
                                                e.target.value
                                            )
                                        }
                                        disabled={
                                            loading ||
                                            loadingStudents
                                        }
                                        required
                                        className="
                                            w-full
                                            appearance-none
                                            pl-11
                                            pr-10
                                            py-3.5
                                            border
                                            border-slate-200
                                            rounded-xl
                                            bg-white
                                            text-slate-700
                                            outline-none
                                            transition
                                            focus:border-emerald-500
                                            focus:ring-4
                                            focus:ring-emerald-500/10
                                            disabled:bg-slate-100
                                            disabled:cursor-not-allowed
                                        "
                                    >

                                        <option value="">

                                            {loadingStudents
                                                ? "Loading students..."
                                                : "Select a student"}

                                        </option>


                                        {students.map(
                                            (item) => (

                                                <option
                                                    key={item.id}
                                                    value={item.id}
                                                >

                                                    {item.first_name}{" "}
                                                    {item.second_name}
                                                    {" — "}
                                                    {item.admission_number}

                                                </option>

                                            )
                                        )}

                                    </select>


                                    <i
                                        className="
                                            bi bi-chevron-down
                                            absolute
                                            right-4
                                            top-1/2
                                            -translate-y-1/2
                                            text-slate-400
                                            pointer-events-none
                                        "
                                    ></i>

                                </div>

                            </div>



                            {/* =================================================
                                SELECTED STUDENT PREVIEW
                            ================================================== */}

                            {selectedStudent && (

                                <div
                                    className="
                                        rounded-xl
                                        bg-emerald-50
                                        border
                                        border-emerald-100
                                        p-4
                                    "
                                >

                                    <div className="flex items-center gap-4">

                                        <div
                                            className="
                                                w-12 h-12
                                                rounded-full
                                                bg-gradient-to-br
                                                from-emerald-500
                                                to-teal-600
                                                text-white
                                                flex
                                                items-center
                                                justify-center
                                                text-lg
                                                font-bold
                                                shrink-0
                                            "
                                        >

                                            {selectedStudent
                                                .first_name
                                                ?.charAt(0)
                                                ?.toUpperCase()}

                                        </div>


                                        <div className="flex-1 min-w-0">

                                            <p
                                                className="
                                                    font-bold
                                                    text-slate-900
                                                    truncate
                                                "
                                            >

                                                {
                                                    selectedStudent.first_name
                                                }{" "}

                                                {
                                                    selectedStudent.second_name
                                                }

                                            </p>


                                            <p className="text-sm text-slate-500">

                                                Admission Number:{" "}

                                                {
                                                    selectedStudent.admission_number
                                                }

                                            </p>

                                        </div>


                                        <i
                                            className="
                                                bi
                                                bi-check-circle-fill
                                                text-emerald-600
                                                text-xl
                                            "
                                        ></i>

                                    </div>

                                </div>

                            )}



                            {/* =================================================
                                AMOUNT
                            ================================================== */}

                            <div>

                                <label
                                    htmlFor="amount"
                                    className="
                                        block
                                        text-sm
                                        font-semibold
                                        text-slate-700
                                        mb-2
                                    "
                                >
                                    Contribution Amount
                                </label>


                                <div className="relative">

                                    <span
                                        className="
                                            absolute
                                            left-4
                                            top-1/2
                                            -translate-y-1/2
                                            text-sm
                                            font-bold
                                            text-slate-500
                                            pointer-events-none
                                        "
                                    >
                                        KES
                                    </span>


                                    <input
                                        id="amount"
                                        type="number"
                                        min="0.01"
                                        step="0.01"
                                        value={amount}
                                        onChange={(e) =>
                                            setAmount(
                                                e.target.value
                                            )
                                        }
                                        placeholder="0.00"
                                        disabled={loading}
                                        required
                                        className="
                                            w-full
                                            pl-16
                                            pr-4
                                            py-3.5
                                            border
                                            border-slate-200
                                            rounded-xl
                                            outline-none
                                            transition
                                            focus:border-emerald-500
                                            focus:ring-4
                                            focus:ring-emerald-500/10
                                            disabled:bg-slate-100
                                            disabled:cursor-not-allowed
                                        "
                                    />

                                </div>


                                <p className="text-xs text-slate-400 mt-2">
                                    Enter the exact amount received.
                                </p>

                            </div>



                            {/* =================================================
                                SUBMIT
                            ================================================== */}

                            <div
                                className="
                                    pt-5
                                    border-t
                                    border-slate-100
                                "
                            >

                                <button
                                    type="submit"
                                    disabled={
                                        loading ||
                                        loadingStudents
                                    }
                                    className="
                                        w-full
                                        sm:w-auto
                                        px-8
                                        py-3.5
                                        bg-gradient-to-r
                                        from-emerald-600
                                        to-teal-600
                                        text-white
                                        font-semibold
                                        rounded-xl
                                        shadow-lg
                                        shadow-emerald-600/20
                                        hover:from-emerald-700
                                        hover:to-teal-700
                                        hover:shadow-xl
                                        transition
                                        disabled:opacity-60
                                        disabled:cursor-not-allowed
                                        flex
                                        items-center
                                        justify-center
                                        gap-3
                                    "
                                >

                                    {loading ? (

                                        <>

                                            <span
                                                className="
                                                    w-5 h-5
                                                    border-2
                                                    border-white/30
                                                    border-t-white
                                                    rounded-full
                                                    animate-spin
                                                "
                                            ></span>

                                            Recording...

                                        </>

                                    ) : (

                                        <>

                                            <i className="bi bi-check2-circle"></i>

                                            Record Contribution

                                        </>

                                    )}

                                </button>

                            </div>

                        </form>

                    </div>

                </div>



                {/* ====================================================
                    RIGHT SIDE SUMMARY
                ===================================================== */}

                <div className="space-y-6">


                    {/* =================================================
                        PAYMENT SUMMARY
                    ================================================== */}

                    <div
                        className="
                            bg-gradient-to-br
                            from-emerald-600
                            to-teal-700
                            rounded-2xl
                            p-6
                            text-white
                            shadow-lg
                        "
                    >

                        <div className="flex items-center justify-between">

                            <div>

                                <p className="text-emerald-100 text-sm">
                                    Payment Summary
                                </p>

                                <h2 className="text-xl font-bold mt-1">
                                    New Contribution
                                </h2>

                            </div>


                            <div
                                className="
                                    w-11 h-11
                                    rounded-xl
                                    bg-white/15
                                    flex
                                    items-center
                                    justify-center
                                "
                            >
                                <i className="bi bi-wallet2 text-xl"></i>
                            </div>

                        </div>



                        {/* AMOUNT */}

                        <div className="mt-8">

                            <p className="text-emerald-100 text-sm">
                                Amount
                            </p>

                            <p className="text-3xl font-bold mt-1">

                                KES{" "}

                                {formatCurrency(amount)}

                            </p>

                        </div>



                        {/* STUDENT */}

                        <div
                            className="
                                mt-6
                                pt-5
                                border-t
                                border-white/20
                            "
                        >

                            <p className="text-emerald-100 text-sm">
                                Student
                            </p>


                            <p className="font-semibold mt-1">

                                {selectedStudent
                                    ? `${selectedStudent.first_name} ${selectedStudent.second_name}`
                                    : "No student selected"}

                            </p>


                            {selectedStudent && (

                                <p className="text-sm text-emerald-100 mt-1">

                                    {
                                        selectedStudent.admission_number
                                    }

                                </p>

                            )}

                        </div>

                    </div>



                    {/* =================================================
                        IMPORTANT INFORMATION
                    ================================================== */}

                    <div
                        className="
                            bg-white
                            border
                            border-slate-200
                            rounded-2xl
                            p-6
                            shadow-sm
                        "
                    >

                        <div className="flex items-center gap-3 mb-5">

                            <div
                                className="
                                    w-10 h-10
                                    rounded-xl
                                    bg-blue-50
                                    text-blue-600
                                    flex
                                    items-center
                                    justify-center
                                "
                            >
                                <i className="bi bi-info-circle"></i>
                            </div>


                            <div>

                                <h3 className="font-bold text-slate-900">
                                    Important
                                </h3>

                                <p className="text-xs text-slate-400">
                                    Before submitting
                                </p>

                            </div>

                        </div>



                        <div className="space-y-4">

                            <div className="flex gap-3">

                                <i
                                    className="
                                        bi
                                        bi-check-circle-fill
                                        text-emerald-500
                                        mt-0.5
                                    "
                                ></i>

                                <p className="text-sm text-slate-500">
                                    Make sure you select the correct
                                    student.
                                </p>

                            </div>


                            <div className="flex gap-3">

                                <i
                                    className="
                                        bi
                                        bi-check-circle-fill
                                        text-emerald-500
                                        mt-0.5
                                    "
                                ></i>

                                <p className="text-sm text-slate-500">
                                    Enter the exact amount received.
                                </p>

                            </div>


                            <div className="flex gap-3">

                                <i
                                    className="
                                        bi
                                        bi-check-circle-fill
                                        text-emerald-500
                                        mt-0.5
                                    "
                                ></i>

                                <p className="text-sm text-slate-500">
                                    The student's total will
                                    automatically be updated.
                                </p>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
};

export default RegisterContribution;