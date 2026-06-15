import { useState } from 'react';
import { Search, Filter, Download, ChevronRight, Calendar, DollarSign } from 'lucide-react';
import StatusBadge from '../components/StatusBadge';
import Modal from '../components/Modal';
import { invoices as dummyInvoices, type Invoice } from '../data/dummy';

export default function Invoices() {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);

  const filtered = dummyInvoices.filter((i) => {
    const matchesSearch =
      i.id.toLowerCase().includes(search.toLowerCase()) ||
      i.customer_name.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'all' || i.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const statusCounts = {
    all: dummyInvoices.length,
    paid: dummyInvoices.filter((i) => i.status === 'paid').length,
    pending: dummyInvoices.filter((i) => i.status === 'pending').length,
    overdue: dummyInvoices.filter((i) => i.status === 'overdue').length,
    draft: dummyInvoices.filter((i) => i.status === 'draft').length,
  };

  const totalPaid = dummyInvoices
    .filter((i) => i.status === 'paid')
    .reduce((sum, i) => sum + i.amount, 0);
  const totalPending = dummyInvoices
    .filter((i) => i.status === 'pending' || i.status === 'overdue')
    .reduce((sum, i) => sum + i.amount, 0);

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-xl font-semibold text-gray-900">Invoices</h1>
          <p className="text-sm text-gray-500 mt-1">Manage and track all customer invoices.</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors">
          <Download className="w-4 h-4" />
          Export
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <div className="flex items-center gap-2 mb-1">
            <DollarSign className="w-4 h-4 text-emerald-600" />
            <span className="text-[11px] font-medium text-gray-500 uppercase tracking-wider">Total Paid</span>
          </div>
          <p className="text-xl font-semibold text-gray-900">${totalPaid.toLocaleString()}.00</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <div className="flex items-center gap-2 mb-1">
            <DollarSign className="w-4 h-4 text-amber-600" />
            <span className="text-[11px] font-medium text-gray-500 uppercase tracking-wider">Outstanding</span>
          </div>
          <p className="text-xl font-semibold text-gray-900">${totalPending.toLocaleString()}.00</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 p-4">
          <div className="flex items-center gap-2 mb-1">
            <Calendar className="w-4 h-4 text-gray-400" />
            <span className="text-[11px] font-medium text-gray-500 uppercase tracking-wider">Overdue</span>
          </div>
          <p className="text-xl font-semibold text-gray-900">{statusCounts.overdue}</p>
        </div>
      </div>

      <div className="flex items-center gap-3 mb-6">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search invoices..."
            className="w-full pl-10 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 outline-none transition-all"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-gray-400" />
          {(['all', 'paid', 'pending', 'overdue', 'draft'] as const).map((status) => (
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
                <th className="text-left px-5 py-3 text-[11px] font-semibold text-gray-500 uppercase tracking-wider">Invoice</th>
                <th className="text-left px-5 py-3 text-[11px] font-semibold text-gray-500 uppercase tracking-wider">Customer</th>
                <th className="text-left px-5 py-3 text-[11px] font-semibold text-gray-500 uppercase tracking-wider">Amount</th>
                <th className="text-left px-5 py-3 text-[11px] font-semibold text-gray-500 uppercase tracking-wider">Status</th>
                <th className="text-left px-5 py-3 text-[11px] font-semibold text-gray-500 uppercase tracking-wider">Due Date</th>
                <th className="text-left px-5 py-3 text-[11px] font-semibold text-gray-500 uppercase tracking-wider">Paid At</th>
                <th className="text-right px-5 py-3 text-[11px] font-semibold text-gray-500 uppercase tracking-wider"></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((invoice) => (
                <tr
                  key={invoice.id}
                  className="border-b border-gray-50 hover:bg-gray-50/50 transition-colors cursor-pointer"
                  onClick={() => setSelectedInvoice(invoice)}
                >
                  <td className="px-5 py-3 text-[13px] font-medium text-blue-600">{invoice.id}</td>
                  <td className="px-5 py-3 text-[13px] text-gray-600">{invoice.customer_name}</td>
                  <td className="px-5 py-3 text-[13px] text-gray-900 font-medium">${invoice.amount.toLocaleString()}.00</td>
                  <td className="px-5 py-3"><StatusBadge status={invoice.status} /></td>
                  <td className="px-5 py-3 text-[13px] text-gray-500">
                    {new Date(invoice.due_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </td>
                  <td className="px-5 py-3 text-[13px] text-gray-500">
                    {invoice.paid_at
                      ? new Date(invoice.paid_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
                      : '--'}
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
            No invoices found matching your criteria.
          </div>
        )}
      </div>

      <Modal
        open={!!selectedInvoice}
        onClose={() => setSelectedInvoice(null)}
        title={`Invoice ${selectedInvoice?.id ?? ''}`}
        width="max-w-xl"
      >
        {selectedInvoice && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{selectedInvoice.id}</h3>
                <p className="text-[13px] text-gray-500">{selectedInvoice.customer_name}</p>
              </div>
              <StatusBadge status={selectedInvoice.status} size="md" />
            </div>

            <div className="border border-gray-200 rounded-lg overflow-hidden">
              <div className="px-4 py-3 bg-gray-50 border-b border-gray-200">
                <span className="text-[11px] font-semibold text-gray-500 uppercase tracking-wider">Line Items</span>
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between py-2">
                  <div>
                    <p className="text-[13px] font-medium text-gray-900">
                      {selectedInvoice.id} - Subscription Fee
                    </p>
                    <p className="text-[11px] text-gray-500">Billed monthly</p>
                  </div>
                  <p className="text-[13px] font-medium text-gray-900">${selectedInvoice.amount.toLocaleString()}.00</p>
                </div>
                <div className="border-t border-gray-100 mt-2 pt-2 flex items-center justify-between">
                  <span className="text-[13px] font-semibold text-gray-900">Total</span>
                  <span className="text-[13px] font-semibold text-gray-900">${selectedInvoice.amount.toLocaleString()}.00</span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-gray-50 rounded-lg p-4">
                <span className="text-[11px] font-medium text-gray-500 uppercase tracking-wider">Due Date</span>
                <p className="text-[13px] text-gray-900 font-medium mt-1">
                  {new Date(selectedInvoice.due_date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <span className="text-[11px] font-medium text-gray-500 uppercase tracking-wider">Paid At</span>
                <p className="text-[13px] text-gray-900 font-medium mt-1">
                  {selectedInvoice.paid_at
                    ? new Date(selectedInvoice.paid_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
                    : 'Not paid'}
                </p>
              </div>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              {selectedInvoice.status === 'pending' || selectedInvoice.status === 'overdue' ? (
                <button className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors">
                  Mark as Paid
                </button>
              ) : null}
              {selectedInvoice.status === 'draft' && (
                <button className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors">
                  Send Invoice
                </button>
              )}
              <button className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors flex items-center gap-2">
                <Download className="w-4 h-4" />
                Download PDF
              </button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
