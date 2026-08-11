import {
  useEffect,
  useState
} from "react";

import {
  X
} from "lucide-react";

import toast from "react-hot-toast";

import Input from "../common/Input.jsx";
import Button from "../common/Button.jsx";

const initialForm = {
  title: "",
  description: "",
  duration: "",
  totalMarks: "",
  passingMarks: "",
  status: "DRAFT"
};

const ExamForm = ({
  exam = null,
  onSubmit,
  onClose,
  loading = false
}) => {
  const [form, setForm] =
    useState(initialForm);

  const [
    errors,
    setErrors
  ] = useState({});

  useEffect(() => {
    if (exam) {
      setForm({
        title: exam.title || "",
        description:
          exam.description || "",
        duration:
          exam.duration ?? "",
        totalMarks:
          exam.totalMarks ?? "",
        passingMarks:
          exam.passingMarks ?? "",
        status:
          exam.status || "DRAFT"
      });

      return;
    }

    setForm(initialForm);
  }, [exam]);

  const handleChange = (event) => {
    const {
      name,
      value
    } = event.target;

    setForm((current) => ({
      ...current,
      [name]: value
    }));

    setErrors((current) => ({
      ...current,
      [name]: ""
    }));
  };

  const validate = () => {
    const nextErrors = {};

    if (!form.title.trim()) {
      nextErrors.title =
        "Exam title is required";
    }

    if (
      !form.duration ||
      Number(form.duration) <= 0
    ) {
      nextErrors.duration =
        "Duration must be greater than 0";
    }

    if (
      !form.totalMarks ||
      Number(form.totalMarks) <= 0
    ) {
      nextErrors.totalMarks =
        "Total marks must be greater than 0";
    }

    if (
      !form.passingMarks ||
      Number(form.passingMarks) < 0
    ) {
      nextErrors.passingMarks =
        "Passing marks are required";
    }

    if (
      Number(form.passingMarks) >
      Number(form.totalMarks)
    ) {
      nextErrors.passingMarks =
        "Passing marks cannot exceed total marks";
    }

    setErrors(nextErrors);

    return (
      Object.keys(nextErrors).length ===
      0
    );
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!validate()) {
      return;
    }

    try {
      await onSubmit({
        title: form.title.trim(),
        description:
          form.description.trim(),
        duration: Number(
          form.duration
        ),
        totalMarks: Number(
          form.totalMarks
        ),
        passingMarks: Number(
          form.passingMarks
        ),
        status: form.status
      });
    } catch (error) {
      toast.error(
        error?.message ||
          "Unable to save exam"
      );
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-900">
              {exam
                ? "Edit Exam"
                : "Create Exam"}
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              Configure the assessment details.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-5 p-6"
        >
          <Input
            id="title"
            name="title"
            label="Exam title"
            placeholder="Enter exam title"
            value={form.title}
            onChange={handleChange}
            error={errors.title}
          />

          <div className="space-y-1.5">
            <label
              htmlFor="description"
              className="block text-sm font-medium text-slate-700"
            >
              Description
            </label>

            <textarea
              id="description"
              name="description"
              rows={4}
              value={form.description}
              onChange={handleChange}
              placeholder="Describe the examination..."
              className="w-full resize-none rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-500 focus:ring-4 focus:ring-slate-100"
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-3">
            <Input
              id="duration"
              name="duration"
              label="Duration (minutes)"
              type="number"
              min="1"
              value={form.duration}
              onChange={handleChange}
              error={errors.duration}
            />

            <Input
              id="totalMarks"
              name="totalMarks"
              label="Total marks"
              type="number"
              min="1"
              value={form.totalMarks}
              onChange={handleChange}
              error={errors.totalMarks}
            />

            <Input
              id="passingMarks"
              name="passingMarks"
              label="Passing marks"
              type="number"
              min="0"
              value={form.passingMarks}
              onChange={handleChange}
              error={
                errors.passingMarks
              }
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="status"
              className="block text-sm font-medium text-slate-700"
            >
              Status
            </label>

            <select
              id="status"
              name="status"
              value={form.status}
              onChange={handleChange}
              className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-slate-500 focus:ring-4 focus:ring-slate-100"
            >
              <option value="DRAFT">
                Draft
              </option>

              <option value="PUBLISHED">
                Published
              </option>

              <option value="CLOSED">
                Closed
              </option>
            </select>
          </div>

          <div className="flex justify-end gap-3 border-t border-slate-200 pt-5">
            <Button
              type="button"
              variant="secondary"
              onClick={onClose}
              disabled={loading}
            >
              Cancel
            </Button>

            <Button
              type="submit"
              loading={loading}
            >
              {exam
                ? "Save Changes"
                : "Create Exam"}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ExamForm;