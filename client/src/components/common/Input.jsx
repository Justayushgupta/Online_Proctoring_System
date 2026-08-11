const Input = ({
  label,
  error,
  id,
  className = "",
  ...props
}) => {
  return (
    <div className="space-y-1.5">
      {label && (
        <label
          htmlFor={id}
          className="block text-sm font-medium text-slate-700"
        >
          {label}
        </label>
      )}

      <input
        id={id}
        className={`
          w-full
          rounded-lg
          border
          bg-white
          px-3.5
          py-2.5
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
              ? "border-red-400 focus:border-red-500 focus:ring-red-50"
              : "border-slate-300"
          }
          ${className}
        `}
        {...props}
      />

      {error && (
        <p className="text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  );
};

export default Input;