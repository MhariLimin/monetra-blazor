import {
  Users,
  DollarSign,
  CreditCard,
  FileText,
  TrendingUp,
  ArrowUpRight,
  ArrowDownRight,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import StatCard from '../components/StatCard';
import StatusBadge from '../components/StatusBadge';
import { subscriptions, invoices, activities, revenueData, customers } from '../data/dummy';

export default function Dashboard() {
  const activeSubs = subscriptions.filter((s) => s.status === 'active').length;
  const totalMRR = customers.reduce((sum, c) => sum + c.mrr, 0);
  const pendingInvoices = invoices.filter((i) => i.status === 'pending' || i.status === 'overdue').length;
  const recentActivities = activities.slice(0, 5);

  const actionIcons: Record<string, string> = {
    payment_received: 'text-emerald-600 bg-emerald-50',
    subscription_created: 'text-blue-600 bg-blue-50',
    invoice_overdue: 'text-red-600 bg-red-50',
    customer_added: 'text-sky-600 bg-sky-50',
    subscription_suspended: 'text-amber-600 bg-amber-50',
    customer_churned: 'text-red-600 bg-red-50',
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-xl font-semibold text-gray-900">Dashboard</h1>
        <p className="text-sm text-gray-500 mt-1">Overview of your billing and subscription metrics.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
        <StatCard
          title="Active Subscriptions"
          value={activeSubs.toString()}
          change="+3 this month"
          changeType="positive"
          icon={<CreditCard className="w-5 h-5 text-blue-600" />}
        />
        <StatCard
          title="Monthly Recurring Revenue"
          value={`$${totalMRR.toLocaleString()}`}
          change="+12.5% vs last month"
          changeType="positive"
          icon={<DollarSign className="w-5 h-5 text-emerald-600" />}
        />
        <StatCard
          title="Pending Invoices"
          value={pendingInvoices.toString()}
          change="2 overdue"
          changeType="negative"
          icon={<FileText className="w-5 h-5 text-amber-600" />}
        />
        <StatCard
          title="Total Customers"
          value={customers.length.toString()}
          change="+2 this month"
          changeType="positive"
          icon={<Users className="w-5 h-5 text-sky-600" />}
        />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 bg-white rounded-xl border border-gray-200 p-5">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-sm font-semibold text-gray-900">Revenue Trend</h2>
              <p className="text-xs text-gray-500 mt-0.5">Monthly recurring revenue over time</p>
            </div>
            <div className="flex items-center gap-1.5 text-emerald-600 text-xs font-medium">
              <TrendingUp className="w-3.5 h-3.5" />
              +14.1%
            </div>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2563eb" stopOpacity={0.15} />
                    <stop offset="100%" stopColor="#2563eb" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                <XAxis
                  dataKey="month"
                  tick={{ fontSize: 12, fill: '#94a3b8' }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 12, fill: '#94a3b8' }}
                  axisLine={false}
                  tickLine={false}
                  tickFormatter={(v: number) => `$${(v / 1000).toFixed(0)}k`}
                />
                <Tooltip
                  contentStyle={{
                    background: '#fff',
                    border: '1px solid #e2e8f0',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.05)',
                    fontSize: '13px',
                  }}
                  formatter={(value) => [`$${Number(value).toLocaleString()}`, 'Revenue']}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#2563eb"
                  strokeWidth={2}
                  fill="url(#revenueGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-sm font-semibold text-gray-900">Recent Activity</h2>
            <span className="text-xs text-gray-400">Last 7 days</span>
          </div>
          <div className="space-y-3">
            {recentActivities.map((activity) => {
              const iconClass = actionIcons[activity.action] ?? 'text-gray-600 bg-gray-50';
              const [textColor, bgColor] = iconClass.split(' ');
              return (
                <div key={activity.id} className="flex items-start gap-3">
                  <div
                    className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${bgColor}`}
                  >
                    {activity.action.includes('payment') ? (
                      <ArrowUpRight className={`w-4 h-4 ${textColor}`} />
                    ) : activity.action.includes('overdue') ||
                      activity.action.includes('churned') ? (
                      <ArrowDownRight className={`w-4 h-4 ${textColor}`} />
                    ) : (
                      <TrendingUp className={`w-4 h-4 ${textColor}`} />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[13px] text-gray-900 leading-snug">
                      {activity.description}
                    </p>
                    <p className="text-[11px] text-gray-400 mt-0.5">
                      {new Date(activity.created_at).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <div className="mt-6 bg-white rounded-xl border border-gray-200">
        <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-gray-900">Recent Invoices</h2>
          <a href="/invoices" className="text-xs text-blue-600 hover:text-blue-700 font-medium">
            View all
          </a>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left px-5 py-3 text-[11px] font-semibold text-gray-500 uppercase tracking-wider">Invoice</th>
                <th className="text-left px-5 py-3 text-[11px] font-semibold text-gray-500 uppercase tracking-wider">Customer</th>
                <th className="text-left px-5 py-3 text-[11px] font-semibold text-gray-500 uppercase tracking-wider">Amount</th>
                <th className="text-left px-5 py-3 text-[11px] font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                <th className="text-left px-5 py-3 text-[11px] font-semibold text-gray-500 uppercase tracking-wider">Due Date</th>
              </tr>
            </thead>
            <tbody>
              {invoices.slice(0, 5).map((invoice) => (
                <tr key={invoice.id} className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors">
                  <td className="px-5 py-3 text-[13px] font-medium text-gray-900">{invoice.id}</td>
                  <td className="px-5 py-3 text-[13px] text-gray-600">{invoice.customer_name}</td>
                  <td className="px-5 py-3 text-[13px] text-gray-900 font-medium">${invoice.amount.toLocaleString()}.00</td>
                  <td className="px-5 py-3"><StatusBadge status={invoice.status} /></td>
                  <td className="px-5 py-3 text-[13px] text-gray-500">
                    {new Date(invoice.due_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
