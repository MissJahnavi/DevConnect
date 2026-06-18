const STATUS_CONFIG = {
  open: {
    classes: 'text-green-700 bg-green-50 border-green-100',
    dot: 'bg-green-500',
  },
  'in-progress': {
    classes: 'text-amber-700 bg-amber-50 border-amber-100',
    dot: 'bg-amber-500',
  },
  completed: {
    classes: 'text-gray-500 bg-gray-50 border-gray-200',
    dot: 'bg-gray-400',
  },
  pending: {
    classes: 'text-amber-700 bg-amber-50 border-amber-100',
    dot: 'bg-amber-500',
  },
  accepted: {
    classes: 'text-green-700 bg-green-50 border-green-100',
    dot: 'bg-green-500',
  },
  rejected: {
    classes: 'text-gray-500 bg-gray-50 border-gray-200',
    dot: 'bg-gray-400',
  },
};

const DIFFICULTY_CLASSES = {
  beginner: 'text-emerald-700 bg-emerald-50 border-emerald-100',
  intermediate: 'text-amber-700 bg-amber-50 border-amber-100',
  advanced: 'text-red-700 bg-red-50 border-red-100',
};

function formatLabel(value) {
  if (!value) return '';
  return value
    .toString()
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

export default function TechBadge({ label, type = 'tech' }) {
  if (type === 'tech') {
    return (
      <span className="inline-flex items-center px-2 py-0.5 text-xs font-medium text-gray-600 bg-gray-100 border border-gray-200 rounded-md">
        {label}
      </span>
    );
  }

  if (type === 'role') {
    return (
      <span className="inline-flex items-center px-2 py-0.5 text-xs font-medium text-indigo-600 bg-indigo-50 border border-indigo-100 rounded-md">
        {label}
      </span>
    );
  }

  if (type === 'status') {
    const config = STATUS_CONFIG[label] || STATUS_CONFIG.completed;
    return (
      <span
        className={`inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium border rounded-md ${config.classes}`}
      >
        <span className={`h-1.5 w-1.5 rounded-full ${config.dot}`} />
        {formatLabel(label)}
      </span>
    );
  }

  if (type === 'difficulty') {
    const classes = DIFFICULTY_CLASSES[label] || DIFFICULTY_CLASSES.intermediate;
    return (
      <span
        className={`inline-flex items-center px-2 py-0.5 text-xs font-medium border rounded-md ${classes}`}
      >
        {formatLabel(label)}
      </span>
    );
  }

  return (
    <span className="inline-flex items-center px-2 py-0.5 text-xs font-medium text-gray-600 bg-gray-100 border border-gray-200 rounded-md">
      {formatLabel(label)}
    </span>
  );
}
