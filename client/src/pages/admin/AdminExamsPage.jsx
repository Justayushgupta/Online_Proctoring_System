import {
  useEffect,
  useMemo,
  useState
} from "react";

import {
  Plus,
  Search,
  RefreshCw,
  FileText
} from "lucide-react";

import toast from "react-hot-toast";

import AdminLayout from "../../components/layout/AdminLayout.jsx";

import Button from "../../components/common/Button.jsx";
import EmptyState from "../../components/common/EmptyState.jsx";

import ExamForm from "../../components/admin/ExamForm.jsx";
import ExamTable from "../../components/admin/ExamTable.jsx";

import {
  getExams,
  createExam,
  updateExam,
  deleteExam
} from "../../services/examService.js";

const AdminExamsPage = () => {
  const [exams, setExams] =
    useState([]);

  const [loading, setLoading] =
    useState(true);

  const [
    formLoading,
    setFormLoading
  ] = useState(false);

  const [
    formOpen,
    setFormOpen
  ] = useState(false);

  const [
    selectedExam,
    setSelectedExam
  ] = useState(null);

  const [
    search,
    setSearch
  ] = useState("");

  const loadExams = async () => {
    try {
      setLoading(true);

      const response =
        await getExams();

      setExams(
        response.data.exams || []
      );
    } catch (error) {
      toast.error(
        error?.message ||
          "Unable to load exams"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadExams();
  }, []);

  const filteredExams = useMemo(() => {
    const query =
      search.trim().toLowerCase();

    if (!query) {
      return exams;
    }

    return exams.filter((exam) =>
      [
        exam.title,
        exam.description,
        exam.status
      ]
        .filter(Boolean)
        .some((value) =>
          String(value)
            .toLowerCase()
            .includes(query)
        )
    );
  }, [exams, search]);

  const handleCreate = () => {
    setSelectedExam(null);
    setFormOpen(true);
  };

  const handleEdit = (exam) => {
    setSelectedExam(exam);
    setFormOpen(true);
  };

  const handleCloseForm = () => {
    if (formLoading) {
      return;
    }

    setFormOpen(false);
    setSelectedExam(null);
  };

  const handleSubmit = async (
    data
  ) => {
    try {
      setFormLoading(true);

      if (selectedExam) {
        const response =
          await updateExam(
            selectedExam._id,
            data
          );

        const updatedExam =
          response.data.exam;

        setExams((current) =>
          current.map((exam) =>
            exam._id ===
            selectedExam._id
              ? updatedExam
              : exam
          )
        );

        toast.success(
          "Exam updated successfully"
        );
      } else {
        const response =
          await createExam(data);

        setExams((current) => [
          response.data.exam,
          ...current
        ]);

        toast.success(
          "Exam created successfully"
        );
      }

      handleCloseForm();
    } catch (error) {
      toast.error(
        error?.message ||
          "Unable to save exam"
      );
    } finally {
      setFormLoading(false);
    }
  };

  const handleDelete = async (
    exam
  ) => {
    const confirmed =
      window.confirm(
        `Delete "${exam.title}"? This action cannot be undone.`
      );

    if (!confirmed) {
      return;
    }

    try {
      await deleteExam(
        exam._id
      );

      setExams((current) =>
        current.filter(
          (item) =>
            item._id !== exam._id
        )
      );

      toast.success(
        "Exam deleted successfully"
      );
    } catch (error) {
      toast.error(
        error?.message ||
          "Unable to delete exam"
      );
    }
  };

  return (
    <AdminLayout>
      <div className="mx-auto max-w-[1600px] p-4 sm:p-6 lg:p-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Exams
            </h1>

            <p className="mt-1 text-sm text-slate-500">
              Create and manage online assessments.
            </p>
          </div>

          <Button
            onClick={handleCreate}
          >
            <Plus className="h-4 w-4" />
            Create Exam
          </Button>
        </div>

        <div className="mt-6 rounded-xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col gap-4 border-b border-slate-200 p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="relative w-full sm:max-w-sm">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />

              <input
                type="search"
                value={search}
                onChange={(event) =>
                  setSearch(
                    event.target.value
                  )
                }
                placeholder="Search exams..."
                className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-9 pr-3 text-sm outline-none placeholder:text-slate-400 focus:border-slate-500 focus:ring-4 focus:ring-slate-100"
              />
            </div>

            <Button
              variant="secondary"
              onClick={loadExams}
              loading={loading}
            >
              <RefreshCw className="h-4 w-4" />
              Refresh
            </Button>
          </div>

          {!loading &&
          filteredExams.length === 0 ? (
            <div className="p-5">
              <EmptyState
                title={
                  search
                    ? "No exams found"
                    : "No exams created"
                }
                description={
                  search
                    ? "Try another search term."
                    : "Create your first assessment to get started."
                }
                action={
                  !search ? (
                    <Button
                      onClick={
                        handleCreate
                      }
                    >
                      <Plus className="h-4 w-4" />
                      Create Exam
                    </Button>
                  ) : (
                    <FileText className="h-8 w-8 text-slate-300" />
                  )
                }
              />
            </div>
          ) : (
            <ExamTable
              exams={filteredExams}
              onEdit={handleEdit}
              onDelete={handleDelete}
              loading={loading}
            />
          )}
        </div>
      </div>

      {formOpen && (
        <ExamForm
          exam={selectedExam}
          onSubmit={handleSubmit}
          onClose={handleCloseForm}
          loading={formLoading}
        />
      )}
    </AdminLayout>
  );
};

export default AdminExamsPage;