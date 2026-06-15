import { useState } from 'react';
import { Search, Plus, Filter, Calendar, ChevronRight } from 'lucide-react';
import StatusBadge from '../components/StatusBadge';
import Modal from '../components/Modal';
import { subscriptions as dummySubscriptions, type Subscription } from '../data/dummy';

export default function Subscriptions() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedSub, setSelectedSub] = useState<Subscription | null>(null);

  const filtered = dummySubscriptions.filter((s) => {
    const matchesSearch =
      s.customer_name.toLowerCase().includes(search.toLowerCase()) ||
      s.plan_name.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'all' || s.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const statusCounts = {
    all: dummySubscriptions.length,
    active: dummySubscriptions.filter((s) => s.status === 'active').length,
    suspended: dummySubscriptions.filter((s) => s.status === 'suspended').length,
    cancelled: dummySubscriptions.filter((s) => s.status === 'cancelled').length,
    trial: dummySubscriptions.filter((s) => s.status === 'trial').length,
  };

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-xl font-semibold text-gray-900">Subscriptions</h1>
          <p className="text-sm text-gray-500 mt-1">Track and manage all customer subscriptions.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors">
          <Plus className="w-4 h-4" />
          New Subscription
        </button>
      </div>

      <div className="flex items-center gap-3 mb-6">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search subscriptions..."
            className="w-full pl-10 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-gray-400" />
          {(['all', 'active', 'suspended', 'cancelled', 'trial'] as const).map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-3 py-1.5 text-[13px] font-medium rounded-lg transition-colors flex items-center gap-1.5 ${
                statusFilter === status
                  ? 'bg-blue-50 text-blue-700'
                  : 'text-gray-500 hover:bg-gray-50 hover:text-gray-700'
              }`}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
              <span className="text-[11px] opacity-60">({statusCounts[status]})</span>
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left px-5 py-3 text-[11px] font-semibold text-gray-500 uppercase tracking-wider">Customer</th>
                <th className="text-left px-5 py-3 text-[11px] font-semibold text-gray-500 uppercase tracking-wider">Plan</th>
                <th className="text-left px-5 py-3 text-[11px] font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                <th className="text-left px-5 py-3 text-[11px] font-semibold text-gray-500 uppercase tracking-wider">Amount</th>
                <th className="text-left px-5 py-3 text-[11px] font-semibold text-gray-500 uppercase tracking-wider">Billing</th>
                <th className="text-left px-5 py-3 text-[11px] font-semibold text-gray-500 uppercase tracking-wider">Start Date</th>
                <th className="text-right px-5 py-3 text-[11px] font-semibold text-gray-500 uppercase tracking-wider"></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((sub) => (
                <tr
                  key={sub.id}
                  className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors cursor-pointer"
                  onClick={() => setSelectedSub(sub)}
                >
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center text-[13px] font-semibold text-blue-700">
                        {sub.customer_name.split(' ').map((n) => n[0]).join('')}
                      </div>
                      <span className="text-[13px] font-medium text-gray-900">{sub.customer_name}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-[13px] text-gray-600 font-medium">{sub.plan_name}</td>
                  <td className="px-5 py-3"><StatusBadge status={sub.status} /></td>
                  <td className="px-5 py-3 text-[13px] text-gray-900 font-medium">${sub.amount.toLocaleString()}/mo</td>
                  <td className="px-5 py-3 text-[13px] text-gray-500 capitalize">{sub.billing_cycle}</td>
                  <td className="px-5 py-3 text-[13px] text-gray-500">
                    {new Date(sub.start_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </td>
                  <td className="px-5 py-3 text-right">
                    <ChevronRight className="w-4 h-4 text-gray-400" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="py-12 text-center text-sm text-gray-400">
            No subscriptions found matching your criteria.
          </div>
        )}
      </div>

      <Modal
        open={!!selectedSub}
        onClose={() => setSelectedSub(null)}
        title="Subscription Details"
        width="max-w-xl"
      >
        {selectedSub && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-100 to-blue-200 flex items-center justify-center text-lg font-semibold text-blue-700">
                  {selectedSub.customer_name.split(' ').map((n) => n[0]).join('')}
                </div>
                <div>
                  <h3 className="text-base font-semibold text-gray-900">{selectedSub.customer_name}</h3>
                  <p className="text-[13px] text-gray-500">{selectedSub.plan_name} Plan</p>
                </div>
              </div>
              <StatusBadge status={selectedSub.status} size="md" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 rounded-lg p-4">
                <span className="text-[11px] font-medium text-gray-500 uppercase tracking-wider">Amount</span>
                <p className="text-lg font-semibold text-gray-900 mt-1">
                  ${selectedSub.amount.toLocaleString()}
                  <span className="text-sm font-normal text-gray-500">/{selectedSub.billing_cycle === 'monthly' ? 'mo' : 'yr'}</span>
                </p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <span className="text-[11px] font-medium text-gray-500 uppercase tracking-wider">Billing Cycle</span>
                <p className="text-lg font-semibold text-gray-900 mt-1 capitalize">{selectedSub.billing_cycle}</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  <span className="text-[11px] font-medium text-gray-500 uppercase tracking-wider">Start Date</span>
                </div>
                <p className="text-[13px] text-gray-900 font-medium mt-1">
                  {new Date(selectedSub.start_date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  <span className="text-[11px] font-medium text-gray-500 uppercase tracking-wider">End Date</span>
                </div>
                <p className="text-[13px] text-gray-900 font-medium mt-1">
                  {selectedSub.end_date
                    ? new Date(selectedSub.end_date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
                    : 'Open-ended'}
                </p>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              {selectedSub.status === 'active' && (
                <button className="px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                  Cancel Subscription
                </button>
              )}
              {selectedSub.status === 'suspended' && (
                <button className="px-4 py-2 text-sm font-medium text-emerald-600 hover:bg-emerald-50 rounded-lg transition-colors">
                  Reactivate
                </button>
              )}
              <button className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors">
                Edit Subscription
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
