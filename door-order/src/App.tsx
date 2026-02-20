import { useEffect, useState } from 'react';
import { FileText, ClipboardList, Plus, Save, X, Trash2, Calendar, User, MapPin, Phone } from 'lucide-react';
import { doorOrderService, doorInspectionService } from './services/doorService';
import type { DoorOrder, DoorInspection } from './types';

type Tool = 'order' | 'inspection';
type View = 'form' | 'list';

function today() {
  return new Date().toISOString().slice(0, 10);
}

const emptyOrder: Omit<DoorOrder, 'id' | 'created_at' | 'updated_at'> = {
  order_date: today(),
  customer_name: '',
  service_address: '',
  phone: '',
  door_size: '',
  door_model: '',
  color: '',
  notes: '',
};

const emptyInspection: Omit<DoorInspection, 'id' | 'created_at' | 'updated_at'> = {
  inspection_date: today(),
  tech_name: '',
  customer_name: '',
  service_address: '',
  findings: '',
  recommended_repairs: '',
};

export default function App() {
  const [tool, setTool] = useState<Tool>('order');
  const [view, setView] = useState<View>('form');
  const [order, setOrder] = useState(emptyOrder);
  const [inspection, setInspection] = useState(emptyInspection);
  const [orders, setOrders] = useState<DoorOrder[]>([]);
  const [inspections, setInspections] = useState<DoorInspection[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    if (view === 'list') {
      loadData();
    }
  }, [view, tool]);

  const loadData = async () => {
    setLoading(true);
    try {
      if (tool === 'order') {
        const data = await doorOrderService.getAll();
        setOrders(data);
      } else {
        const data = await doorInspectionService.getAll();
        setInspections(data);
      }
    } catch (error) {
      showMessage('error', 'Failed to load data');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const showMessage = (type: 'success' | 'error', text: string) => {
    setMessage({ type, text });
    setTimeout(() => setMessage(null), 3000);
  };

  const handleSaveOrder = async () => {
    if (!order.customer_name || !order.service_address) {
      showMessage('error', 'Customer name and address are required');
      return;
    }

    setSaving(true);
    try {
      await doorOrderService.create(order);
      showMessage('success', 'Order saved successfully');
      setOrder(emptyOrder);
      setView('list');
    } catch (error) {
      showMessage('error', 'Failed to save order');
      console.error(error);
    } finally {
      setSaving(false);
    }
  };

  const handleSaveInspection = async () => {
    if (!inspection.customer_name || !inspection.service_address) {
      showMessage('error', 'Customer name and address are required');
      return;
    }

    setSaving(true);
    try {
      await doorInspectionService.create(inspection);
      showMessage('success', 'Inspection saved successfully');
      setInspection(emptyInspection);
      setView('list');
    } catch (error) {
      showMessage('error', 'Failed to save inspection');
      console.error(error);
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteOrder = async (id: string) => {
    if (!confirm('Are you sure you want to delete this order?')) return;

    try {
      await doorOrderService.delete(id);
      showMessage('success', 'Order deleted');
      loadData();
    } catch (error) {
      showMessage('error', 'Failed to delete order');
      console.error(error);
    }
  };

  const handleDeleteInspection = async (id: string) => {
    if (!confirm('Are you sure you want to delete this inspection?')) return;

    try {
      await doorInspectionService.delete(id);
      showMessage('success', 'Inspection deleted');
      loadData();
    } catch (error) {
      showMessage('error', 'Failed to delete inspection');
      console.error(error);
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <header className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">Door Service Manager</h1>
              <p className="text-slate-400">Track orders and inspections with ease</p>
            </div>
          </div>
        </header>

        {message && (
          <div
            className={`mb-6 p-4 rounded-lg border ${
              message.type === 'success'
                ? 'bg-emerald-950 border-emerald-700 text-emerald-300'
                : 'bg-red-950 border-red-700 text-red-300'
            }`}
          >
            {message.text}
          </div>
        )}

        <div className="flex gap-3 mb-6">
          <button
            onClick={() => {
              setTool('order');
              setView('form');
            }}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg border transition-all ${
              tool === 'order' && view === 'form'
                ? 'bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-500/20'
                : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <FileText size={20} />
            New Order
          </button>

          <button
            onClick={() => {
              setTool('inspection');
              setView('form');
            }}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg border transition-all ${
              tool === 'inspection' && view === 'form'
                ? 'bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-500/20'
                : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <ClipboardList size={20} />
            New Inspection
          </button>

          <button
            onClick={() => setView('list')}
            className={`flex items-center gap-2 px-6 py-3 rounded-lg border transition-all ${
              view === 'list'
                ? 'bg-blue-600 border-blue-500 text-white shadow-lg shadow-blue-500/20'
                : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <ClipboardList size={20} />
            View Records
          </button>
        </div>

        {view === 'form' && tool === 'order' && (
          <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 shadow-xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-semibold text-white">Door Order Form</h2>
              <button
                onClick={() => setOrder(emptyOrder)}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-300 transition-colors"
              >
                <X size={18} />
                Clear
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Order Date</label>
                <input
                  type="date"
                  value={order.order_date}
                  onChange={(e) => setOrder({ ...order, order_date: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg bg-slate-900 border border-slate-700 text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Customer Name *</label>
                <input
                  type="text"
                  placeholder="John Doe"
                  value={order.customer_name}
                  onChange={(e) => setOrder({ ...order, customer_name: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg bg-slate-900 border border-slate-700 text-white placeholder-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Service Address *</label>
                <input
                  type="text"
                  placeholder="123 Main St, City, State"
                  value={order.service_address}
                  onChange={(e) => setOrder({ ...order, service_address: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg bg-slate-900 border border-slate-700 text-white placeholder-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Phone</label>
                <input
                  type="tel"
                  placeholder="(555) 123-4567"
                  value={order.phone}
                  onChange={(e) => setOrder({ ...order, phone: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg bg-slate-900 border border-slate-700 text-white placeholder-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Door Size</label>
                <input
                  type="text"
                  placeholder="8'x7'"
                  value={order.door_size}
                  onChange={(e) => setOrder({ ...order, door_size: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg bg-slate-900 border border-slate-700 text-white placeholder-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Door Model</label>
                <input
                  type="text"
                  placeholder="Model 2000"
                  value={order.door_model}
                  onChange={(e) => setOrder({ ...order, door_model: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg bg-slate-900 border border-slate-700 text-white placeholder-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Color</label>
                <input
                  type="text"
                  placeholder="White"
                  value={order.color}
                  onChange={(e) => setOrder({ ...order, color: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg bg-slate-900 border border-slate-700 text-white placeholder-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
                />
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-slate-300 mb-2">Special Notes</label>
              <textarea
                placeholder="Any special instructions or requirements..."
                value={order.notes}
                onChange={(e) => setOrder({ ...order, notes: e.target.value })}
                rows={4}
                className="w-full px-4 py-2 rounded-lg bg-slate-900 border border-slate-700 text-white placeholder-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all resize-none"
              />
            </div>

            <button
              onClick={handleSaveOrder}
              disabled={saving}
              className="flex items-center gap-2 px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium shadow-lg shadow-blue-500/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Save size={20} />
              {saving ? 'Saving...' : 'Save Order'}
            </button>
          </div>
        )}

        {view === 'form' && tool === 'inspection' && (
          <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 shadow-xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-semibold text-white">Door Inspection Form</h2>
              <button
                onClick={() => setInspection(emptyInspection)}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-700 hover:bg-slate-600 text-slate-300 transition-colors"
              >
                <X size={18} />
                Clear
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Inspection Date</label>
                <input
                  type="date"
                  value={inspection.inspection_date}
                  onChange={(e) => setInspection({ ...inspection, inspection_date: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg bg-slate-900 border border-slate-700 text-white focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Technician Name</label>
                <input
                  type="text"
                  placeholder="Jane Smith"
                  value={inspection.tech_name}
                  onChange={(e) => setInspection({ ...inspection, tech_name: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg bg-slate-900 border border-slate-700 text-white placeholder-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Customer Name *</label>
                <input
                  type="text"
                  placeholder="John Doe"
                  value={inspection.customer_name}
                  onChange={(e) => setInspection({ ...inspection, customer_name: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg bg-slate-900 border border-slate-700 text-white placeholder-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Service Address *</label>
                <input
                  type="text"
                  placeholder="123 Main St, City, State"
                  value={inspection.service_address}
                  onChange={(e) => setInspection({ ...inspection, service_address: e.target.value })}
                  className="w-full px-4 py-2 rounded-lg bg-slate-900 border border-slate-700 text-white placeholder-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
                />
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-slate-300 mb-2">Inspection Findings</label>
              <textarea
                placeholder="Document inspection observations and issues found..."
                value={inspection.findings}
                onChange={(e) => setInspection({ ...inspection, findings: e.target.value })}
                rows={4}
                className="w-full px-4 py-2 rounded-lg bg-slate-900 border border-slate-700 text-white placeholder-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all resize-none"
              />
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-slate-300 mb-2">Recommended Repairs</label>
              <textarea
                placeholder="List recommended repairs and maintenance..."
                value={inspection.recommended_repairs}
                onChange={(e) => setInspection({ ...inspection, recommended_repairs: e.target.value })}
                rows={4}
                className="w-full px-4 py-2 rounded-lg bg-slate-900 border border-slate-700 text-white placeholder-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all resize-none"
              />
            </div>

            <button
              onClick={handleSaveInspection}
              disabled={saving}
              className="flex items-center gap-2 px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-medium shadow-lg shadow-blue-500/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Save size={20} />
              {saving ? 'Saving...' : 'Save Inspection'}
            </button>
          </div>
        )}

        {view === 'list' && (
          <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 shadow-xl">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-semibold text-white">
                {tool === 'order' ? 'Saved Orders' : 'Saved Inspections'}
              </h2>
              <button
                onClick={() => setView('form')}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white transition-colors"
              >
                <Plus size={18} />
                Create New
              </button>
            </div>

            {loading ? (
              <div className="text-center py-12 text-slate-400">Loading...</div>
            ) : tool === 'order' ? (
              orders.length === 0 ? (
                <div className="text-center py-12 text-slate-400">
                  No orders found. Create your first order to get started.
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.map((o) => (
                    <div
                      key={o.id}
                      className="bg-slate-900 border border-slate-700 rounded-lg p-5 hover:border-slate-600 transition-colors"
                    >
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="text-lg font-semibold text-white mb-1">{o.customer_name}</h3>
                          <div className="flex items-center gap-4 text-sm text-slate-400">
                            <span className="flex items-center gap-1">
                              <Calendar size={14} />
                              {formatDate(o.order_date)}
                            </span>
                          </div>
                        </div>
                        <button
                          onClick={() => o.id && handleDeleteOrder(o.id)}
                          className="p-2 rounded-lg bg-red-900/20 hover:bg-red-900/40 text-red-400 transition-colors"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
                        <div className="flex items-start gap-2">
                          <MapPin size={16} className="text-slate-500 mt-0.5 flex-shrink-0" />
                          <span className="text-slate-300">{o.service_address}</span>
                        </div>
                        {o.phone && (
                          <div className="flex items-center gap-2">
                            <Phone size={16} className="text-slate-500 flex-shrink-0" />
                            <span className="text-slate-300">{o.phone}</span>
                          </div>
                        )}
                        {o.door_size && (
                          <div className="text-slate-300">
                            <span className="text-slate-500">Size:</span> {o.door_size}
                          </div>
                        )}
                        {o.door_model && (
                          <div className="text-slate-300">
                            <span className="text-slate-500">Model:</span> {o.door_model}
                          </div>
                        )}
                        {o.color && (
                          <div className="text-slate-300">
                            <span className="text-slate-500">Color:</span> {o.color}
                          </div>
                        )}
                      </div>

                      {o.notes && (
                        <div className="mt-3 pt-3 border-t border-slate-700">
                          <p className="text-sm text-slate-400">{o.notes}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )
            ) : inspections.length === 0 ? (
              <div className="text-center py-12 text-slate-400">
                No inspections found. Create your first inspection to get started.
              </div>
            ) : (
              <div className="space-y-4">
                {inspections.map((i) => (
                  <div
                    key={i.id}
                    className="bg-slate-900 border border-slate-700 rounded-lg p-5 hover:border-slate-600 transition-colors"
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div>
                        <h3 className="text-lg font-semibold text-white mb-1">{i.customer_name}</h3>
                        <div className="flex items-center gap-4 text-sm text-slate-400">
                          <span className="flex items-center gap-1">
                            <Calendar size={14} />
                            {formatDate(i.inspection_date)}
                          </span>
                          {i.tech_name && (
                            <span className="flex items-center gap-1">
                              <User size={14} />
                              {i.tech_name}
                            </span>
                          )}
                        </div>
                      </div>
                      <button
                        onClick={() => i.id && handleDeleteInspection(i.id)}
                        className="p-2 rounded-lg bg-red-900/20 hover:bg-red-900/40 text-red-400 transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>

                    <div className="mb-3">
                      <div className="flex items-start gap-2 text-sm">
                        <MapPin size={16} className="text-slate-500 mt-0.5 flex-shrink-0" />
                        <span className="text-slate-300">{i.service_address}</span>
                      </div>
                    </div>

                    {i.findings && (
                      <div className="mb-3">
                        <div className="text-xs font-medium text-slate-500 uppercase mb-1">Findings</div>
                        <p className="text-sm text-slate-300">{i.findings}</p>
                      </div>
                    )}

                    {i.recommended_repairs && (
                      <div>
                        <div className="text-xs font-medium text-slate-500 uppercase mb-1">Recommended Repairs</div>
                        <p className="text-sm text-slate-300">{i.recommended_repairs}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
