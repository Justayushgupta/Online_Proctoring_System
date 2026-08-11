import {
  Edit3,
  Eye,
  Trash2
} from "lucide-react";

import {
  Link
} from "react-router-dom";

import ExamStatusBadge from "./ExamStatusBadge.jsx";

import {
  formatDate
} from "../../utils/helpers.js";

const ExamTable = ({
  exams,
  onEdit,
  onDelete,
  loading
}) => {
  if (loading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3, 4, 5].map(
          (item) => (
            <div
              key={item}
              className="h-16 animate-pulse rounded-lg bg-slate-100"
            />
          )
        )}
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[900px] text-left">
        <thead>
          <tr className="border-b border-slate-200 bg-slate-50">
            <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
              Exam
            </th>

            <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
              Duration
            </th>

            <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
              Marks
            </th>

            <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
              Passing
            </th>

            <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
              Status
            </th>

            <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500">
              Created
            </th>

            <th className="px-5 py-3 text-right text-xs font-semibold uppercase tracking-wide text-slate-500">
              Actions
            </th>
          </tr>
        </thead>

        <tbody className="divide-y divide-slate-100">
          {exams.map((exam) => (
            <tr
              key={exam._id}
              className="transition hover:bg-slate-50"
            >
              <td className="px-5 py-4">
                <div>
                  <p className="max-w-64 truncate text-sm font-semibold text-slate-900">
                    {exam.title}
                  </p>

                  {exam.description && (
                    <p className="mt-1 max-w-72 truncate text-xs text-slate-500">
                      {exam.description}
                    </p>
                  )}
                </div>
              </td>

              <td className="px-5 py-4 text-sm text-slate-600">
                {exam.duration} min
              </td>

              <td className="px-5 py-4 text-sm font-medium text-slate-700">
                {exam.totalMarks}
              </td>

              <td className="px-5 py-4 text-sm text-slate-600">
                {exam.passingMarks}
              </td>

              <td className="px-5 py-4">
                <ExamStatusBadge
                  status={exam.status}
                />
              </td>

              <td className="px-5 py-4 text-sm text-slate-500">
                {formatDate(
                  exam.createdAt
                )}
              </td>

              <td className="px-5 py-4">
                <div className="flex justify-end gap-1">
                  <Link
                    to={`/admin/exams/${exam._id}`}
                    className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                    title="View exam"
                  >
                    <Eye className="h-4 w-4" />
                  </Link>

                  <button
                    type="button"
                    onClick={() =>
                      onEdit(exam)
                    }
                    className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                    title="Edit exam"
                  >
                    <Edit3 className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      onDelete(exam)
                    }
                    className="rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-600"
                    title="Delete exam"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ExamTable;