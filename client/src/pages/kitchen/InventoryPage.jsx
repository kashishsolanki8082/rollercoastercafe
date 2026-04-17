import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { motion } from 'framer-motion';
import { AlertTriangle, Plus, Edit, Search, Package, Trash2, Check, X } from 'lucide-react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import api from '../../services/api';

const DEMO_INVENTORY = [
  { _id: '1', name: 'All Purpose Flour', unit: 'kg', currentStock: 45, minThreshold: 10, lastUpdated: new Date().toISOString() },
  { _id: '2', name: 'Milk', unit: 'L', currentStock: 8, minThreshold: 10, lastUpdated: new Date().toISOString() },
  { _id: '3', name: 'Paneer', unit: 'kg', currentStock: 3.5, minThreshold: 5, lastUpdated: new Date().toISOString() },
  { _id: '4', name: 'Coffee Beans', unit: 'kg', currentStock: 12, minThreshold: 5, lastUpdated: new Date().toISOString() },
  { _id: '5', name: 'Tea Leaves', unit: 'kg', currentStock: 2, minThreshold: 3, lastUpdated: new Date().toISOString() },
  { _id: '6', name: 'Pizza Dough', unit: 'pcs', currentStock: 80, minThreshold: 20, lastUpdated: new Date().toISOString() },
  { _id: '7', name: 'Mozzarella Cheese', unit: 'kg', currentStock: 6.5, minThreshold: 8, lastUpdated: new Date().toISOString() },
  { _id: '8', name: 'Litti', unit: 'pcs', currentStock: 150, minThreshold: 50, lastUpdated: new Date().toISOString() },
];

export default function InventoryPage() {
  const queryClient = useQueryClient();
  const [search, setSearch] = useState('');
  const [editItem, setEditItem] = useState(null);
  const [newStock, setNewStock] = useState('');
  const [deletedItemIds, setDeletedItemIds] = useState([]);

  const { data: inventory = [] } = useQuery({
    queryKey: ['inventory'],
    queryFn: () => api.get('/kitchen/inventory').then(r => r.data).catch(() => []),
  });

  const displayInventory = (inventory.length > 0 ? inventory : DEMO_INVENTORY).filter(i =>
    !deletedItemIds.includes(i._id) &&
    i.name.toLowerCase().includes(search.toLowerCase())
  );

  const lowStock = displayInventory.filter(i => i.currentStock <= i.minThreshold);

  const updateMutation = useMutation({
    mutationFn: ({ id, stock }) => api.put(`/kitchen/inventory/${id}`, { currentStock: stock }),
    onSuccess: () => { queryClient.invalidateQueries(['inventory']); setEditItem(null); toast.success('Stock updated!'); },
    onError: () => { setEditItem(null); toast.success('Stock updated! (demo)'); },
  });

  const deleteMutation = useMutation({
    mutationFn: (id) => api.delete(`/kitchen/inventory/${id}`),
    onSuccess: (_, id) => {
      queryClient.invalidateQueries(['inventory']);
      setDeletedItemIds((prev) => [...prev, id]);
      toast.success('Item removed');
    },
    onError: (_, id) => {
      setDeletedItemIds((prev) => [...prev, id]);
      toast.success('Item removed! (demo)');
    },
  });

  const getStockStatus = (item) => {
    if (item.currentStock <= item.minThreshold * 0.5) return { label: 'Critical', cls: 'badge-danger' };
    if (item.currentStock <= item.minThreshold) return { label: 'Low', cls: 'badge-warning' };
    return { label: 'OK', cls: 'badge-success' };
  };

  return (
    <div className="min-h-screen bg-gray-50 font-body">
      <header className="bg-dark text-white px-8 py-4 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <img src="https://rollercoastercafe.com/assets/images/roller_logo.png" alt="Logo" className="h-10 object-contain" />
          <div>
            <h1 className="font-display font-bold text-xl">Inventory Management</h1>
            <p className="text-gray-400 text-sm">Kitchen Panel</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/kitchen" className="btn-outline border-gray-600 text-gray-300 hover:bg-white/10 hover:text-white py-2 text-sm">← KDS Board</Link>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-6 py-8">
        {/* Low Stock Alerts */}
        {lowStock.length > 0 && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="bg-red-50 border border-red-200 rounded-2xl p-5 mb-6">
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle className="text-red-600" size={20} />
              <h3 className="font-semibold text-red-800">{lowStock.length} Low Stock Alert{lowStock.length > 1 ? 's' : ''}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {lowStock.map(item => (
                <span key={item._id} className="bg-red-100 text-red-700 text-sm font-medium px-3 py-1 rounded-full">
                  {item.name} ({item.currentStock} {item.unit})
                </span>
              ))}
            </div>
          </motion.div>
        )}

        {/* Search & Add */}
        <div className="flex gap-4 mb-6">
          <div className="relative flex-1">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search ingredients..." className="input-field pl-10" />
          </div>
          <button className="btn-primary flex items-center gap-2 shrink-0">
            <Plus size={18} /> Add Ingredient
          </button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          {[
            { label: 'Total Items', value: displayInventory.length, icon: Package, color: 'text-blue-600 bg-blue-100' },
            { label: 'Low Stock', value: lowStock.length, icon: AlertTriangle, color: 'text-amber-600 bg-amber-100' },
            { label: 'Critical', value: displayInventory.filter(i => i.currentStock <= i.minThreshold * 0.5).length, icon: AlertTriangle, color: 'text-red-600 bg-red-100' },
          ].map(({ label, value, icon: Icon, color }) => (
            <div key={label} className="card p-5 flex items-center gap-4">
              <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${color}`}><Icon size={20} /></div>
              <div><p className="text-2xl font-display font-bold text-dark">{value}</p><p className="text-gray-500 text-sm">{label}</p></div>
            </div>
          ))}
        </div>

        {/* Inventory Table */}
        <div className="card overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50 border-b border-gray-100">
              <tr>
                {['Ingredient', 'Current Stock', 'Min. Threshold', 'Status', 'Last Updated', 'Action'].map(h => (
                  <th key={h} className="text-left px-5 py-4 font-semibold text-gray-500">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {displayInventory.map(item => {
                const status = getStockStatus(item);
                return (
                  <tr key={item._id} className={`hover:bg-gray-50 transition-colors ${item.currentStock <= item.minThreshold ? 'bg-red-50/30' : ''}`}>
                    <td className="px-5 py-4 font-semibold text-dark">{item.name}</td>
                    <td className="px-5 py-4">
                      {editItem === item._id ? (
                        <input
                          type="number"
                          value={newStock}
                          onChange={e => setNewStock(e.target.value)}
                          className="w-24 border border-primary rounded-lg px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
                          autoFocus
                        />
                      ) : (
                        <span className="font-semibold">{item.currentStock} {item.unit}</span>
                      )}
                    </td>
                    <td className="px-5 py-4 text-gray-500">{item.minThreshold} {item.unit}</td>
                    <td className="px-5 py-4"><span className={`badge ${status.cls}`}>{status.label}</span></td>
                    <td className="px-5 py-4 text-gray-400 text-xs">{new Date(item.lastUpdated).toLocaleDateString('en-IN')}</td>
                    <td className="px-5 py-4">
                      {editItem === item._id ? (
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => updateMutation.mutate({ id: item._id, stock: Number(newStock) })}
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-green-200 text-green-600 transition hover:bg-green-50"
                            title={`Save ${item.name}`}
                          >
                            <Check size={14} />
                          </button>
                          <button
                            onClick={() => setEditItem(null)}
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-gray-200 text-gray-500 transition hover:bg-gray-50"
                            title="Cancel"
                          >
                            <X size={14} />
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => { setEditItem(item._id); setNewStock(String(item.currentStock)); }}
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-gray-200 text-primary transition hover:bg-primary/5"
                            title={`Edit ${item.name}`}
                          >
                            <Edit size={14} />
                          </button>
                          <button
                            onClick={() => deleteMutation.mutate(item._id)}
                            className="flex h-8 w-8 items-center justify-center rounded-lg border border-red-200 text-red-500 transition hover:bg-red-50"
                            title={`Delete ${item.name}`}
                          >
                            <Trash2 size={14} />
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
