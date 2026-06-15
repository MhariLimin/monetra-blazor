type Variant = 'active' | 'suspended' | 'cancelled' | 'trial' | 'paid' | 'pending' | 'overdue' | 'draft' | 'churned' | 'lead';

const variantStyles: Record<Variant, string> = {
  active: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  suspended: 'bg-amber-50 text-amber-700 ring-amber-600/20',
  cancelled: 'bg-red-50 text-red-700 ring-red-600/20',
  trial: 'bg-blue-50 text-blue-700 ring-blue-600/20',
  paid: 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  pending: 'bg-amber-50 text-amber-700 ring-amber-600/20',
  overdue: 'bg-red-50 text-red-700 ring-red-600/20',
  draft: 'bg-gray-50 text-gray-600 ring-gray-500/20',
  churned: 'bg-red-50 text-red-700 ring-red-600/20',
  lead: 'bg-sky-50 text-sky-700 ring-sky-600/20',
};

interface StatusBadgeProps {
  status: string;
  size?: 'sm' | 'md';
}

export default function StatusBadge({ status, size = 'sm' }: StatusBadgeProps) {
  const variant = status as Variant;
  const style = variantStyles[variant] ?? variantStyles.draft;
  const sizeClass = size === 'sm' ? 'px-2 py-0.5 text-[11px]' : 'px-2.5 py-1 text-xs';

  return (
    <span
      className={`inline-flex items-center rounded-full font-medium ring-1 ring-inset ${style} ${sizeClass}`}
    >
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}
