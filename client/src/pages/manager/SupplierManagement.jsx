// // // import React, { useEffect, useState } from 'react';
// // // import api from '../../services/api';
// // // import { LoadingSpinner, EmptyState } from '../../components/shared/StatusBadge';
// // // import { Plus, Edit2, Trash2, Truck, Phone, Mail, Package, X } from 'lucide-react';
// // // import toast from 'react-hot-toast';

// // // const EMPTY_SUP = { name: '', contactName: '', phone: '', email: '', ingredients: '' };

// // // export default function SupplierManagement() {
// // //     const [suppliers, setSuppliers] = useState([]);
// // //     const [loading, setLoading] = useState(true);
// // //     const [showModal, setShowModal] = useState(false);
// // //     const [editing, setEditing] = useState(null);
// // //     const [form, setForm] = useState(EMPTY_SUP);
// // //     const [saving, setSaving] = useState(false);
// // //     const [error, setError] = useState('');
// // //     const [deleteTarget, setDeleteTarget] = useState(null);
// // //     const [deleting, setDeleting] = useState(false);

// // //     const fetchSuppliers = async () => {
// // //         setLoading(true);
// // //         try {
// // //             const res = await api.get('/manager/suppliers');
// // //             setSuppliers(Array.isArray(res.data) ? res.data : []);
// // //             setError('');
// // //         } catch (err) { 
// // //             setError('Failed to load suppliers.');
// // //             console.error(err);
// // //         }
// // //         finally { setLoading(false); }
// // //     };

// // //     useEffect(() => { fetchSuppliers(); }, []);

// // //     const openCreate = () => {
// // //         setEditing(null);
// // //         setForm(EMPTY_SUP);
// // //         setError('');
// // //         setShowModal(true);
// // //     };

// // //     const openEdit = (supplier) => {
// // //         setEditing(supplier);
// // //         setForm({
// // //             name: supplier.name || '',
// // //             contactName: supplier.contactName || '',
// // //             phone: supplier.phone || '',
// // //             email: supplier.email || '',
// // //             ingredients: supplier.ingredients?.join(', ') || '',
// // //         });
// // //         setError('');
// // //         setShowModal(true);
// // //     };

// // //     const handleSubmit = async (e) => {
// // //         e.preventDefault();
// // //         setSaving(true);
// // //         setError('');
        
// // //         // Validation
// // //         if (!form.name.trim()) {
// // //             toast.error('Supplier name is required');
// // //             setSaving(false);
// // //             return;
// // //         }
        
// // //         const payload = { 
// // //             ...form, 
// // //             name: form.name.trim(),
// // //             contactName: form.contactName?.trim() || '',
// // //             phone: form.phone?.trim() || '',
// // //             email: form.email?.trim() || '',
// // //             ingredients: form.ingredients.split(',').map(s => s.trim()).filter(Boolean)
// // //         };
        
// // //         try {
// // //             if (editing) {
// // //                 await api.put(`/manager/suppliers/${editing._id}`, payload);
// // //                 toast.success('Supplier updated successfully');
// // //             } else {
// // //                 await api.post('/manager/suppliers', payload);
// // //                 toast.success('Supplier added successfully');
// // //             }
// // //             setShowModal(false);
// // //             fetchSuppliers();
// // //         } catch (err) { 
// // //             const msg = err.response?.data?.message || 'Failed to save supplier';
// // //             setError(msg);
// // //             toast.error(msg);
// // //         } finally { 
// // //             setSaving(false); 
// // //         }
// // //     };

// // //     const handleDelete = async () => {
// // //         if (!deleteTarget) return;
// // //         setDeleting(true);
// // //         try {
// // //             await api.delete(`/manager/suppliers/${deleteTarget._id}`);
// // //             toast.success('Supplier deleted successfully');
// // //             setDeleteTarget(null);
// // //             fetchSuppliers();
// // //         } catch (err) { 
// // //             toast.error(err.response?.data?.message || 'Failed to delete supplier');
// // //         } finally {
// // //             setDeleting(false);
// // //         }
// // //     };

// // //     return (
// // //         <div className="space-y-6">
// // //             {/* Header */}
// // //             <div className="flex justify-between items-center">
// // //                 <div>
// // //                     <h1 className="text-2xl font-bold text-gray-900">Supplier Management</h1>
// // //                     <p className="text-sm text-gray-500 mt-1">{suppliers.length} suppliers</p>
// // //                 </div>
// // //                 <button 
// // //                     onClick={openCreate} 
// // //                     className="flex items-center gap-2 px-4 py-2 bg-amber-500 text-white rounded-lg text-sm font-semibold hover:bg-amber-600 transition"
// // //                 >
// // //                     <Plus size={16} /> Add Supplier
// // //                 </button>
// // //             </div>

// // //             {/* Error */}
// // //             {error && (
// // //                 <div className="bg-red-50 border border-red-200 rounded-lg p-3 flex justify-between items-center">
// // //                     <span className="text-sm text-red-600">{error}</span>
// // //                     <button onClick={() => setError('')} className="text-red-500">×</button>
// // //                 </div>
// // //             )}

// // //             {/* Suppliers Grid */}
// // //             {loading ? (
// // //                 <LoadingSpinner />
// // //             ) : suppliers.length === 0 ? (
// // //                 <EmptyState icon="🚚" message="No suppliers added yet. Click 'Add Supplier' to create one." />
// // //             ) : (
// // //                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
// // //                     {suppliers.map(supplier => (
// // //                         <div key={supplier._id} className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition">
// // //                             <div className="flex justify-between items-start mb-3">
// // //                                 <div className="flex items-center gap-2">
// // //                                     <div className="p-2 bg-amber-100 rounded-lg">
// // //                                         <Truck size={16} className="text-amber-600" />
// // //                                     </div>
// // //                                     <h3 className="font-semibold text-gray-900">{supplier.name}</h3>
// // //                                 </div>
// // //                                 <div className="flex gap-1">
// // //                                     <button 
// // //                                         onClick={() => openEdit(supplier)} 
// // //                                         className="p-1 text-blue-600 hover:bg-blue-50 rounded transition"
// // //                                     >
// // //                                         <Edit2 size={14} />
// // //                                     </button>
// // //                                     <button 
// // //                                         onClick={() => setDeleteTarget(supplier)} 
// // //                                         className="p-1 text-red-600 hover:bg-red-50 rounded transition"
// // //                                     >
// // //                                         <Trash2 size={14} />
// // //                                     </button>
// // //                                 </div>
// // //                             </div>
                            
// // //                             {supplier.contactName && (
// // //                                 <p className="text-sm text-gray-600">👤 {supplier.contactName}</p>
// // //                             )}
                            
// // //                             {supplier.phone && (
// // //                                 <p className="text-sm text-gray-500 flex items-center gap-1 mt-1">
// // //                                     <Phone size={12} /> {supplier.phone}
// // //                                 </p>
// // //                             )}
                            
// // //                             {supplier.email && (
// // //                                 <p className="text-sm text-gray-500 flex items-center gap-1">
// // //                                     <Mail size={12} /> {supplier.email}
// // //                                 </p>
// // //                             )}
                            
// // //                             {supplier.ingredients?.length > 0 && (
// // //                                 <div className="mt-3">
// // //                                     <p className="text-xs font-medium text-gray-500 mb-1">Supplies:</p>
// // //                                     <div className="flex flex-wrap gap-1">
// // //                                         {supplier.ingredients.map((ing, i) => (
// // //                                             <span key={i} className="px-2 py-0.5 bg-gray-100 rounded-full text-xs">
// // //                                                 {ing}
// // //                                             </span>
// // //                                         ))}
// // //                                     </div>
// // //                                 </div>
// // //                             )}
// // //                         </div>
// // //                     ))}
// // //                 </div>
// // //             )}

// // //             {/* Add/Edit Modal */}
// // //             {showModal && (
// // //                 <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={() => setShowModal(false)}>
// // //                     <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
// // //                         <div className="flex justify-between items-center p-5 border-b border-gray-200">
// // //                             <h2 className="text-xl font-bold text-gray-900">
// // //                                 {editing ? 'Edit Supplier' : 'Add New Supplier'}
// // //                             </h2>
// // //                             <button onClick={() => setShowModal(false)} className="p-1 hover:bg-gray-100 rounded-lg">
// // //                                 <X size={18} />
// // //                             </button>
// // //                         </div>
                        
// // //                         <form onSubmit={handleSubmit}>
// // //                             <div className="p-5 space-y-4">
// // //                                 {/* Company Name */}
// // //                                 <div>
// // //                                     <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">
// // //                                         Company Name <span className="text-red-500">*</span>
// // //                                     </label>
// // //                                     <input
// // //                                         type="text"
// // //                                         className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-amber-400"
// // //                                         placeholder="e.g. Fresh Farms Ltd."
// // //                                         value={form.name}
// // //                                         onChange={e => setForm({ ...form, name: e.target.value })}
// // //                                         required
// // //                                     />
// // //                                 </div>

// // //                                 {/* Contact Person */}
// // //                                 <div>
// // //                                     <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">
// // //                                         Contact Person
// // //                                     </label>
// // //                                     <input
// // //                                         type="text"
// // //                                         className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-amber-400"
// // //                                         placeholder="Full name"
// // //                                         value={form.contactName}
// // //                                         onChange={e => setForm({ ...form, contactName: e.target.value })}
// // //                                     />
// // //                                 </div>

// // //                                 {/* Phone and Email */}
// // //                                 <div className="grid grid-cols-2 gap-3">
// // //                                     <div>
// // //                                         <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">
// // //                                             Phone
// // //                                         </label>
// // //                                         <input
// // //                                             type="tel"
// // //                                             className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-amber-400"
// // //                                             placeholder="+91 ..."
// // //                                             value={form.phone}
// // //                                             onChange={e => setForm({ ...form, phone: e.target.value })}
// // //                                         />
// // //                                     </div>
// // //                                     <div>
// // //                                         <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">
// // //                                             Email
// // //                                         </label>
// // //                                         <input
// // //                                             type="email"
// // //                                             className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-amber-400"
// // //                                             placeholder="supplier@email.com"
// // //                                             value={form.email}
// // //                                             onChange={e => setForm({ ...form, email: e.target.value })}
// // //                                         />
// // //                                     </div>
// // //                                 </div>

// // //                                 {/* Ingredients Supplied */}
// // //                                 <div>
// // //                                     <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">
// // //                                         Ingredients Supplied
// // //                                     </label>
// // //                                     <input
// // //                                         type="text"
// // //                                         className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-amber-400"
// // //                                         placeholder="Milk, Coffee Beans, Flour (comma-separated)"
// // //                                         value={form.ingredients}
// // //                                         onChange={e => setForm({ ...form, ingredients: e.target.value })}
// // //                                     />
// // //                                     <p className="text-xs text-gray-400 mt-1">Separate multiple ingredients with commas</p>
// // //                                 </div>
// // //                             </div>

// // //                             <div className="flex justify-end gap-3 p-5 border-t border-gray-200">
// // //                                 <button
// // //                                     type="button"
// // //                                     onClick={() => setShowModal(false)}
// // //                                     className="px-4 py-2 border border-gray-200 rounded-lg text-gray-700 hover:bg-gray-50 transition"
// // //                                 >
// // //                                     Cancel
// // //                                 </button>
// // //                                 <button
// // //                                     type="submit"
// // //                                     disabled={saving}
// // //                                     className="px-4 py-2 bg-amber-500 text-white rounded-lg hover:bg-amber-600 disabled:opacity-50 transition"
// // //                                 >
// // //                                     {saving ? 'Saving...' : editing ? 'Update Supplier' : 'Add Supplier'}
// // //                                 </button>
// // //                             </div>
// // //                         </form>
// // //                     </div>
// // //                 </div>
// // //             )}

// // //             {/* Delete Confirmation Modal */}
// // //             {deleteTarget && (
// // //                 <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={() => setDeleteTarget(null)}>
// // //                     <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full" onClick={e => e.stopPropagation()}>
// // //                         <div className="p-5 border-b border-gray-200">
// // //                             <h2 className="text-xl font-bold text-gray-900">Delete Supplier</h2>
// // //                         </div>
// // //                         <div className="p-5">
// // //                             <p className="text-gray-700">Are you sure you want to delete <span className="font-semibold">{deleteTarget.name}</span>?</p>
// // //                             <p className="text-sm text-gray-500 mt-2">This action cannot be undone.</p>
// // //                         </div>
// // //                         <div className="flex justify-end gap-3 p-5 border-t border-gray-200">
// // //                             <button
// // //                                 onClick={() => setDeleteTarget(null)}
// // //                                 className="px-4 py-2 border border-gray-200 rounded-lg text-gray-700 hover:bg-gray-50 transition"
// // //                             >
// // //                                 Cancel
// // //                             </button>
// // //                             <button
// // //                                 onClick={handleDelete}
// // //                                 disabled={deleting}
// // //                                 className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 disabled:opacity-50 transition"
// // //                             >
// // //                                 {deleting ? 'Deleting...' : 'Yes, Delete'}
// // //                             </button>
// // //                         </div>
// // //                     </div>
// // //                 </div>
// // //             )}
// // //         </div>
// // //     );
// // // }

// // import React, { useEffect, useState } from 'react';
// // import api from '../../services/api';
// // import { LoadingSpinner, EmptyState } from '../../components/shared/StatusBadge';
// // import { Plus, Edit2, Trash2, Truck, Phone, Mail, Package, X, CheckCircle, AlertCircle } from 'lucide-react';
// // import toast from 'react-hot-toast';

// // const EMPTY_SUP = { name: '', contactName: '', phone: '', email: '', ingredients: '' };

// // export default function SupplierManagement() {
// //     const [suppliers, setSuppliers] = useState([]);
// //     const [loading, setLoading] = useState(true);
// //     const [showModal, setShowModal] = useState(false);
// //     const [editing, setEditing] = useState(null);
// //     const [form, setForm] = useState(EMPTY_SUP);
// //     const [saving, setSaving] = useState(false);
// //     const [error, setError] = useState('');
// //     const [deleteTarget, setDeleteTarget] = useState(null);
// //     const [deleting, setDeleting] = useState(false);
// //     const [orders, setOrders] = useState([]);
// //     const [showOrdersModal, setShowOrdersModal] = useState(false);
// //     const [selectedSupplierOrders, setSelectedSupplierOrders] = useState([]);

// //     const fetchSuppliers = async () => {
// //         setLoading(true);
// //         try {
// //             const res = await api.get('/manager/suppliers');
// //             setSuppliers(Array.isArray(res.data) ? res.data : []);
// //             setError('');
// //         } catch (err) { 
// //             setError('Failed to load suppliers.');
// //             console.error(err);
// //         }
// //         finally { setLoading(false); }
// //     };

// //     const fetchOrders = async () => {
// //         try {
// //             const res = await api.get('/manager/supplier-orders');
// //             setOrders(res.data || []);
// //         } catch (err) {
// //             console.error('Failed to fetch orders:', err);
// //         }
// //     };

// //     useEffect(() => { 
// //         fetchSuppliers(); 
// //         fetchOrders();
// //     }, []);

// //     const openCreate = () => {
// //         setEditing(null);
// //         setForm(EMPTY_SUP);
// //         setError('');
// //         setShowModal(true);
// //     };

// //     const openEdit = (supplier) => {
// //         setEditing(supplier);
// //         setForm({
// //             name: supplier.name || '',
// //             contactName: supplier.contactName || '',
// //             phone: supplier.phone || '',
// //             email: supplier.email || '',
// //             ingredients: supplier.ingredients?.join(', ') || '',
// //         });
// //         setError('');
// //         setShowModal(true);
// //     };

// //     const handleSubmit = async (e) => {
// //         e.preventDefault();
// //         setSaving(true);
// //         setError('');
        
// //         if (!form.name.trim()) {
// //             toast.error('Supplier name is required');
// //             setSaving(false);
// //             return;
// //         }
        
// //         const payload = { 
// //             ...form, 
// //             name: form.name.trim(),
// //             contactName: form.contactName?.trim() || '',
// //             phone: form.phone?.trim() || '',
// //             email: form.email?.trim() || '',
// //             ingredients: form.ingredients.split(',').map(s => s.trim()).filter(Boolean)
// //         };
        
// //         try {
// //             if (editing) {
// //                 await api.put(`/manager/suppliers/${editing._id}`, payload);
// //                 toast.success('Supplier updated successfully');
// //             } else {
// //                 await api.post('/manager/suppliers', payload);
// //                 toast.success('Supplier added successfully');
// //             }
// //             setShowModal(false);
// //             fetchSuppliers();
// //         } catch (err) { 
// //             const msg = err.response?.data?.message || 'Failed to save supplier';
// //             setError(msg);
// //             toast.error(msg);
// //         } finally { 
// //             setSaving(false); 
// //         }
// //     };

// //     const handleDelete = async () => {
// //         if (!deleteTarget) return;
// //         setDeleting(true);
// //         try {
// //             await api.delete(`/manager/suppliers/${deleteTarget._id}`);
// //             toast.success('Supplier deleted successfully');
// //             setDeleteTarget(null);
// //             fetchSuppliers();
// //         } catch (err) { 
// //             toast.error(err.response?.data?.message || 'Failed to delete supplier');
// //         } finally {
// //             setDeleting(false);
// //         }
// //     };

// //     const viewSupplierOrders = (supplier) => {
// //         const supplierOrders = orders.filter(order => order.supplier?._id === supplier._id);
// //         setSelectedSupplierOrders(supplierOrders);
// //         setShowOrdersModal(true);
// //     };

// //     const getStatusBadge = (status) => {
// //         const badges = {
// //             pending: 'bg-yellow-100 text-yellow-700',
// //             accepted: 'bg-blue-100 text-blue-700',
// //             delivered: 'bg-green-100 text-green-700',
// //             rejected: 'bg-red-100 text-red-700'
// //         };
// //         return badges[status] || 'bg-gray-100 text-gray-700';
// //     };

// //     return (
// //         <div className="space-y-6">
// //             {/* Header */}
// //             <div className="flex justify-between items-center">
// //                 <div>
// //                     <h1 className="text-2xl font-bold text-gray-900">Supplier Management</h1>
// //                     <p className="text-sm text-gray-500 mt-1">{suppliers.length} suppliers</p>
// //                 </div>
// //                 <button 
// //                     onClick={openCreate} 
// //                     className="flex items-center gap-2 px-4 py-2 bg-amber-500 text-white rounded-lg text-sm font-semibold hover:bg-amber-600 transition"
// //                 >
// //                     <Plus size={16} /> Add Supplier
// //                 </button>
// //             </div>

// //             {/* Error */}
// //             {error && (
// //                 <div className="bg-red-50 border border-red-200 rounded-lg p-3 flex justify-between items-center">
// //                     <span className="text-sm text-red-600">{error}</span>
// //                     <button onClick={() => setError('')} className="text-red-500">×</button>
// //                 </div>
// //             )}

// //             {/* Suppliers Grid */}
// //             {loading ? (
// //                 <LoadingSpinner />
// //             ) : suppliers.length === 0 ? (
// //                 <EmptyState icon="🚚" message="No suppliers added yet. Click 'Add Supplier' to create one." />
// //             ) : (
// //                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
// //                     {suppliers.map(supplier => {
// //                         const supplierOrders = orders.filter(o => o.supplier?._id === supplier._id);
// //                         const pendingOrders = supplierOrders.filter(o => o.status === 'pending').length;
                        
// //                         return (
// //                             <div key={supplier._id} className="bg-white rounded-xl border border-gray-200 p-5 hover:shadow-md transition">
// //                                 <div className="flex justify-between items-start mb-3">
// //                                     <div className="flex items-center gap-2">
// //                                         <div className="p-2 bg-amber-100 rounded-lg">
// //                                             <Truck size={16} className="text-amber-600" />
// //                                         </div>
// //                                         <div>
// //                                             <h3 className="font-semibold text-gray-900">{supplier.name}</h3>
// //                                             {pendingOrders > 0 && (
// //                                                 <span className="inline-flex items-center gap-1 text-xs text-amber-600 mt-1">
// //                                                     <AlertCircle size={10} />
// //                                                     {pendingOrders} pending order(s)
// //                                                 </span>
// //                                             )}
// //                                         </div>
// //                                     </div>
// //                                     <div className="flex gap-1">
// //                                         <button 
// //                                             onClick={() => viewSupplierOrders(supplier)} 
// //                                             className="p-1 text-green-600 hover:bg-green-50 rounded transition"
// //                                             title="View Orders"
// //                                         >
// //                                             <Package size={14} />
// //                                         </button>
// //                                         <button 
// //                                             onClick={() => openEdit(supplier)} 
// //                                             className="p-1 text-blue-600 hover:bg-blue-50 rounded transition"
// //                                             title="Edit Supplier"
// //                                         >
// //                                             <Edit2 size={14} />
// //                                         </button>
// //                                         <button 
// //                                             onClick={() => setDeleteTarget(supplier)} 
// //                                             className="p-1 text-red-600 hover:bg-red-50 rounded transition"
// //                                             title="Delete Supplier"
// //                                         >
// //                                             <Trash2 size={14} />
// //                                         </button>
// //                                     </div>
// //                                 </div>
                                
// //                                 {supplier.contactName && (
// //                                     <p className="text-sm text-gray-600">👤 {supplier.contactName}</p>
// //                                 )}
                                
// //                                 {supplier.phone && (
// //                                     <p className="text-sm text-gray-500 flex items-center gap-1 mt-1">
// //                                         <Phone size={12} /> {supplier.phone}
// //                                     </p>
// //                                 )}
                                
// //                                 {supplier.email && (
// //                                     <p className="text-sm text-gray-500 flex items-center gap-1">
// //                                         <Mail size={12} /> {supplier.email}
// //                                     </p>
// //                                 )}
                                
// //                                 {supplier.ingredients?.length > 0 && (
// //                                     <div className="mt-3">
// //                                         <p className="text-xs font-medium text-gray-500 mb-1">Supplies:</p>
// //                                         <div className="flex flex-wrap gap-1">
// //                                             {supplier.ingredients.map((ing, i) => (
// //                                                 <span key={i} className="px-2 py-0.5 bg-gray-100 rounded-full text-xs">
// //                                                     {ing}
// //                                                 </span>
// //                                             ))}
// //                                         </div>
// //                                     </div>
// //                                 )}

// //                                 {supplierOrders.length > 0 && (
// //                                     <div className="mt-3 pt-2 border-t border-gray-100">
// //                                         <p className="text-xs text-gray-400">
// //                                             Total Orders: {supplierOrders.length} | 
// //                                             Delivered: {supplierOrders.filter(o => o.status === 'delivered').length}
// //                                         </p>
// //                                     </div>
// //                                 )}
// //                             </div>
// //                         );
// //                     })}
// //                 </div>
// //             )}

// //             {/* Add/Edit Modal */}
// //             {showModal && (
// //                 <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={() => setShowModal(false)}>
// //                     <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
// //                         <div className="flex justify-between items-center p-5 border-b border-gray-200">
// //                             <h2 className="text-xl font-bold text-gray-900">
// //                                 {editing ? 'Edit Supplier' : 'Add New Supplier'}
// //                             </h2>
// //                             <button onClick={() => setShowModal(false)} className="p-1 hover:bg-gray-100 rounded-lg">
// //                                 <X size={18} />
// //                             </button>
// //                         </div>
                        
// //                         <form onSubmit={handleSubmit}>
// //                             <div className="p-5 space-y-4">
// //                                 {/* Company Name */}
// //                                 <div>
// //                                     <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">
// //                                         Company Name <span className="text-red-500">*</span>
// //                                     </label>
// //                                     <input
// //                                         type="text"
// //                                         className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-amber-400"
// //                                         placeholder="e.g. Fresh Farms Ltd."
// //                                         value={form.name}
// //                                         onChange={e => setForm({ ...form, name: e.target.value })}
// //                                         required
// //                                     />
// //                                 </div>

// //                                 {/* Contact Person */}
// //                                 <div>
// //                                     <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">
// //                                         Contact Person
// //                                     </label>
// //                                     <input
// //                                         type="text"
// //                                         className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-amber-400"
// //                                         placeholder="Full name"
// //                                         value={form.contactName}
// //                                         onChange={e => setForm({ ...form, contactName: e.target.value })}
// //                                     />
// //                                 </div>

// //                                 {/* Phone and Email */}
// //                                 <div className="grid grid-cols-2 gap-3">
// //                                     <div>
// //                                         <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">
// //                                             Phone
// //                                         </label>
// //                                         <input
// //                                             type="tel"
// //                                             className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-amber-400"
// //                                             placeholder="+91 ..."
// //                                             value={form.phone}
// //                                             onChange={e => setForm({ ...form, phone: e.target.value })}
// //                                         />
// //                                     </div>
// //                                     <div>
// //                                         <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">
// //                                             Email
// //                                         </label>
// //                                         <input
// //                                             type="email"
// //                                             className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-amber-400"
// //                                             placeholder="supplier@email.com"
// //                                             value={form.email}
// //                                             onChange={e => setForm({ ...form, email: e.target.value })}
// //                                         />
// //                                     </div>
// //                                 </div>

// //                                 {/* Ingredients Supplied */}
// //                                 <div>
// //                                     <label className="block text-xs font-semibold text-gray-500 uppercase mb-1">
// //                                         Ingredients Supplied
// //                                     </label>
// //                                     <input
// //                                         type="text"
// //                                         className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-amber-400"
// //                                         placeholder="Milk, Coffee Beans, Flour (comma-separated)"
// //                                         value={form.ingredients}
// //                                         onChange={e => setForm({ ...form, ingredients: e.target.value })}
// //                                     />
// //                                     <p className="text-xs text-gray-400 mt-1">Separate multiple ingredients with commas</p>
// //                                 </div>
// //                             </div>

// //                             <div className="flex justify-end gap-3 p-5 border-t border-gray-200">
// //                                 <button
// //                                     type="button"
// //                                     onClick={() => setShowModal(false)}
// //                                     className="px-4 py-2 border border-gray-200 rounded-lg text-gray-700 hover:bg-gray-50 transition"
// //                                 >
// //                                     Cancel
// //                                 </button>
// //                                 <button
// //                                     type="submit"
// //                                     disabled={saving}
// //                                     className="px-4 py-2 bg-amber-500 text-white rounded-lg hover:bg-amber-600 disabled:opacity-50 transition"
// //                                 >
// //                                     {saving ? 'Saving...' : editing ? 'Update Supplier' : 'Add Supplier'}
// //                                 </button>
// //                             </div>
// //                         </form>
// //                     </div>
// //                 </div>
// //             )}

// //             {/* Orders Modal */}
// //             {showOrdersModal && (
// //                 <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={() => setShowOrdersModal(false)}>
// //                     <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[80vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
// //                         <div className="flex justify-between items-center p-5 border-b border-gray-200">
// //                             <h2 className="text-xl font-bold text-gray-900">Supplier Orders</h2>
// //                             <button onClick={() => setShowOrdersModal(false)} className="p-1 hover:bg-gray-100 rounded-lg">
// //                                 <X size={18} />
// //                             </button>
// //                         </div>
// //                         <div className="p-5">
// //                             {selectedSupplierOrders.length === 0 ? (
// //                                 <div className="text-center py-8">
// //                                     <Package size={48} className="mx-auto text-gray-300 mb-3" />
// //                                     <p className="text-gray-500">No orders found for this supplier</p>
// //                                 </div>
// //                             ) : (
// //                                 <div className="space-y-4">
// //                                     {selectedSupplierOrders.map(order => (
// //                                         <div key={order._id} className="border border-gray-200 rounded-lg p-4">
// //                                             <div className="flex justify-between items-start mb-3">
// //                                                 <div>
// //                                                     <span className="font-mono text-sm font-bold text-amber-600">{order.orderNumber}</span>
// //                                                     <span className={`ml-2 px-2 py-0.5 rounded-full text-xs font-semibold ${getStatusBadge(order.status)}`}>
// //                                                         {order.status}
// //                                                     </span>
// //                                                 </div>
// //                                                 <div className="text-right">
// //                                                     <p className="font-bold">₹{order.totalAmount}</p>
// //                                                     <p className="text-xs text-gray-400">{new Date(order.createdAt).toLocaleDateString()}</p>
// //                                                 </div>
// //                                             </div>
// //                                             <div className="text-sm">
// //                                                 <p className="font-medium mb-1">Items:</p>
// //                                                 <div className="flex flex-wrap gap-1">
// //                                                     {order.items.map((item, idx) => (
// //                                                         <span key={idx} className="px-2 py-0.5 bg-gray-100 rounded-full text-xs">
// //                                                             {item.itemName}: {item.quantity} {item.unit}
// //                                                         </span>
// //                                                     ))}
// //                                                 </div>
// //                                             </div>
// //                                             {order.deliveredAt && (
// //                                                 <p className="text-xs text-green-600 mt-2">Delivered: {new Date(order.deliveredAt).toLocaleDateString()}</p>
// //                                             )}
// //                                         </div>
// //                                     ))}
// //                                 </div>
// //                             )}
// //                         </div>
// //                     </div>
// //                 </div>
// //             )}

// //             {/* Delete Confirmation Modal */}
// //             {deleteTarget && (
// //                 <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={() => setDeleteTarget(null)}>
// //                     <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full" onClick={e => e.stopPropagation()}>
// //                         <div className="p-5 border-b border-gray-200">
// //                             <h2 className="text-xl font-bold text-gray-900">Delete Supplier</h2>
// //                         </div>
// //                         <div className="p-5">
// //                             <p className="text-gray-700">Are you sure you want to delete <span className="font-semibold">{deleteTarget.name}</span>?</p>
// //                             <p className="text-sm text-gray-500 mt-2">This action cannot be undone.</p>
// //                             {orders.filter(o => o.supplier?._id === deleteTarget._id).length > 0 && (
// //                                 <p className="text-sm text-red-500 mt-2">
// //                                     ⚠️ This supplier has {orders.filter(o => o.supplier?._id === deleteTarget._id).length} order(s). 
// //                                     Delete may affect order history.
// //                                 </p>
// //                             )}
// //                         </div>
// //                         <div className="flex justify-end gap-3 p-5 border-t border-gray-200">
// //                             <button
// //                                 onClick={() => setDeleteTarget(null)}
// //                                 className="px-4 py-2 border border-gray-200 rounded-lg text-gray-700 hover:bg-gray-50 transition"
// //                             >
// //                                 Cancel
// //                             </button>
// //                             <button
// //                                 onClick={handleDelete}
// //                                 disabled={deleting}
// //                                 className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 disabled:opacity-50 transition"
// //                             >
// //                                 {deleting ? 'Deleting...' : 'Yes, Delete'}
// //                             </button>
// //                         </div>
// //                     </div>
// //                 </div>
// //             )}
// //         </div>
// //     );
// // }
// import React, { useEffect, useMemo, useState } from 'react';
// import api from '../../services/api';
// import toast from 'react-hot-toast';
// import {
//     AlertTriangle,
//     CheckCircle,
//     Mail,
//     Package,
//     Phone,
//     Plus,
//     RefreshCw,
//     Trash2,
//     Truck,
//     X,
//     Edit2,
// } from 'lucide-react';
// import { EmptyState, LoadingSpinner } from '../../components/shared/StatusBadge';

// const EMPTY_SUPPLIER = {
//     name: '',
//     contactName: '',
//     phone: '',
//     email: '',
//     accountName: '',
//     upiId: '',
//     qrCodeUrl: '',
//     ingredients: '',
// };
// const DELIVERY_ADDRESS = 'Roller Coaster Cafe, Under Nutan School, Juna Road, Opposite Navjeevan Hospital, Bareja, Ahmedabad, Gujarat 382425';

// const formatCurrency = (value) => `Rs. ${Number(value || 0).toFixed(2)}`;
// const normalizePriceInput = (value) => {
//     if (value === '') return '';
//     const cleaned = String(value).replace(/[^0-9.]/g, '');
//     const decimalParts = cleaned.split('.');
//     if (decimalParts.length <= 1) return cleaned;
//     return `${decimalParts[0]}.${decimalParts.slice(1).join('')}`;
// };

// const getStatusClasses = (status) => {
//     switch (status) {
//         case 'accepted':
//             return 'bg-blue-100 text-blue-700';
//         case 'delivered':
//             return 'bg-green-100 text-green-700';
//         case 'rejected':
//             return 'bg-red-100 text-red-700';
//         case 'processing':
//         case 'shipped':
//             return 'bg-purple-100 text-purple-700';
//         default:
//             return 'bg-amber-100 text-amber-700';
//     }
// };

// export default function SupplierManagementPage() {
//     const [suppliers, setSuppliers] = useState([]);
//     const [orders, setOrders] = useState([]);
//     const [lowStockItems, setLowStockItems] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [refreshing, setRefreshing] = useState(false);
//     const [showSupplierModal, setShowSupplierModal] = useState(false);
//     const [editingSupplier, setEditingSupplier] = useState(null);
//     const [supplierForm, setSupplierForm] = useState(EMPTY_SUPPLIER);
//     const [savingSupplier, setSavingSupplier] = useState(false);
//     const [deleteTarget, setDeleteTarget] = useState(null);
//     const [deleting, setDeleting] = useState(false);
//     const [selectedOrderSupplier, setSelectedOrderSupplier] = useState(null);
//     const [orderDraftSupplierId, setOrderDraftSupplierId] = useState('');
//     const [orderDrafts, setOrderDrafts] = useState({});
//     const [creatingOrder, setCreatingOrder] = useState(false);
//     const [deliveringOrderId, setDeliveringOrderId] = useState('');
//     const [orderDraftPaymentMethod, setOrderDraftPaymentMethod] = useState('cod');
//     const [paymentDrafts, setPaymentDrafts] = useState({});
//     const [savingPaymentId, setSavingPaymentId] = useState('');

//     const refreshData = async (isInitial = false) => {
//         if (isInitial) {
//             setLoading(true);
//         } else {
//             setRefreshing(true);
//         }

//         try {
//             const [suppliersRes, ordersRes, lowStockRes] = await Promise.allSettled([
//                 api.get('/manager/suppliers'),
//                 api.get('/manager/supplier-orders'),
//                 api.get('/inventory/low-stock'),
//             ]);

//             const supplierList = suppliersRes.status === 'fulfilled' && Array.isArray(suppliersRes.value.data)
//                 ? suppliersRes.value.data
//                 : [];
//             const orderList = ordersRes.status === 'fulfilled' && Array.isArray(ordersRes.value.data)
//                 ? ordersRes.value.data
//                 : [];
//             const lowStockList = lowStockRes.status === 'fulfilled' && Array.isArray(lowStockRes.value.data)
//                 ? lowStockRes.value.data
//                 : [];

//             setSuppliers(supplierList);
//             setOrders(orderList);
//             setLowStockItems(lowStockList);
//             setSelectedOrderSupplier((current) => {
//                 if (!current) return null;
//                 return supplierList.find((supplier) => supplier._id === current._id) || current;
//             });
//             setOrderDrafts((current) => {
//                 const nextDrafts = { ...current };
//                 lowStockList.forEach((item) => {
//                     if (!nextDrafts[item._id]) {
//                         const suggestedQty = Math.max(1, Math.ceil((Number(item.reorderLevel || 0) * 2) - Number(item.currentStock || 0)));
//                         nextDrafts[item._id] = { quantity: String(suggestedQty), price: '' };
//                     }
//                 });
//                 return lowStockList.length > 0 ? nextDrafts : {};
//             });
//             setPaymentDrafts((current) => {
//                 const nextDrafts = { ...current };
//                 orderList.forEach((order) => {
//                     nextDrafts[order._id] = {
//                         paymentMethod: order.paymentMethod || nextDrafts[order._id]?.paymentMethod || 'cod',
//                         paymentStatus: order.paymentStatus || nextDrafts[order._id]?.paymentStatus || 'unpaid',
//                         paymentReference: order.paymentReference || nextDrafts[order._id]?.paymentReference || '',
//                         paymentNotes: order.paymentNotes || nextDrafts[order._id]?.paymentNotes || '',
//                     };
//                 });
//                 return nextDrafts;
//             });

//             if (suppliersRes.status === 'rejected') {
//                 toast.error(suppliersRes.reason?.response?.data?.message || 'Failed to load suppliers');
//             }
//             if (ordersRes.status === 'rejected') {
//                 toast.error(ordersRes.reason?.response?.data?.message || 'Failed to load supplier orders');
//             }
//             if (lowStockRes.status === 'rejected') {
//                 console.error('Low-stock fetch failed:', lowStockRes.reason);
//             }
//         } catch (err) {
//             toast.error(err.response?.data?.message || 'Failed to load supplier workflow data');
//         } finally {
//             setLoading(false);
//             setRefreshing(false);
//         }
//     };

//     useEffect(() => {
//         refreshData(true);
//         const intervalId = setInterval(() => refreshData(false), 30000);
//         return () => clearInterval(intervalId);
//     }, []);

//     const supplierOrderMap = useMemo(() => {
//         const map = new Map();
//         suppliers.forEach((supplier) => {
//             map.set(supplier._id, orders.filter((order) => order.supplier?._id === supplier._id));
//         });
//         return map;
//     }, [suppliers, orders]);

//     const openCreateSupplier = () => {
//         setEditingSupplier(null);
//         setSupplierForm(EMPTY_SUPPLIER);
//         setShowSupplierModal(true);
//     };

//     const openEditSupplier = (supplier) => {
//         setEditingSupplier(supplier);
//         setSupplierForm({
//             name: supplier.name || '',
//             contactName: supplier.contactName || '',
//             phone: supplier.phone || '',
//             email: supplier.email || '',
//             accountName: supplier.accountName || '',
//             upiId: supplier.upiId || '',
//             qrCodeUrl: supplier.qrCodeUrl || '',
//             ingredients: (supplier.ingredients || []).join(', '),
//         });
//         setShowSupplierModal(true);
//     };

//     const saveSupplier = async (event) => {
//         event.preventDefault();
//         if (!supplierForm.name.trim()) {
//             toast.error('Supplier name is required');
//             return;
//         }

//         setSavingSupplier(true);
//         try {
//             const payload = {
//                 name: supplierForm.name.trim(),
//                 contactName: supplierForm.contactName.trim(),
//                 phone: supplierForm.phone.trim(),
//                 email: supplierForm.email.trim(),
//                 accountName: supplierForm.accountName.trim(),
//                 upiId: supplierForm.upiId.trim(),
//                 qrCodeUrl: supplierForm.qrCodeUrl.trim(),
//                 ingredients: supplierForm.ingredients.split(',').map((entry) => entry.trim()).filter(Boolean),
//             };

//             if (editingSupplier) {
//                 await api.put(`/manager/suppliers/${editingSupplier._id}`, payload);
//                 toast.success('Supplier updated successfully');
//             } else {
//                 await api.post('/manager/suppliers', payload);
//                 toast.success('Supplier added successfully');
//             }

//             setShowSupplierModal(false);
//             setSupplierForm(EMPTY_SUPPLIER);
//             await refreshData(false);
//         } catch (err) {
//             toast.error(err.response?.data?.message || 'Failed to save supplier');
//         } finally {
//             setSavingSupplier(false);
//         }
//     };

//     const deleteSupplier = async () => {
//         if (!deleteTarget) return;
//         setDeleting(true);
//         try {
//             await api.delete(`/manager/suppliers/${deleteTarget._id}`);
//             toast.success('Supplier deleted successfully');
//             setDeleteTarget(null);
//             await refreshData(false);
//         } catch (err) {
//             toast.error(err.response?.data?.message || 'Failed to delete supplier');
//         } finally {
//             setDeleting(false);
//         }
//     };

//     const updateDraft = (itemId, key, value) => {
//         setOrderDrafts((current) => ({
//             ...current,
//             [itemId]: {
//                 ...(current[itemId] || { quantity: '1', price: '' }),
//                 [key]: key === 'price'
//                     ? normalizePriceInput(value)
//                     : value,
//             },
//         }));
//     };

//     const updatePaymentDraft = (orderId, key, value) => {
//         setPaymentDrafts((current) => ({
//             ...current,
//             [orderId]: {
//                 paymentMethod: current[orderId]?.paymentMethod || 'cod',
//                 paymentStatus: current[orderId]?.paymentStatus || 'unpaid',
//                 paymentReference: current[orderId]?.paymentReference || '',
//                 paymentNotes: current[orderId]?.paymentNotes || '',
//                 ...current[orderId],
//                 [key]: value,
//             },
//         }));
//     };

//     const createPurchaseOrder = async () => {
//         if (!orderDraftSupplierId) {
//             toast.error('Select a supplier first');
//             return;
//         }

//         const items = lowStockItems
//             .map((item) => {
//                 const quantity = Number(orderDrafts[item._id]?.quantity || 0);
//                 const price = Number(orderDrafts[item._id]?.price || 0);
//                 return quantity > 0 ? {
//                     inventoryItemId: item._id,
//                     quantity,
//                     price,
//                 } : null;
//             })
//             .filter(Boolean);

//         if (items.length === 0) {
//             toast.error('At least one low-stock item must be included');
//             return;
//         }

//         setCreatingOrder(true);
//         try {
//             await api.post('/manager/supplier-orders/create-from-low-stock', {
//                 supplierId: orderDraftSupplierId,
//                 items,
//                 deliveryAddress: DELIVERY_ADDRESS,
//                 notes: 'Urgent low-stock purchase order created from Supplier Management',
//                 paymentMethod: orderDraftPaymentMethod,
//             });
//             toast.success('Purchase order created and email sent to supplier');
//             setOrderDraftSupplierId('');
//             setOrderDraftPaymentMethod('cod');
//             await refreshData(false);
//         } catch (err) {
//             toast.error(err.response?.data?.message || 'Failed to create purchase order');
//         } finally {
//             setCreatingOrder(false);
//         }
//     };

//     const confirmDelivery = async (orderId) => {
//         setDeliveringOrderId(orderId);
//         try {
//             await api.patch(`/manager/supplier-orders/${orderId}/deliver`);
//             toast.success('Delivery confirmed and inventory stock updated');
//             await refreshData(false);
//         } catch (err) {
//             toast.error(err.response?.data?.message || 'Failed to confirm delivery');
//         } finally {
//             setDeliveringOrderId('');
//         }
//     };

//     const savePaymentDetails = async (orderId) => {
//         const paymentDraft = paymentDrafts[orderId];
//         if (!paymentDraft) return;

//         setSavingPaymentId(orderId);
//         try {
//             await api.patch(`/manager/supplier-orders/${orderId}/payment`, paymentDraft);
//             toast.success('Payment details updated successfully');
//             await refreshData(false);
//         } catch (err) {
//             toast.error(err.response?.data?.message || 'Failed to update payment details');
//         } finally {
//             setSavingPaymentId('');
//         }
//     };

//     const selectedSupplierOrders = selectedOrderSupplier
//         ? (supplierOrderMap.get(selectedOrderSupplier._id) || [])
//         : [];
//     const selectedDraftSupplier = suppliers.find((supplier) => supplier._id === orderDraftSupplierId) || null;

//     const pendingCount = orders.filter((order) => order.status === 'pending').length;
//     const acceptedCount = orders.filter((order) => order.status === 'accepted').length;
//     const deliveredCount = orders.filter((order) => order.status === 'delivered').length;

//     if (loading) {
//         return <LoadingSpinner />;
//     }

//     return (
//         <div className="space-y-6">
//             <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
//                 <div>
//                     <h1 className="text-2xl font-bold text-gray-900">Supplier Management</h1>
//                     <p className="mt-1 text-sm text-gray-500">Create purchase orders, track supplier responses, and confirm delivery.</p>
//                 </div>
//                 <div className="flex gap-2">
//                     <button
//                         onClick={() => refreshData(false)}
//                         disabled={refreshing}
//                         className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-60"
//                     >
//                         <RefreshCw size={15} className={refreshing ? 'animate-spin' : ''} />
//                         Refresh
//                     </button>
//                     <button
//                         onClick={openCreateSupplier}
//                         className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-white hover:bg-amber-600"
//                     >
//                         <Plus size={15} />
//                         Add Supplier
//                     </button>
//                 </div>
//             </div>

//             <div className="grid gap-4 md:grid-cols-4">
//                 <div className="rounded-xl border border-gray-200 bg-white p-4">
//                     <p className="text-xs uppercase tracking-wide text-gray-500">Suppliers</p>
//                     <p className="mt-2 text-2xl font-bold text-gray-900">{suppliers.length}</p>
//                 </div>
//                 <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
//                     <p className="text-xs uppercase tracking-wide text-amber-700">Pending Orders</p>
//                     <p className="mt-2 text-2xl font-bold text-amber-800">{pendingCount}</p>
//                 </div>
//                 <div className="rounded-xl border border-blue-200 bg-blue-50 p-4">
//                     <p className="text-xs uppercase tracking-wide text-blue-700">Accepted Orders</p>
//                     <p className="mt-2 text-2xl font-bold text-blue-800">{acceptedCount}</p>
//                 </div>
//                 <div className="rounded-xl border border-green-200 bg-green-50 p-4">
//                     <p className="text-xs uppercase tracking-wide text-green-700">Delivered Orders</p>
//                     <p className="mt-2 text-2xl font-bold text-green-800">{deliveredCount}</p>
//                 </div>
//             </div>

//             <section className="rounded-2xl border border-gray-200 bg-white">
//                 <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
//                     <div>
//                         <h2 className="text-lg font-semibold text-gray-900">Low Stock to Purchase Order</h2>
//                         <p className="text-sm text-gray-500">Kitchen low-stock items flow into manager ordering here.</p>
//                     </div>
//                     <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-700">
//                         {lowStockItems.length} low stock
//                     </span>
//                 </div>

//                 {lowStockItems.length === 0 ? (
//                     <div className="px-5 py-10 text-center">
//                         <CheckCircle size={42} className="mx-auto text-green-500" />
//                         <p className="mt-3 font-semibold text-gray-900">No low-stock items right now</p>
//                         <p className="text-sm text-gray-500">When kitchen inventory drops below reorder level, it will appear here for manager ordering.</p>
//                     </div>
//                 ) : (
//                     <div className="space-y-4 p-5">
//                         <div className="grid gap-4 lg:grid-cols-[2fr,1fr]">
//                             <div className="overflow-x-auto rounded-xl border border-gray-200">
//                                 <table className="w-full text-sm">
//                                     <thead className="bg-gray-50 text-gray-600">
//                                         <tr>
//                                             <th className="px-4 py-3 text-left">Item</th>
//                                             <th className="px-4 py-3 text-left">Current</th>
//                                             <th className="px-4 py-3 text-left">Reorder</th>
//                                             <th className="px-4 py-3 text-left">Order Qty</th>
//                                             <th className="px-4 py-3 text-left">Price</th>
//                                         </tr>
//                                     </thead>
//                                     <tbody className="divide-y divide-gray-100">
//                                         {lowStockItems.map((item) => (
//                                             <tr key={item._id}>
//                                                 <td className="px-4 py-3">
//                                                     <div className="font-medium text-gray-900">{item.name}</div>
//                                                     <div className="text-xs text-gray-400">{item.unit}</div>
//                                                 </td>
//                                                 <td className="px-4 py-3 font-semibold text-red-600">{item.currentStock}</td>
//                                                 <td className="px-4 py-3 text-gray-600">{item.reorderLevel}</td>
//                                                 <td className="px-4 py-3">
//                                                     <input
//                                                         type="number"
//                                                         min="1"
//                                                         value={orderDrafts[item._id]?.quantity ?? 1}
//                                                         onChange={(event) => updateDraft(item._id, 'quantity', event.target.value)}
//                                                         className="w-24 rounded-lg border border-gray-200 px-3 py-2 focus:border-amber-400 focus:outline-none"
//                                                     />
//                                                 </td>
//                                                 <td className="px-4 py-3">
//                                                     <input
//                                                         type="number"
//                                                         min="0"
//                                                         step="0.01"
//                                                         value={orderDrafts[item._id]?.price ?? 0}
//                                                         onChange={(event) => updateDraft(item._id, 'price', event.target.value)}
//                                                         className="w-28 rounded-lg border border-gray-200 px-3 py-2 focus:border-amber-400 focus:outline-none"
//                                                     />
//                                                 </td>
//                                             </tr>
//                                         ))}
//                                     </tbody>
//                                 </table>
//                             </div>

//                             <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
//                                 <div className="flex items-start gap-3">
//                                     <AlertTriangle size={18} className="mt-0.5 text-amber-600" />
//                                     <div>
//                                         <p className="font-semibold text-amber-900">Create Manager Purchase Order</p>
//                                         <p className="mt-1 text-sm text-amber-800">Choose the supplier who should receive the low-stock delivery request by email.</p>
//                                     </div>
//                                 </div>

//                                 <div className="mt-4 space-y-3">
//                                     <select
//                                         value={orderDraftSupplierId}
//                                         onChange={(event) => setOrderDraftSupplierId(event.target.value)}
//                                         className="w-full rounded-lg border border-amber-200 bg-white px-3 py-2 text-sm focus:border-amber-400 focus:outline-none"
//                                     >
//                                         <option value="">Select supplier</option>
//                                         {suppliers.map((supplier) => (
//                                             <option key={supplier._id} value={supplier._id}>
//                                                 {supplier.name} {supplier.email ? `- ${supplier.email}` : ''}
//                                             </option>
//                                         ))}
//                                     </select>

//                                     <div className="rounded-lg border border-amber-200 bg-white p-3">
//                                         <p className="text-xs font-semibold uppercase tracking-wide text-amber-700">Payment Option</p>
//                                         <div className="mt-3 grid grid-cols-2 gap-2">
//                                             <button
//                                                 type="button"
//                                                 onClick={() => setOrderDraftPaymentMethod('cod')}
//                                                 className={`rounded-lg border px-3 py-2 text-sm font-semibold ${orderDraftPaymentMethod === 'cod' ? 'border-amber-500 bg-amber-100 text-amber-900' : 'border-gray-200 text-gray-600'}`}
//                                             >
//                                                 COD
//                                             </button>
//                                             <button
//                                                 type="button"
//                                                 onClick={() => setOrderDraftPaymentMethod('online')}
//                                                 className={`rounded-lg border px-3 py-2 text-sm font-semibold ${orderDraftPaymentMethod === 'online' ? 'border-amber-500 bg-amber-100 text-amber-900' : 'border-gray-200 text-gray-600'}`}
//                                             >
//                                                 Online
//                                             </button>
//                                         </div>
//                                     </div>

//                                     {orderDraftPaymentMethod === 'online' && selectedDraftSupplier && (
//                                         <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3">
//                                             <p className="text-sm font-semibold text-emerald-900">Supplier QR for online payment</p>
//                                             <p className="mt-1 text-xs text-emerald-700">{selectedDraftSupplier.accountName || selectedDraftSupplier.name}</p>
//                                             <p className="text-xs text-emerald-700">{selectedDraftSupplier.upiId || 'UPI ID not added yet'}</p>
//                                             {selectedDraftSupplier.qrCodeUrl ? (
//                                                 <img
//                                                     src={selectedDraftSupplier.qrCodeUrl}
//                                                     alt={`${selectedDraftSupplier.name} QR`}
//                                                     className="mt-3 h-36 w-36 rounded-xl border border-emerald-200 bg-white object-contain p-2"
//                                                 />
//                                             ) : (
//                                                 <p className="mt-2 text-xs text-amber-700">This supplier does not have a QR code yet. Add it in supplier details.</p>
//                                             )}
//                                         </div>
//                                     )}

//                                     <button
//                                         onClick={createPurchaseOrder}
//                                         disabled={creatingOrder || !orderDraftSupplierId}
//                                         className="w-full rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-white hover:bg-amber-600 disabled:opacity-60"
//                                     >
//                                         {creatingOrder ? 'Sending Order...' : 'Send Purchase Order Email'}
//                                     </button>
//                                 </div>
//                             </div>
//                         </div>
//                     </div>
//                 )}
//             </section>

//             <section className="space-y-4">
//                 <div className="flex items-center justify-between">
//                     <h2 className="text-lg font-semibold text-gray-900">Suppliers</h2>
//                     <p className="text-sm text-gray-500">Manager can open any supplier to check pending, accepted, rejected, and delivered orders.</p>
//                 </div>

//                 {suppliers.length === 0 ? (
//                     <EmptyState icon="🚚" message="No suppliers added yet." />
//                 ) : (
//                     <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
//                         {suppliers.map((supplier) => {
//                             const supplierOrders = supplierOrderMap.get(supplier._id) || [];
//                             const supplierPending = supplierOrders.filter((order) => order.status === 'pending').length;
//                             const supplierAccepted = supplierOrders.filter((order) => order.status === 'accepted').length;
//                             const supplierDelivered = supplierOrders.filter((order) => order.status === 'delivered').length;

//                             return (
//                                 <div key={supplier._id} className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
//                                     <div className="flex items-start justify-between">
//                                         <div className="flex items-center gap-3">
//                                             <div className="rounded-xl bg-amber-100 p-2 text-amber-700">
//                                                 <Truck size={18} />
//                                             </div>
//                                             <div>
//                                                 <h3 className="font-semibold text-gray-900">{supplier.name}</h3>
//                                                 <p className="text-xs text-gray-500">{supplier.contactName || 'No contact name'}</p>
//                                             </div>
//                                         </div>
//                                         <div className="flex gap-1">
//                                             <button onClick={() => setSelectedOrderSupplier(supplier)} className="rounded-lg p-2 text-green-600 hover:bg-green-50" title="View supplier orders">
//                                                 <Package size={15} />
//                                             </button>
//                                             <button onClick={() => openEditSupplier(supplier)} className="rounded-lg p-2 text-blue-600 hover:bg-blue-50" title="Edit supplier">
//                                                 <Edit2 size={15} />
//                                             </button>
//                                             <button onClick={() => setDeleteTarget(supplier)} className="rounded-lg p-2 text-red-600 hover:bg-red-50" title="Delete supplier">
//                                                 <Trash2 size={15} />
//                                             </button>
//                                         </div>
//                                     </div>

//                                     <div className="mt-4 space-y-2 text-sm text-gray-600">
//                                         <div className="flex items-center gap-2">
//                                             <Phone size={14} className="text-gray-400" />
//                                             <span>{supplier.phone || 'No phone'}</span>
//                                         </div>
//                                         <div className="flex items-center gap-2">
//                                             <Mail size={14} className="text-gray-400" />
//                                             <span>{supplier.email || 'No email'}</span>
//                                         </div>
//                                         {supplier.upiId && (
//                                             <div className="rounded-lg bg-emerald-50 px-3 py-2 text-xs text-emerald-700">
//                                                 Payment UPI: {supplier.upiId}
//                                             </div>
//                                         )}
//                                     </div>

//                                     <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
//                                         <div className="rounded-lg bg-amber-50 px-2 py-3 text-amber-700"><div className="font-bold">{supplierPending}</div><div>Pending</div></div>
//                                         <div className="rounded-lg bg-blue-50 px-2 py-3 text-blue-700"><div className="font-bold">{supplierAccepted}</div><div>Accepted</div></div>
//                                         <div className="rounded-lg bg-green-50 px-2 py-3 text-green-700"><div className="font-bold">{supplierDelivered}</div><div>Delivered</div></div>
//                                     </div>

//                                     {supplier.ingredients?.length > 0 && (
//                                         <div className="mt-4 flex flex-wrap gap-2">
//                                             {supplier.ingredients.map((ingredient) => (
//                                                 <span key={ingredient} className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-600">
//                                                     {ingredient}
//                                                 </span>
//                                             ))}
//                                         </div>
//                                     )}
//                                 </div>
//                             );
//                         })}
//                     </div>
//                 )}
//             </section>

//             {showSupplierModal && (
//                 <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={() => setShowSupplierModal(false)}>
//                     <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl" onClick={(event) => event.stopPropagation()}>
//                         <div className="flex items-center justify-between border-b border-gray-100 p-5">
//                             <h2 className="text-xl font-bold text-gray-900">{editingSupplier ? 'Edit Supplier' : 'Add Supplier'}</h2>
//                             <button onClick={() => setShowSupplierModal(false)} className="rounded-lg p-2 text-gray-500 hover:bg-gray-100">
//                                 <X size={18} />
//                             </button>
//                         </div>

//                         <form onSubmit={saveSupplier} className="space-y-4 p-5">
//                             <input type="text" value={supplierForm.name} onChange={(event) => setSupplierForm((current) => ({ ...current, name: event.target.value }))} placeholder="Supplier name" className="w-full rounded-lg border border-gray-200 px-3 py-2 focus:border-amber-400 focus:outline-none" required />
//                             <input type="text" value={supplierForm.contactName} onChange={(event) => setSupplierForm((current) => ({ ...current, contactName: event.target.value }))} placeholder="Contact person" className="w-full rounded-lg border border-gray-200 px-3 py-2 focus:border-amber-400 focus:outline-none" />
//                             <div className="grid grid-cols-2 gap-3">
//                                 <input type="text" value={supplierForm.phone} onChange={(event) => setSupplierForm((current) => ({ ...current, phone: event.target.value }))} placeholder="Phone" className="w-full rounded-lg border border-gray-200 px-3 py-2 focus:border-amber-400 focus:outline-none" />
//                                 <input type="email" value={supplierForm.email} onChange={(event) => setSupplierForm((current) => ({ ...current, email: event.target.value }))} placeholder="Email" className="w-full rounded-lg border border-gray-200 px-3 py-2 focus:border-amber-400 focus:outline-none" />
//                             </div>
//                             <input type="text" value={supplierForm.accountName} onChange={(event) => setSupplierForm((current) => ({ ...current, accountName: event.target.value }))} placeholder="Payment account name" className="w-full rounded-lg border border-gray-200 px-3 py-2 focus:border-amber-400 focus:outline-none" />
//                             <div className="grid grid-cols-2 gap-3">
//                                 <input type="text" value={supplierForm.upiId} onChange={(event) => setSupplierForm((current) => ({ ...current, upiId: event.target.value }))} placeholder="UPI ID" className="w-full rounded-lg border border-gray-200 px-3 py-2 focus:border-amber-400 focus:outline-none" />
//                                 <input type="url" value={supplierForm.qrCodeUrl} onChange={(event) => setSupplierForm((current) => ({ ...current, qrCodeUrl: event.target.value }))} placeholder="QR code image URL" className="w-full rounded-lg border border-gray-200 px-3 py-2 focus:border-amber-400 focus:outline-none" />
//                             </div>
//                             <input type="text" value={supplierForm.ingredients} onChange={(event) => setSupplierForm((current) => ({ ...current, ingredients: event.target.value }))} placeholder="Ingredients supplied, comma separated" className="w-full rounded-lg border border-gray-200 px-3 py-2 focus:border-amber-400 focus:outline-none" />

//                             <div className="flex justify-end gap-3 pt-2">
//                                 <button type="button" onClick={() => setShowSupplierModal(false)} className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50">Cancel</button>
//                                 <button type="submit" disabled={savingSupplier} className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-white hover:bg-amber-600 disabled:opacity-60">
//                                     {savingSupplier ? 'Saving...' : editingSupplier ? 'Update Supplier' : 'Add Supplier'}
//                                 </button>
//                             </div>
//                         </form>
//                     </div>
//                 </div>
//             )}

//             {selectedOrderSupplier && (
//                 <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={() => setSelectedOrderSupplier(null)}>
//                     <div className="w-full max-w-3xl rounded-2xl bg-white shadow-2xl" onClick={(event) => event.stopPropagation()}>
//                         <div className="flex items-center justify-between border-b border-gray-100 p-5">
//                             <div>
//                                 <h2 className="text-xl font-bold text-gray-900">{selectedOrderSupplier.name} Orders</h2>
//                                 <p className="text-sm text-gray-500">Accepted supplier orders can be confirmed as delivered here.</p>
//                             </div>
//                             <button onClick={() => setSelectedOrderSupplier(null)} className="rounded-lg p-2 text-gray-500 hover:bg-gray-100">
//                                 <X size={18} />
//                             </button>
//                         </div>

//                         <div className="max-h-[75vh] space-y-4 overflow-y-auto p-5">
//                             {selectedSupplierOrders.length === 0 ? (
//                                 <EmptyState icon="📦" message="No purchase orders for this supplier yet." />
//                             ) : (
//                                 selectedSupplierOrders.map((order) => (
//                                     <div key={order._id} className="rounded-xl border border-gray-200 p-4">
//                                         <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
//                                             <div>
//                                                 <div className="flex items-center gap-2">
//                                                     <span className="font-mono font-bold text-amber-600">{order.orderNumber}</span>
//                                                     <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${getStatusClasses(order.status)}`}>{order.status}</span>
//                                                 </div>
//                                                 <p className="mt-2 text-sm text-gray-500">Created {new Date(order.createdAt).toLocaleString()}</p>
//                                                 {order.acceptedAt && <p className="text-sm text-blue-600">Supplier accepted: {new Date(order.acceptedAt).toLocaleString()}</p>}
//                                                 {order.deliveredAt && <p className="text-sm text-green-600">Delivered: {new Date(order.deliveredAt).toLocaleString()}</p>}
//                                                 {order.rejectionReason && <p className="text-sm text-red-600">Rejection reason: {order.rejectionReason}</p>}
//                                                 <p className="text-sm text-gray-600">
//                                                     Payment: <span className="font-semibold uppercase">{paymentDrafts[order._id]?.paymentMethod || order.paymentMethod || 'cod'}</span>
//                                                     {' • '}
//                                                     <span className={`font-semibold ${(paymentDrafts[order._id]?.paymentStatus || order.paymentStatus || 'unpaid') === 'paid' ? 'text-green-600' : 'text-amber-600'}`}>
//                                                         {paymentDrafts[order._id]?.paymentStatus || order.paymentStatus || 'unpaid'}
//                                                     </span>
//                                                 </p>
//                                                 {order.paidAt && <p className="text-sm text-green-600">Paid: {new Date(order.paidAt).toLocaleString()}</p>}
//                                             </div>
//                                             <div className="text-right">
//                                                 <p className="text-lg font-bold text-gray-900">{formatCurrency(order.totalAmount)}</p>
//                                                 {['accepted', 'processing', 'shipped'].includes(order.status) && (
//                                                     <button onClick={() => confirmDelivery(order._id)} disabled={deliveringOrderId === order._id} className="mt-3 rounded-lg bg-green-500 px-4 py-2 text-sm font-semibold text-white hover:bg-green-600 disabled:opacity-60">
//                                                         {deliveringOrderId === order._id ? 'Updating...' : 'Confirm Delivery'}
//                                                     </button>
//                                                 )}
//                                             </div>
//                                         </div>

//                                         <div className="mt-4 grid gap-2 md:grid-cols-2">
//                                             {order.items.map((item) => (
//                                                 <div key={`${order._id}-${item.inventoryItem?._id || item.itemName}`} className="rounded-lg bg-gray-50 px-3 py-2 text-sm">
//                                                     <div className="font-medium text-gray-900">{item.itemName}</div>
//                                                     <div className="text-gray-500">{item.quantity} {item.unit} • {formatCurrency(item.price)}</div>
//                                                 </div>
//                                             ))}
//                                         </div>

//                                         {order.status !== 'rejected' && (
//                                             <div className="mt-4 rounded-xl border border-gray-200 bg-gray-50 p-4">
//                                                 <div className="grid gap-3 md:grid-cols-2">
//                                                     <div>
//                                                         <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-gray-500">Payment Method</label>
//                                                         <select
//                                                             value={paymentDrafts[order._id]?.paymentMethod || order.paymentMethod || 'cod'}
//                                                             onChange={(event) => updatePaymentDraft(order._id, 'paymentMethod', event.target.value)}
//                                                             className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm focus:border-amber-400 focus:outline-none"
//                                                         >
//                                                             <option value="cod">COD</option>
//                                                             <option value="online">Online Payment</option>
//                                                         </select>
//                                                     </div>
//                                                     <div>
//                                                         <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-gray-500">Payment Status</label>
//                                                         <select
//                                                             value={paymentDrafts[order._id]?.paymentStatus || order.paymentStatus || 'unpaid'}
//                                                             onChange={(event) => updatePaymentDraft(order._id, 'paymentStatus', event.target.value)}
//                                                             className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm focus:border-amber-400 focus:outline-none"
//                                                         >
//                                                             <option value="unpaid">Unpaid</option>
//                                                             <option value="paid">Paid</option>
//                                                         </select>
//                                                     </div>
//                                                 </div>

//                                                 <div className="mt-3 grid gap-3 md:grid-cols-2">
//                                                     <input
//                                                         type="text"
//                                                         value={paymentDrafts[order._id]?.paymentReference || ''}
//                                                         onChange={(event) => updatePaymentDraft(order._id, 'paymentReference', event.target.value)}
//                                                         placeholder="Payment reference / transaction ID"
//                                                         className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm focus:border-amber-400 focus:outline-none"
//                                                     />
//                                                     <input
//                                                         type="text"
//                                                         value={paymentDrafts[order._id]?.paymentNotes || ''}
//                                                         onChange={(event) => updatePaymentDraft(order._id, 'paymentNotes', event.target.value)}
//                                                         placeholder="Payment notes"
//                                                         className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm focus:border-amber-400 focus:outline-none"
//                                                     />
//                                                 </div>

//                                                 {(paymentDrafts[order._id]?.paymentMethod || order.paymentMethod || 'cod') === 'online' && (
//                                                     <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
//                                                         <p className="text-sm font-semibold text-emerald-900">Supplier online payment</p>
//                                                         <p className="mt-1 text-sm text-emerald-800">{order.supplier?.accountName || order.supplier?.name || 'Supplier'}</p>
//                                                         <p className="text-xs text-emerald-700">{order.supplier?.upiId || 'UPI ID not added yet'}</p>
//                                                         {order.supplier?.qrCodeUrl ? (
//                                                             <div className="mt-3">
//                                                                 <img
//                                                                     src={order.supplier.qrCodeUrl}
//                                                                     alt={`${order.supplier?.name || 'Supplier'} QR`}
//                                                                     className="h-44 w-44 rounded-xl border border-emerald-200 bg-white object-contain p-2"
//                                                                 />
//                                                                 <p className="mt-2 text-xs text-emerald-700">Manager can scan this QR and then mark the payment as paid.</p>
//                                                             </div>
//                                                         ) : (
//                                                             <p className="mt-2 text-xs text-amber-700">Supplier QR code is missing. Add it in the supplier form.</p>
//                                                         )}
//                                                     </div>
//                                                 )}

//                                                 <div className="mt-4 flex justify-end">
//                                                     <button
//                                                         onClick={() => savePaymentDetails(order._id)}
//                                                         disabled={savingPaymentId === order._id}
//                                                         className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-white hover:bg-amber-600 disabled:opacity-60"
//                                                     >
//                                                         {savingPaymentId === order._id ? 'Saving...' : 'Save Payment'}
//                                                     </button>
//                                                 </div>
//                                             </div>
//                                         )}
//                                     </div>
//                                 ))
//                             )}
//                         </div>
//                     </div>
//                 </div>
//             )}

//             {deleteTarget && (
//                 <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={() => setDeleteTarget(null)}>
//                     <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl" onClick={(event) => event.stopPropagation()}>
//                         <div className="border-b border-gray-100 p-5">
//                             <h2 className="text-xl font-bold text-gray-900">Delete Supplier</h2>
//                         </div>
//                         <div className="space-y-3 p-5">
//                             <p className="text-gray-700">Delete <span className="font-semibold">{deleteTarget.name}</span>?</p>
//                             <p className="text-sm text-gray-500">This removes the supplier record. Existing purchase orders will remain in history.</p>
//                         </div>
//                         <div className="flex justify-end gap-3 border-t border-gray-100 p-5">
//                             <button onClick={() => setDeleteTarget(null)} className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50">Cancel</button>
//                             <button onClick={deleteSupplier} disabled={deleting} className="rounded-lg bg-red-500 px-4 py-2 text-sm font-semibold text-white hover:bg-red-600 disabled:opacity-60">
//                                 {deleting ? 'Deleting...' : 'Delete Supplier'}
//                             </button>
//                         </div>
//                     </div>
//                 </div>
//             )}
//         </div>
//     );
// }
import React, { useEffect, useMemo, useState } from 'react';
import api from '../../services/api';
import toast from 'react-hot-toast';
import {
    AlertTriangle,
    CheckCircle,
    Mail,
    Package,
    Phone,
    Plus,
    RefreshCw,
    Trash2,
    Truck,
    X,
    Edit2,
    QrCode,
    DollarSign,
    Edit,
} from 'lucide-react';
import { EmptyState, LoadingSpinner } from '../../components/shared/StatusBadge';

const EMPTY_SUPPLIER = {
    name: '',
    contactName: '',
    phone: '',
    email: '',
    accountName: '',
    upiId: '',
    qrCodeUrl: '',
    ingredients: '',
};
const DELIVERY_ADDRESS = 'Roller Coaster Cafe, Under Nutan School, Juna Road, Opposite Navjeevan Hospital, Bareja, Ahmedabad, Gujarat 382425';

const formatCurrency = (value) => `Rs. ${Number(value || 0).toFixed(2)}`;

const getStatusClasses = (status) => {
    switch (status) {
        case 'accepted':
            return 'bg-blue-100 text-blue-700';
        case 'delivered':
            return 'bg-green-100 text-green-700';
        case 'rejected':
            return 'bg-red-100 text-red-700';
        case 'processing':
        case 'shipped':
            return 'bg-purple-100 text-purple-700';
        default:
            return 'bg-amber-100 text-amber-700';
    }
};

export default function SupplierManagementPage() {
    const [suppliers, setSuppliers] = useState([]);
    const [orders, setOrders] = useState([]);
    const [lowStockItems, setLowStockItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [showSupplierModal, setShowSupplierModal] = useState(false);
    const [editingSupplier, setEditingSupplier] = useState(null);
    const [supplierForm, setSupplierForm] = useState(EMPTY_SUPPLIER);
    const [savingSupplier, setSavingSupplier] = useState(false);
    const [deleteTarget, setDeleteTarget] = useState(null);
    const [deleting, setDeleting] = useState(false);
    const [selectedOrderSupplier, setSelectedOrderSupplier] = useState(null);
    const [orderDraftSupplierId, setOrderDraftSupplierId] = useState('');
    const [orderDrafts, setOrderDrafts] = useState({});
    const [creatingOrder, setCreatingOrder] = useState(false);
    const [deliveringOrderId, setDeliveringOrderId] = useState('');
    const [orderDraftPaymentMethod, setOrderDraftPaymentMethod] = useState('cod');
    const [paymentDrafts, setPaymentDrafts] = useState({});
    const [savingPaymentId, setSavingPaymentId] = useState('');
    const [showQrModal, setShowQrModal] = useState(false);
    const [qrOrder, setQrOrder] = useState(null);
    const [editingPricesForOrder, setEditingPricesForOrder] = useState(null);
    const [priceEdits, setPriceEdits] = useState({});
    const [savingPrices, setSavingPrices] = useState(false);

    const refreshData = async (isInitial = false) => {
        if (isInitial) {
            setLoading(true);
        } else {
            setRefreshing(true);
        }

        try {
            const [suppliersRes, ordersRes, lowStockRes] = await Promise.allSettled([
                api.get('/manager/suppliers'),
                api.get('/manager/supplier-orders'),
                api.get('/inventory/low-stock'),
            ]);

            const supplierList = suppliersRes.status === 'fulfilled' && Array.isArray(suppliersRes.value.data)
                ? suppliersRes.value.data
                : [];
            const orderList = ordersRes.status === 'fulfilled' && Array.isArray(ordersRes.value.data)
                ? ordersRes.value.data
                : [];
            const lowStockList = lowStockRes.status === 'fulfilled' && Array.isArray(lowStockRes.value.data)
                ? lowStockRes.value.data
                : [];

            setSuppliers(supplierList);
            setOrders(orderList);
            setLowStockItems(lowStockList);
            setSelectedOrderSupplier((current) => {
                if (!current) return null;
                return supplierList.find((supplier) => supplier._id === current._id) || current;
            });
            setOrderDrafts((current) => {
                const nextDrafts = { ...current };
                lowStockList.forEach((item) => {
                    if (!nextDrafts[item._id]) {
                        const suggestedQty = Math.max(1, Math.ceil((Number(item.reorderLevel || 0) * 2) - Number(item.currentStock || 0)));
                        nextDrafts[item._id] = { quantity: String(suggestedQty) };
                    }
                });
                return lowStockList.length > 0 ? nextDrafts : {};
            });
            setPaymentDrafts((current) => {
                const nextDrafts = { ...current };
                orderList.forEach((order) => {
                    nextDrafts[order._id] = {
                        paymentMethod: order.paymentMethod || nextDrafts[order._id]?.paymentMethod || 'cod',
                        paymentStatus: order.paymentStatus || nextDrafts[order._id]?.paymentStatus || 'unpaid',
                        paymentReference: order.paymentReference || nextDrafts[order._id]?.paymentReference || '',
                        paymentNotes: order.paymentNotes || nextDrafts[order._id]?.paymentNotes || '',
                    };
                });
                return nextDrafts;
            });

            if (suppliersRes.status === 'rejected') {
                toast.error(suppliersRes.reason?.response?.data?.message || 'Failed to load suppliers');
            }
            if (ordersRes.status === 'rejected') {
                toast.error(ordersRes.reason?.response?.data?.message || 'Failed to load supplier orders');
            }
            if (lowStockRes.status === 'rejected') {
                console.error('Low-stock fetch failed:', lowStockRes.reason);
            }
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed to load supplier workflow data');
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => {
        refreshData(true);
        const intervalId = setInterval(() => refreshData(false), 30000);
        return () => clearInterval(intervalId);
    }, []);

    const supplierOrderMap = useMemo(() => {
        const map = new Map();
        suppliers.forEach((supplier) => {
            map.set(supplier._id, orders.filter((order) => order.supplier?._id === supplier._id));
        });
        return map;
    }, [suppliers, orders]);

    const openCreateSupplier = () => {
        setEditingSupplier(null);
        setSupplierForm(EMPTY_SUPPLIER);
        setShowSupplierModal(true);
    };

    const openEditSupplier = (supplier) => {
        setEditingSupplier(supplier);
        setSupplierForm({
            name: supplier.name || '',
            contactName: supplier.contactName || '',
            phone: supplier.phone || '',
            email: supplier.email || '',
            accountName: supplier.accountName || '',
            upiId: supplier.upiId || '',
            qrCodeUrl: supplier.qrCodeUrl || '',
            ingredients: (supplier.ingredients || []).join(', '),
        });
        setShowSupplierModal(true);
    };

    const saveSupplier = async (event) => {
        event.preventDefault();
        if (!supplierForm.name.trim()) {
            toast.error('Supplier name is required');
            return;
        }

        setSavingSupplier(true);
        try {
            const payload = {
                name: supplierForm.name.trim(),
                contactName: supplierForm.contactName.trim(),
                phone: supplierForm.phone.trim(),
                email: supplierForm.email.trim(),
                accountName: supplierForm.accountName.trim(),
                upiId: supplierForm.upiId.trim(),
                qrCodeUrl: supplierForm.qrCodeUrl.trim(),
                ingredients: supplierForm.ingredients.split(',').map((entry) => entry.trim()).filter(Boolean),
            };

            if (editingSupplier) {
                await api.put(`/manager/suppliers/${editingSupplier._id}`, payload);
                toast.success('Supplier updated successfully');
            } else {
                await api.post('/manager/suppliers', payload);
                toast.success('Supplier added successfully');
            }

            setShowSupplierModal(false);
            setSupplierForm(EMPTY_SUPPLIER);
            await refreshData(false);
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed to save supplier');
        } finally {
            setSavingSupplier(false);
        }
    };

    const deleteSupplier = async () => {
        if (!deleteTarget) return;
        setDeleting(true);
        try {
            await api.delete(`/manager/suppliers/${deleteTarget._id}`);
            toast.success('Supplier deleted successfully');
            setDeleteTarget(null);
            await refreshData(false);
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed to delete supplier');
        } finally {
            setDeleting(false);
        }
    };

    const updateDraft = (itemId, key, value) => {
        setOrderDrafts((current) => ({
            ...current,
            [itemId]: {
                ...(current[itemId] || { quantity: '1' }),
                [key]: value,
            },
        }));
    };

    const updatePaymentDraft = (orderId, key, value) => {
        setPaymentDrafts((current) => ({
            ...current,
            [orderId]: {
                paymentMethod: current[orderId]?.paymentMethod || 'cod',
                paymentStatus: current[orderId]?.paymentStatus || 'unpaid',
                paymentReference: current[orderId]?.paymentReference || '',
                paymentNotes: current[orderId]?.paymentNotes || '',
                ...current[orderId],
                [key]: value,
            },
        }));
    };

    const createPurchaseOrder = async () => {
        if (!orderDraftSupplierId) {
            toast.error('Select a supplier first');
            return;
        }

        const items = lowStockItems
            .map((item) => {
                const quantity = Number(orderDrafts[item._id]?.quantity || 0);
                return quantity > 0 ? {
                    inventoryItemId: item._id,
                    quantity,
                } : null;
            })
            .filter(Boolean);

        if (items.length === 0) {
            toast.error('At least one low-stock item must be included');
            return;
        }

        setCreatingOrder(true);
        try {
            await api.post('/manager/supplier-orders/create-from-low-stock', {
                supplierId: orderDraftSupplierId,
                items,
                deliveryAddress: DELIVERY_ADDRESS,
                notes: 'Urgent low-stock purchase order created from Supplier Management',
                paymentMethod: orderDraftPaymentMethod,
            });
            toast.success('Purchase order created and email sent to supplier');
            setOrderDraftSupplierId('');
            setOrderDraftPaymentMethod('cod');
            
            const resetDrafts = {};
            lowStockItems.forEach((item) => {
                const suggestedQty = Math.max(1, Math.ceil((Number(item.reorderLevel || 0) * 2) - Number(item.currentStock || 0)));
                resetDrafts[item._id] = { quantity: String(suggestedQty) };
            });
            setOrderDrafts(resetDrafts);
            
            await refreshData(false);
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed to create purchase order');
        } finally {
            setCreatingOrder(false);
        }
    };

    const confirmDelivery = async (orderId) => {
        setDeliveringOrderId(orderId);
        try {
            const response = await api.patch(`/manager/supplier-orders/${orderId}/deliver`);
            toast.success('Delivery confirmed and inventory stock updated');
            
            const order = orders.find(o => o._id === orderId);
            if (order && response.data?.qrCode) {
                setQrOrder({ ...order, qrCode: response.data.qrCode });
                setShowQrModal(true);
            }
            
            await refreshData(false);
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed to confirm delivery');
        } finally {
            setDeliveringOrderId('');
        }
    };

    const savePaymentDetails = async (orderId) => {
        const paymentDraft = paymentDrafts[orderId];
        if (!paymentDraft) return;

        setSavingPaymentId(orderId);
        try {
            await api.patch(`/manager/supplier-orders/${orderId}/payment`, paymentDraft);
            toast.success('Payment details updated successfully');
            await refreshData(false);
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed to update payment details');
        } finally {
            setSavingPaymentId('');
        }
    };

    const openPriceEditor = (order) => {
        const initialPrices = {};
        order.items.forEach(item => {
            initialPrices[item.inventoryItemId || item.itemName] = item.supplierPrice || '';
        });
        setPriceEdits(initialPrices);
        setEditingPricesForOrder(order);
    };

    const savePriceEdits = async () => {
        if (!editingPricesForOrder) return;
        
        setSavingPrices(true);
        try {
            await api.patch(`/manager/supplier-orders/${editingPricesForOrder._id}/update-prices`, {
                itemPrices: priceEdits
            });
            toast.success('Prices updated successfully');
            setEditingPricesForOrder(null);
            setPriceEdits({});
            await refreshData(false);
        } catch (err) {
            toast.error(err.response?.data?.message || 'Failed to update prices');
        } finally {
            setSavingPrices(false);
        }
    };

    const calculateOrderTotal = (order) => {
        if (!order.items) return 0;
        return order.items.reduce((total, item) => {
            const price = item.supplierPrice || 0;
            return total + (price * item.quantity);
        }, 0);
    };

    const selectedSupplierOrders = selectedOrderSupplier
        ? (supplierOrderMap.get(selectedOrderSupplier._id) || [])
        : [];
    const selectedDraftSupplier = suppliers.find((supplier) => supplier._id === orderDraftSupplierId) || null;

    const pendingCount = orders.filter((order) => order.status === 'pending').length;
    const acceptedCount = orders.filter((order) => order.status === 'accepted').length;
    const deliveredCount = orders.filter((order) => order.status === 'delivered').length;

    if (loading) {
        return <LoadingSpinner />;
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Supplier Management</h1>
                    <p className="mt-1 text-sm text-gray-500">Create purchase orders, track supplier responses, and confirm delivery.</p>
                </div>
                <div className="flex gap-2">
                    <button
                        onClick={() => refreshData(false)}
                        disabled={refreshing}
                        className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 disabled:opacity-60"
                    >
                        <RefreshCw size={15} className={refreshing ? 'animate-spin' : ''} />
                        Refresh
                    </button>
                    <button
                        onClick={openCreateSupplier}
                        className="inline-flex items-center gap-2 rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-white hover:bg-amber-600"
                    >
                        <Plus size={15} />
                        Add Supplier
                    </button>
                </div>
            </div>

            <div className="grid gap-4 md:grid-cols-4">
                <div className="rounded-xl border border-gray-200 bg-white p-4">
                    <p className="text-xs uppercase tracking-wide text-gray-500">Suppliers</p>
                    <p className="mt-2 text-2xl font-bold text-gray-900">{suppliers.length}</p>
                </div>
                <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
                    <p className="text-xs uppercase tracking-wide text-amber-700">Pending Orders</p>
                    <p className="mt-2 text-2xl font-bold text-amber-800">{pendingCount}</p>
                </div>
                <div className="rounded-xl border border-blue-200 bg-blue-50 p-4">
                    <p className="text-xs uppercase tracking-wide text-blue-700">Accepted Orders</p>
                    <p className="mt-2 text-2xl font-bold text-blue-800">{acceptedCount}</p>
                </div>
                <div className="rounded-xl border border-green-200 bg-green-50 p-4">
                    <p className="text-xs uppercase tracking-wide text-green-700">Delivered Orders</p>
                    <p className="mt-2 text-2xl font-bold text-green-800">{deliveredCount}</p>
                </div>
            </div>

            <section className="rounded-2xl border border-gray-200 bg-white">
                <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
                    <div>
                        <h2 className="text-lg font-semibold text-gray-900">Low Stock to Purchase Order</h2>
                        <p className="text-sm text-gray-500">Kitchen low-stock items flow into manager ordering here.</p>
                    </div>
                    <span className="rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-700">
                        {lowStockItems.length} low stock
                    </span>
                </div>

                {lowStockItems.length === 0 ? (
                    <div className="px-5 py-10 text-center">
                        <CheckCircle size={42} className="mx-auto text-green-500" />
                        <p className="mt-3 font-semibold text-gray-900">No low-stock items right now</p>
                        <p className="text-sm text-gray-500">When kitchen inventory drops below reorder level, it will appear here for manager ordering.</p>
                    </div>
                ) : (
                    <div className="space-y-4 p-5">
                        <div className="grid gap-4 lg:grid-cols-[2fr,1fr]">
                            <div className="overflow-x-auto rounded-xl border border-gray-200">
                                <table className="w-full text-sm">
                                    <thead className="bg-gray-50 text-gray-600">
                                        <tr>
                                            <th className="px-4 py-3 text-left">Item</th>
                                            <th className="px-4 py-3 text-left">Current</th>
                                            <th className="px-4 py-3 text-left">Reorder</th>
                                            <th className="px-4 py-3 text-left">Order Qty</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100">
                                        {lowStockItems.map((item) => (
                                            <tr key={item._id}>
                                                <td className="px-4 py-3">
                                                    <div className="font-medium text-gray-900">{item.name}</div>
                                                    <div className="text-xs text-gray-400">{item.unit}</div>
                                                </td>
                                                <td className="px-4 py-3 font-semibold text-red-600">{item.currentStock}</td>
                                                <td className="px-4 py-3 text-gray-600">{item.reorderLevel}</td>
                                                <td className="px-4 py-3">
                                                    <input
                                                        type="number"
                                                        min="1"
                                                        value={orderDrafts[item._id]?.quantity ?? 1}
                                                        onChange={(event) => updateDraft(item._id, 'quantity', event.target.value)}
                                                        className="w-24 rounded-lg border border-gray-200 px-3 py-2 focus:border-amber-400 focus:outline-none"
                                                    />
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            <div className="rounded-xl border border-amber-200 bg-amber-50 p-4">
                                <div className="flex items-start gap-3">
                                    <AlertTriangle size={18} className="mt-0.5 text-amber-600" />
                                    <div>
                                        <p className="font-semibold text-amber-900">Create Manager Purchase Order</p>
                                        <p className="mt-1 text-sm text-amber-800">Choose the supplier who should receive the low-stock delivery request by email.</p>
                                    </div>
                                </div>

                                <div className="mt-4 space-y-3">
                                    <select
                                        value={orderDraftSupplierId}
                                        onChange={(event) => setOrderDraftSupplierId(event.target.value)}
                                        className="w-full rounded-lg border border-amber-200 bg-white px-3 py-2 text-sm focus:border-amber-400 focus:outline-none"
                                    >
                                        <option value="">Select supplier</option>
                                        {suppliers.map((supplier) => (
                                            <option key={supplier._id} value={supplier._id}>
                                                {supplier.name} {supplier.email ? `- ${supplier.email}` : ''}
                                            </option>
                                        ))}
                                    </select>

                                    <div className="rounded-lg border border-amber-200 bg-white p-3">
                                        <p className="text-xs font-semibold uppercase tracking-wide text-amber-700">Payment Option</p>
                                        <div className="mt-3 grid grid-cols-2 gap-2">
                                            <button
                                                type="button"
                                                onClick={() => setOrderDraftPaymentMethod('cod')}
                                                className={`rounded-lg border px-3 py-2 text-sm font-semibold ${orderDraftPaymentMethod === 'cod' ? 'border-amber-500 bg-amber-100 text-amber-900' : 'border-gray-200 text-gray-600'}`}
                                            >
                                                COD
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => setOrderDraftPaymentMethod('online')}
                                                className={`rounded-lg border px-3 py-2 text-sm font-semibold ${orderDraftPaymentMethod === 'online' ? 'border-amber-500 bg-amber-100 text-amber-900' : 'border-gray-200 text-gray-600'}`}
                                            >
                                                Online
                                            </button>
                                        </div>
                                    </div>

                                    {orderDraftPaymentMethod === 'online' && selectedDraftSupplier && selectedDraftSupplier.qrCodeUrl && (
                                        <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-3">
                                            <p className="text-sm font-semibold text-emerald-900">Supplier QR for online payment</p>
                                            <p className="mt-1 text-xs text-emerald-700">{selectedDraftSupplier.accountName || selectedDraftSupplier.name}</p>
                                            <p className="text-xs text-emerald-700">{selectedDraftSupplier.upiId || 'UPI ID not added yet'}</p>
                                            <img
                                                src={selectedDraftSupplier.qrCodeUrl}
                                                alt={`${selectedDraftSupplier.name} QR`}
                                                className="mt-3 h-36 w-36 rounded-xl border border-emerald-200 bg-white object-contain p-2"
                                            />
                                        </div>
                                    )}

                                    <button
                                        onClick={createPurchaseOrder}
                                        disabled={creatingOrder || !orderDraftSupplierId}
                                        className="w-full rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-white hover:bg-amber-600 disabled:opacity-60"
                                    >
                                        {creatingOrder ? 'Sending Order...' : 'Send Purchase Order Email'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </section>

            <section className="space-y-4">
                <div className="flex items-center justify-between">
                    <h2 className="text-lg font-semibold text-gray-900">Suppliers</h2>
                    <p className="text-sm text-gray-500">Manager can open any supplier to check pending, accepted, rejected, and delivered orders.</p>
                </div>

                {suppliers.length === 0 ? (
                    <EmptyState icon="🚚" message="No suppliers added yet." />
                ) : (
                    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                        {suppliers.map((supplier) => {
                            const supplierOrders = supplierOrderMap.get(supplier._id) || [];
                            const supplierPending = supplierOrders.filter((order) => order.status === 'pending').length;
                            const supplierAccepted = supplierOrders.filter((order) => order.status === 'accepted').length;
                            const supplierDelivered = supplierOrders.filter((order) => order.status === 'delivered').length;

                            return (
                                <div key={supplier._id} className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm">
                                    <div className="flex items-start justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="rounded-xl bg-amber-100 p-2 text-amber-700">
                                                <Truck size={18} />
                                            </div>
                                            <div>
                                                <h3 className="font-semibold text-gray-900">{supplier.name}</h3>
                                                <p className="text-xs text-gray-500">{supplier.contactName || 'No contact name'}</p>
                                            </div>
                                        </div>
                                        <div className="flex gap-1">
                                            <button onClick={() => setSelectedOrderSupplier(supplier)} className="rounded-lg p-2 text-green-600 hover:bg-green-50" title="View supplier orders">
                                                <Package size={15} />
                                            </button>
                                            <button onClick={() => openEditSupplier(supplier)} className="rounded-lg p-2 text-blue-600 hover:bg-blue-50" title="Edit supplier">
                                                <Edit2 size={15} />
                                            </button>
                                            <button onClick={() => setDeleteTarget(supplier)} className="rounded-lg p-2 text-red-600 hover:bg-red-50" title="Delete supplier">
                                                <Trash2 size={15} />
                                            </button>
                                        </div>
                                    </div>

                                    <div className="mt-4 space-y-2 text-sm text-gray-600">
                                        <div className="flex items-center gap-2">
                                            <Phone size={14} className="text-gray-400" />
                                            <span>{supplier.phone || 'No phone'}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Mail size={14} className="text-gray-400" />
                                            <span>{supplier.email || 'No email'}</span>
                                        </div>
                                        {supplier.upiId && (
                                            <div className="rounded-lg bg-emerald-50 px-3 py-2 text-xs text-emerald-700">
                                                Payment UPI: {supplier.upiId}
                                            </div>
                                        )}
                                    </div>

                                    <div className="mt-4 grid grid-cols-3 gap-2 text-center text-xs">
                                        <div className="rounded-lg bg-amber-50 px-2 py-3 text-amber-700"><div className="font-bold">{supplierPending}</div><div>Pending</div></div>
                                        <div className="rounded-lg bg-blue-50 px-2 py-3 text-blue-700"><div className="font-bold">{supplierAccepted}</div><div>Accepted</div></div>
                                        <div className="rounded-lg bg-green-50 px-2 py-3 text-green-700"><div className="font-bold">{supplierDelivered}</div><div>Delivered</div></div>
                                    </div>

                                    {supplier.ingredients?.length > 0 && (
                                        <div className="mt-4 flex flex-wrap gap-2">
                                            {supplier.ingredients.map((ingredient) => (
                                                <span key={ingredient} className="rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-600">
                                                    {ingredient}
                                                </span>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            );
                        })}
                    </div>
                )}
            </section>

            {showSupplierModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={() => setShowSupplierModal(false)}>
                    <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl" onClick={(event) => event.stopPropagation()}>
                        <div className="flex items-center justify-between border-b border-gray-100 p-5">
                            <h2 className="text-xl font-bold text-gray-900">{editingSupplier ? 'Edit Supplier' : 'Add Supplier'}</h2>
                            <button onClick={() => setShowSupplierModal(false)} className="rounded-lg p-2 text-gray-500 hover:bg-gray-100">
                                <X size={18} />
                            </button>
                        </div>

                        <form onSubmit={saveSupplier} className="space-y-4 p-5">
                            <input type="text" value={supplierForm.name} onChange={(event) => setSupplierForm((current) => ({ ...current, name: event.target.value }))} placeholder="Supplier name" className="w-full rounded-lg border border-gray-200 px-3 py-2 focus:border-amber-400 focus:outline-none" required />
                            <input type="text" value={supplierForm.contactName} onChange={(event) => setSupplierForm((current) => ({ ...current, contactName: event.target.value }))} placeholder="Contact person" className="w-full rounded-lg border border-gray-200 px-3 py-2 focus:border-amber-400 focus:outline-none" />
                            <div className="grid grid-cols-2 gap-3">
                                <input type="text" value={supplierForm.phone} onChange={(event) => setSupplierForm((current) => ({ ...current, phone: event.target.value }))} placeholder="Phone" className="w-full rounded-lg border border-gray-200 px-3 py-2 focus:border-amber-400 focus:outline-none" />
                                <input type="email" value={supplierForm.email} onChange={(event) => setSupplierForm((current) => ({ ...current, email: event.target.value }))} placeholder="Email" className="w-full rounded-lg border border-gray-200 px-3 py-2 focus:border-amber-400 focus:outline-none" />
                            </div>
                            <input type="text" value={supplierForm.accountName} onChange={(event) => setSupplierForm((current) => ({ ...current, accountName: event.target.value }))} placeholder="Payment account name" className="w-full rounded-lg border border-gray-200 px-3 py-2 focus:border-amber-400 focus:outline-none" />
                            <div className="grid grid-cols-2 gap-3">
                                <input type="text" value={supplierForm.upiId} onChange={(event) => setSupplierForm((current) => ({ ...current, upiId: event.target.value }))} placeholder="UPI ID" className="w-full rounded-lg border border-gray-200 px-3 py-2 focus:border-amber-400 focus:outline-none" />
                                <input type="url" value={supplierForm.qrCodeUrl} onChange={(event) => setSupplierForm((current) => ({ ...current, qrCodeUrl: event.target.value }))} placeholder="QR code image URL" className="w-full rounded-lg border border-gray-200 px-3 py-2 focus:border-amber-400 focus:outline-none" />
                            </div>
                            <input type="text" value={supplierForm.ingredients} onChange={(event) => setSupplierForm((current) => ({ ...current, ingredients: event.target.value }))} placeholder="Ingredients supplied, comma separated" className="w-full rounded-lg border border-gray-200 px-3 py-2 focus:border-amber-400 focus:outline-none" />

                            <div className="flex justify-end gap-3 pt-2">
                                <button type="button" onClick={() => setShowSupplierModal(false)} className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50">Cancel</button>
                                <button type="submit" disabled={savingSupplier} className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-white hover:bg-amber-600 disabled:opacity-60">
                                    {savingSupplier ? 'Saving...' : editingSupplier ? 'Update Supplier' : 'Add Supplier'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {selectedOrderSupplier && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={() => setSelectedOrderSupplier(null)}>
                    <div className="w-full max-w-3xl rounded-2xl bg-white shadow-2xl" onClick={(event) => event.stopPropagation()}>
                        <div className="flex items-center justify-between border-b border-gray-100 p-5">
                            <div>
                                <h2 className="text-xl font-bold text-gray-900">{selectedOrderSupplier.name} Orders</h2>
                                <p className="text-sm text-gray-500">Accepted supplier orders can be confirmed as delivered here.</p>
                            </div>
                            <button onClick={() => setSelectedOrderSupplier(null)} className="rounded-lg p-2 text-gray-500 hover:bg-gray-100">
                                <X size={18} />
                            </button>
                        </div>

                        <div className="max-h-[75vh] space-y-4 overflow-y-auto p-5">
                            {selectedSupplierOrders.length === 0 ? (
                                <EmptyState icon="📦" message="No purchase orders for this supplier yet." />
                            ) : (
                                selectedSupplierOrders.map((order) => {
                                    const currentPaymentMethod = paymentDrafts[order._id]?.paymentMethod || order.paymentMethod || 'cod';
                                    const isOnlinePayment = currentPaymentMethod === 'online';
                                    const hasQrCode = order.supplier?.qrCodeUrl && order.supplier.qrCodeUrl.trim() !== '';
                                    const orderTotal = calculateOrderTotal(order);
                                    const hasPrices = order.items.some(item => item.supplierPrice);
                                    
                                    return (
                                        <div key={order._id} className="rounded-xl border border-gray-200 p-4">
                                            <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                                                <div>
                                                    <div className="flex items-center gap-2 flex-wrap">
                                                        <span className="font-mono font-bold text-amber-600">{order.orderNumber}</span>
                                                        <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${getStatusClasses(order.status)}`}>{order.status}</span>
                                                        {hasPrices && order.status !== 'pending' && (
                                                            <span className="rounded-full bg-green-100 px-2.5 py-1 text-xs font-semibold text-green-700">
                                                                Prices Added
                                                            </span>
                                                        )}
                                                    </div>
                                                    <p className="mt-2 text-sm text-gray-500">Created {new Date(order.createdAt).toLocaleString()}</p>
                                                    {order.acceptedAt && <p className="text-sm text-blue-600">Supplier accepted: {new Date(order.acceptedAt).toLocaleString()}</p>}
                                                    {order.deliveredAt && <p className="text-sm text-green-600">Delivered: {new Date(order.deliveredAt).toLocaleString()}</p>}
                                                    {order.rejectionReason && <p className="text-sm text-red-600">Rejection reason: {order.rejectionReason}</p>}
                                                    <p className="text-sm text-gray-600">
                                                        Payment: <span className="font-semibold uppercase">{currentPaymentMethod}</span>
                                                        {' • '}
                                                        <span className={`font-semibold ${(paymentDrafts[order._id]?.paymentStatus || order.paymentStatus || 'unpaid') === 'paid' ? 'text-green-600' : 'text-amber-600'}`}>
                                                            {paymentDrafts[order._id]?.paymentStatus || order.paymentStatus || 'unpaid'}
                                                        </span>
                                                    </p>
                                                    {order.paidAt && <p className="text-sm text-green-600">Paid: {new Date(order.paidAt).toLocaleString()}</p>}
                                                    {orderTotal > 0 && (
                                                        <p className="text-sm font-semibold text-gray-900 mt-1">
                                                            Order Total: {formatCurrency(orderTotal)}
                                                        </p>
                                                    )}
                                                </div>
                                                <div className="text-right space-y-2">
                                                    {['accepted', 'processing', 'shipped'].includes(order.status) && (
                                                        <button onClick={() => confirmDelivery(order._id)} disabled={deliveringOrderId === order._id} className="w-full rounded-lg bg-green-500 px-4 py-2 text-sm font-semibold text-white hover:bg-green-600 disabled:opacity-60">
                                                            {deliveringOrderId === order._id ? 'Updating...' : 'Confirm Delivery'}
                                                        </button>
                                                    )}
                                                    {order.status !== 'pending' && order.status !== 'delivered' && order.status !== 'rejected' && (
                                                        <button onClick={() => openPriceEditor(order)} className="w-full rounded-lg bg-blue-500 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-600 flex items-center justify-center gap-2">
                                                            <DollarSign size={14} />
                                                            Edit Prices
                                                        </button>
                                                    )}
                                                </div>
                                            </div>

                                            <div className="mt-4">
                                                <p className="text-sm font-semibold text-gray-700 mb-2">Items Ordered:</p>
                                                <div className="grid gap-2 md:grid-cols-2">
                                                    {order.items.map((item) => (
                                                        <div key={`${order._id}-${item.inventoryItem?._id || item.itemName}`} className="rounded-lg bg-gray-50 px-3 py-2 text-sm">
                                                            <div className="font-medium text-gray-900">{item.itemName}</div>
                                                            <div className="text-gray-500">{item.quantity} {item.unit}</div>
                                                            {item.supplierPrice && (
                                                                <div className="text-green-600 text-xs mt-1">
                                                                    @ ₹{item.supplierPrice}/{item.unit} = ₹{(item.supplierPrice * item.quantity).toFixed(2)}
                                                                </div>
                                                            )}
                                                            {!item.supplierPrice && order.status !== 'pending' && (
                                                                <div className="text-amber-600 text-xs mt-1">
                                                                    Price not set by supplier
                                                                </div>
                                                            )}
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>

                                            {order.status !== 'rejected' && (
                                                <div className="mt-4 rounded-xl border border-gray-200 bg-gray-50 p-4">
                                                    <div className="grid gap-3 md:grid-cols-2">
                                                        <div>
                                                            <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-gray-500">Payment Method</label>
                                                            <select
                                                                value={currentPaymentMethod}
                                                                onChange={(event) => updatePaymentDraft(order._id, 'paymentMethod', event.target.value)}
                                                                className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm focus:border-amber-400 focus:outline-none"
                                                            >
                                                                <option value="cod">COD</option>
                                                                <option value="online">Online Payment</option>
                                                            </select>
                                                        </div>
                                                        <div>
                                                            <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-gray-500">Payment Status</label>
                                                            <select
                                                                value={paymentDrafts[order._id]?.paymentStatus || order.paymentStatus || 'unpaid'}
                                                                onChange={(event) => updatePaymentDraft(order._id, 'paymentStatus', event.target.value)}
                                                                className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm focus:border-amber-400 focus:outline-none"
                                                            >
                                                                <option value="unpaid">Unpaid</option>
                                                                <option value="paid">Paid</option>
                                                            </select>
                                                        </div>
                                                    </div>

                                                    {isOnlinePayment && (
                                                        <div className="mt-3">
                                                            <input
                                                                type="text"
                                                                value={paymentDrafts[order._id]?.paymentReference || ''}
                                                                onChange={(event) => updatePaymentDraft(order._id, 'paymentReference', event.target.value)}
                                                                placeholder="Payment reference / transaction ID"
                                                                className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm focus:border-amber-400 focus:outline-none"
                                                            />
                                                        </div>
                                                    )}

                                                    <div className="mt-3">
                                                        <input
                                                            type="text"
                                                            value={paymentDrafts[order._id]?.paymentNotes || ''}
                                                            onChange={(event) => updatePaymentDraft(order._id, 'paymentNotes', event.target.value)}
                                                            placeholder="Payment notes (optional)"
                                                            className="w-full rounded-lg border border-gray-200 bg-white px-3 py-2 text-sm focus:border-amber-400 focus:outline-none"
                                                        />
                                                    </div>

                                                    {isOnlinePayment && order.supplier && hasQrCode && (
                                                        <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
                                                            <p className="text-sm font-semibold text-emerald-900">Supplier online payment</p>
                                                            <p className="mt-1 text-sm text-emerald-800">{order.supplier.accountName || order.supplier.name}</p>
                                                            <p className="text-xs text-emerald-700">{order.supplier.upiId || 'UPI ID not added yet'}</p>
                                                            <div className="mt-3">
                                                                <img
                                                                    src={order.supplier.qrCodeUrl}
                                                                    alt={`${order.supplier.name} QR`}
                                                                    className="h-44 w-44 rounded-xl border border-emerald-200 bg-white object-contain p-2"
                                                                />
                                                                <p className="mt-2 text-xs text-emerald-700">Scan this QR code to make payment, then mark as paid.</p>
                                                            </div>
                                                        </div>
                                                    )}

                                                    {isOnlinePayment && order.supplier && !hasQrCode && (
                                                        <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4">
                                                            <p className="text-sm font-semibold text-amber-900">QR Code Not Available</p>
                                                            <p className="mt-1 text-sm text-amber-800">This supplier does not have a QR code configured.</p>
                                                            <p className="mt-2 text-xs text-amber-700">Please add a QR code URL in the supplier details to enable online payments.</p>
                                                        </div>
                                                    )}

                                                    <div className="mt-4 flex justify-end">
                                                        <button
                                                            onClick={() => savePaymentDetails(order._id)}
                                                            disabled={savingPaymentId === order._id}
                                                            className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-white hover:bg-amber-600 disabled:opacity-60"
                                                        >
                                                            {savingPaymentId === order._id ? 'Saving...' : 'Save Payment'}
                                                        </button>
                                                    </div>
                                                </div>
                                            )}
                                        </div>
                                    );
                                })
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Price Editor Modal */}
            {editingPricesForOrder && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={() => setEditingPricesForOrder(null)}>
                    <div className="w-full max-w-2xl rounded-2xl bg-white shadow-2xl" onClick={(event) => event.stopPropagation()}>
                        <div className="flex items-center justify-between border-b border-gray-100 p-5">
                            <div>
                                <h2 className="text-xl font-bold text-gray-900">Edit Item Prices</h2>
                                <p className="text-sm text-gray-500">Order: {editingPricesForOrder.orderNumber}</p>
                            </div>
                            <button onClick={() => setEditingPricesForOrder(null)} className="rounded-lg p-2 text-gray-500 hover:bg-gray-100">
                                <X size={18} />
                            </button>
                        </div>

                        <div className="p-5 space-y-4">
                            {editingPricesForOrder.items.map((item, idx) => (
                                <div key={idx} className="rounded-xl border border-gray-200 p-4">
                                    <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                                        <div className="flex-1">
                                            <p className="font-semibold text-gray-900">{item.itemName}</p>
                                            <p className="text-sm text-gray-500">Quantity: {item.quantity} {item.unit || 'units'}</p>
                                        </div>
                                        <div className="flex-1">
                                            <label className="block text-xs font-semibold text-gray-500 mb-1">
                                                Price per {item.unit || 'unit'} (₹)
                                            </label>
                                            <input
                                                type="number"
                                                min="0"
                                                step="0.01"
                                                value={priceEdits[item.inventoryItemId || item.itemName] || ''}
                                                onChange={(e) => setPriceEdits(prev => ({
                                                    ...prev,
                                                    [item.inventoryItemId || item.itemName]: e.target.value
                                                }))}
                                                placeholder="Enter price"
                                                className="w-full rounded-lg border border-gray-200 px-3 py-2 focus:border-amber-400 focus:outline-none"
                                            />
                                            {priceEdits[item.inventoryItemId || item.itemName] && (
                                                <p className="text-xs text-green-600 mt-1">
                                                    Total: ₹{(parseFloat(priceEdits[item.inventoryItemId || item.itemName]) * item.quantity).toFixed(2)}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}

                            <div className="flex justify-end gap-3 pt-4 border-t border-gray-100">
                                <button
                                    onClick={() => setEditingPricesForOrder(null)}
                                    className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={savePriceEdits}
                                    disabled={savingPrices}
                                    className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-white hover:bg-amber-600 disabled:opacity-60"
                                >
                                    {savingPrices ? 'Saving...' : 'Save Prices'}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* QR Code Modal for Delivered Orders */}
            {showQrModal && qrOrder && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={() => setShowQrModal(false)}>
                    <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl text-center" onClick={(event) => event.stopPropagation()}>
                        <div className="border-b border-gray-100 p-5">
                            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
                                <QrCode size={30} className="text-green-600" />
                            </div>
                            <h2 className="mt-4 text-xl font-bold text-gray-900">Order Delivered!</h2>
                            <p className="mt-2 text-sm text-gray-500">QR Code generated for this delivery</p>
                        </div>
                        
                        <div className="p-6">
                            <div className="rounded-xl bg-gray-50 p-4">
                                <p className="text-xs uppercase tracking-wide text-gray-500">Order Number</p>
                                <p className="font-mono text-lg font-bold text-amber-600">{qrOrder.orderNumber}</p>
                            </div>
                            
                            {qrOrder.qrCode && (
                                <div className="mt-4 flex justify-center">
                                    <img 
                                        src={qrOrder.qrCode} 
                                        alt="Delivery QR Code" 
                                        className="h-48 w-48 rounded-xl border-2 border-amber-200 object-contain p-2"
                                    />
                                </div>
                            )}
                            
                            <p className="mt-4 text-xs text-gray-400">
                                This QR code confirms the delivery. The manager panel will automatically reflect the updated stock status.
                            </p>
                        </div>
                        
                        <div className="border-t border-gray-100 p-5">
                            <button
                                onClick={() => setShowQrModal(false)}
                                className="rounded-lg bg-amber-500 px-6 py-2 text-sm font-semibold text-white hover:bg-amber-600"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {deleteTarget && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" onClick={() => setDeleteTarget(null)}>
                    <div className="w-full max-w-md rounded-2xl bg-white shadow-2xl" onClick={(event) => event.stopPropagation()}>
                        <div className="border-b border-gray-100 p-5">
                            <h2 className="text-xl font-bold text-gray-900">Delete Supplier</h2>
                        </div>
                        <div className="space-y-3 p-5">
                            <p className="text-gray-700">Delete <span className="font-semibold">{deleteTarget.name}</span>?</p>
                            <p className="text-sm text-gray-500">This removes the supplier record. Existing purchase orders will remain in history.</p>
                        </div>
                        <div className="flex justify-end gap-3 border-t border-gray-100 p-5">
                            <button onClick={() => setDeleteTarget(null)} className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50">Cancel</button>
                            <button onClick={deleteSupplier} disabled={deleting} className="rounded-lg bg-red-500 px-4 py-2 text-sm font-semibold text-white hover:bg-red-600 disabled:opacity-60">
                                {deleting ? 'Deleting...' : 'Delete Supplier'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}