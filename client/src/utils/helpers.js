export const getInitials = (name = "") => {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0))
    .join("")
    .toUpperCase();
};

export const formatDate = (
  date,
  options = {}
) => {
  if (!date) {
    return "—";
  }

  const defaultOptions = {
    day: "2-digit",
    month: "short",
    year: "numeric"
  };

  return new Intl.DateTimeFormat(
    "en-IN",
    {
      ...defaultOptions,
      ...options
    }
  ).format(new Date(date));
};

export const formatDateTime = (date) => {
  if (!date) {
    return "—";
  }

  return new Intl.DateTimeFormat(
    "en-IN",
    {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    }
  ).format(new Date(date));
};

export const formatDuration = (minutes) => {
  if (!Number.isFinite(minutes)) {
    return "—";
  }

  if (minutes < 60) {
    return `${minutes} min`;
  }

  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;

  if (remainingMinutes === 0) {
    return `${hours} hr`;
  }

  return `${hours} hr ${remainingMinutes} min`;
};