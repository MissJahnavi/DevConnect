import DashboardNav from '@/components/dashboard/DashboardNav';

export default function DashboardLayout({ children }) {
  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <div className="flex gap-8">
        <aside className="w-52 shrink-0">
          <DashboardNav />
        </aside>

        <div className="flex-1 min-w-0">{children}</div>
      </div>
    </div>
  );
}
