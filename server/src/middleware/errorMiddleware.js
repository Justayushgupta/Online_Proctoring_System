export const errorMiddleware = (err, req, res, next) => {
  console.error("❌ Error:", err);

  if (err.name === "ZodError") {
    return res.status(400).json({
      success: false,
      message: "Validation failed",
      errors: err.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message
      }))
    });
  }

  if (err.code === 11000) {
    const duplicateField =
      Object.keys(err.keyPattern || {})[0] || "field";

    return res.status(409).json({
      success: false,
      message: `${duplicateField} already exists`
    });
  }

  const statusCode = err.statusCode || 500;

  return res.status(statusCode).json({
    success: false,
    message:
      statusCode === 500
        ? "Internal server error"
        : err.message
  });
};