import { useState } from "react";

import {
  Eye,
  EyeOff
} from "lucide-react";

const PasswordInput = ({
  label,
  error,
  id,
  ...props
}) => {
  const [showPassword, setShowPassword] =
    useState(false);

  return (
    <div className="space-y-1.5">
      <label
        htmlFor={id}
        className="block text-sm font-medium text-slate-700"
      >
        {label}
      </label>

      <div className="relative">
        <input
          id={id}
          type={
            showPassword
              ? "text"
              : "password"
          }
          className={`
            w-full
            rounded-lg
            border
            bg-white
            px-3.5
            py-2.5
            pr-11
            text-sm
            text-slate-900
            outline-none
            transition
            placeholder:text-slate-400
            focus:border-slate-500
            focus:ring-4
            focus:ring-slate-100
            ${
              error
                ? "border-red-400"
                : "border-slate-300"
            }
          `}
          {...props}
        />

        <button
          type="button"
          onClick={() =>
            setShowPassword(
              (current) => !current
            )
          }
          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
          aria-label={
            showPassword
              ? "Hide password"
              : "Show password"
          }
        >
          {showPassword ? (
            <EyeOff className="h-4 w-4" />
          ) : (
            <Eye className="h-4 w-4" />
          )}
        </button>
      </div>

      {error && (
        <p className="text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
};

export default PasswordInput;