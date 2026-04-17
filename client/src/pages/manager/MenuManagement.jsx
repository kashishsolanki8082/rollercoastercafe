import React, { useEffect, useState, useMemo } from 'react';
import api from '../../services/api';
import { LoadingSpinner, EmptyState } from '../../components/shared/StatusBadge';
import { Search, Plus, Edit2, Eye, ChevronLeft, ChevronRight, X, Trash2, Power, PowerOff } from 'lucide-react';
import toast from 'react-hot-toast';

const CATEGORY_MAP = {
    'Hot Beverages': ['Coffee', 'Tea', 'Other Hot Drinks'],
    'Cold Beverages': ['Cold Coffee', 'Milkshakes', 'Smoothies', 'Fresh Juices', 'Mocktails'],
    'Starters / Snacks': ['Veg Starters', 'Non-Veg Starters'],
    'Pizza': ['Veg Pizza', 'Non-Veg Pizza'],
    'Burgers': ['Veg Burgers', 'Non-Veg Burgers'],
    'Sandwiches & Wraps': [],
    'Pasta & Noodles': [],
    'Main Course': ['Veg', 'Non-Veg'],
    'Chinese': [],
    'Desserts': ['Ice Cream', 'Waffles & Pancakes', 'Other Desserts'],
    'Combo Meals': [],
};

const CATEGORIES = Object.keys(CATEGORY_MAP);
const EMPTY_FORM = { name: '', description: '', price: '', category: '', subcategory: '', image: '', isAvailable: true };

const inputStyle = { border: '1px solid #e5e7eb', borderRadius: '8px', padding: '8px 12px', fontSize: '13px', background: '#fff', outline: 'none', width: '100%', boxSizing: 'border-box' };
const labelStyle = { fontSize: '11px', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', color: '#6b7280', display: 'block', marginBottom: '5px' };
const btnPrimary = { background: '#f59e0b', color: '#fff', border: 'none', borderRadius: '8px', padding: '9px 18px', fontSize: '13px', fontWeight: 600, cursor: 'pointer' };
const btnSecondary = { background: '#f5f5f5', color: '#444', border: '1px solid #e0e0e0', borderRadius: '8px', padding: '9px 18px', fontSize: '13px', fontWeight: 600, cursor: 'pointer' };

export default function MenuManagement() {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editing, setEditing] = useState(null);
    const [form, setForm] = useState(EMPTY_FORM);
    const [filterCat, setFilterCat] = useState('');
    const [filterSub, setFilterSub] = useState('');
    const [filterActive, setFilterActive] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [deleteConfirm, setDeleteConfirm] = useState(null);
    const [deleting, setDeleting] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(12);

    const filterSubcategories = filterCat ? (CATEGORY_MAP[filterCat] || []) : [];
    const formSubcategories = form.category ? (CATEGORY_MAP[form.category] || []) : [];

    const fetchItems = async () => {
        setLoading(true);
        try {
            const params = new URLSearchParams();
            if (filterCat) params.append('category', filterCat);
            if (filterSub) params.append('subcategory', filterSub);
            if (filterActive) params.append('active', filterActive);
            const res = await api.get(`/manager/menu?${params}`);
            setItems(Array.isArray(res.data) ? res.data : []);
            setError('');
            setCurrentPage(1);
        } catch (err) {
            setError('Failed to load menu.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchItems();
    }, [filterCat, filterSub, filterActive]);

    const filteredItems = useMemo(() => {
        let result = [...items];
        if (searchTerm.trim()) {
            const term = searchTerm.toLowerCase().trim();
            result = result.filter(item =>
                item.name?.toLowerCase().includes(term) ||
                item.description?.toLowerCase().includes(term) ||
                item.category?.toLowerCase().includes(term) ||
                item.subcategory?.toLowerCase().includes(term)
            );
        }
        return result;
    }, [items, searchTerm]);

    const handleFilterCatChange = (e) => {
        setFilterCat(e.target.value);
        setFilterSub('');
    };

    const openCreate = () => {
        setEditing(null);
        setForm(EMPTY_FORM);
        setShowModal(true);
    };

    const openEdit = (item) => {
        setEditing(item);
        setForm({
            name: item.name || '',
            description: item.description || '',
            price: (item.basePrice ?? '').toString(),
            category: item.category || '',
            subcategory: item.subcategory || '',
            image: item.image || '',
            isAvailable: item.isAvailable ?? true,
        });
        setShowModal(true);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            const payload = {
                name: form.name?.trim(),
                description: form.description?.trim(),
                category: form.category,
                subcategory: form.subcategory || '',
                image: form.image?.trim(),
                isAvailable: form.isAvailable,
                basePrice: Number(form.price),
            };
            if (editing) {
                await api.put(`/manager/menu/${editing._id}`, payload);
                toast.success('Item updated successfully');
            } else {
                await api.post('/manager/menu', payload);
                toast.success('Item added successfully');
            }
            setShowModal(false);
            setForm(EMPTY_FORM);
            fetchItems();
        } catch (err) {
            setError(err.response?.data?.message || err.message || 'Failed to save item.');
            toast.error('Failed to save item');
        } finally {
            setSaving(false);
        }
    };

    const handleToggle = async (item) => {
        try {
            const newStatus = !item.isAvailable;
            await api.patch(`/manager/menu/${item._id}/toggle`, { isAvailable: newStatus });
            toast.success(`Item ${newStatus ? 'activated' : 'deactivated'} successfully`);
            fetchItems();
        } catch (err) {
            toast.error('Failed to toggle item status');
            console.error(err);
        }
    };

    const handleDelete = async () => {
        if (!deleteConfirm) return;
        setDeleting(true);
        try {
            await api.delete(`/manager/menu/${deleteConfirm._id}`);
            toast.success('Item deleted successfully');
            setDeleteConfirm(null);
            fetchItems();
        } catch (err) {
            toast.error('Failed to delete item');
            console.error(err);
        } finally {
            setDeleting(false);
        }
    };

    const f = (key) => (e) => setForm(prev => ({ ...prev, [key]: e.target.value }));

    const handleFormCategoryChange = (e) => {
        setForm(prev => ({ ...prev, category: e.target.value, subcategory: '' }));
    };

    const clearFilters = () => {
        setFilterCat('');
        setFilterSub('');
        setFilterActive('');
        setSearchTerm('');
    };

    const totalItems = filteredItems.length;
    const totalPages = Math.ceil(totalItems / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const paginatedItems = filteredItems.slice(startIndex, startIndex + itemsPerPage);

    const handlePageChange = (page) => {
        setCurrentPage(page);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleItemsPerPageChange = (e) => {
        setItemsPerPage(Number(e.target.value));
        setCurrentPage(1);
    };

    const getPageNumbers = () => {
        const pages = [];
        const maxVisible = 5;
        if (totalPages <= maxVisible) {
            for (let i = 1; i <= totalPages; i++) pages.push(i);
        } else if (currentPage <= 3) {
            for (let i = 1; i <= 4; i++) pages.push(i);
            pages.push('...');
            pages.push(totalPages);
        } else if (currentPage >= totalPages - 2) {
            pages.push(1);
            pages.push('...');
            for (let i = totalPages - 3; i <= totalPages; i++) pages.push(i);
        } else {
            pages.push(1);
            pages.push('...');
            for (let i = currentPage - 1; i <= currentPage + 1; i++) pages.push(i);
            pages.push('...');
            pages.push(totalPages);
        }
        return pages;
    };

    const clearSearch = () => {
        setSearchTerm('');
        setCurrentPage(1);
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Menu Management</h1>
                    <p className="text-sm text-gray-500 mt-1">{totalItems} items</p>
                </div>
                <button onClick={openCreate} className="flex items-center gap-2 px-4 py-2 bg-amber-500 text-white rounded-lg text-sm font-semibold hover:bg-amber-600 transition">
                    <Plus size={16} /> Add Item
                </button>
            </div>

            {/* Error */}
            {error && (
                <div className="bg-red-50 border border-red-200 rounded-lg p-3 flex justify-between items-center">
                    <span className="text-sm text-red-600">{error}</span>
                    <button onClick={() => setError('')} className="text-red-500">×</button>
                </div>
            )}

            {/* Search Bar */}
            <div className="relative max-w-md">
                <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                    type="text"
                    placeholder="Search food items by name, description, or category..."
                    value={searchTerm}
                    onChange={(e) => { setSearchTerm(e.target.value); setCurrentPage(1); }}
                    className="w-full pl-10 pr-10 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-amber-400"
                />
                {searchTerm && (
                    <button onClick={clearSearch} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                        <X size={14} />
                    </button>
                )}
            </div>
            {searchTerm && (
                <p className="text-sm text-gray-500 -mt-4">Found {totalItems} result(s) for "{searchTerm}"</p>
            )}

            {/* Filters */}
            <div className="flex flex-wrap gap-3 items-center">
                <select className="px-3 py-2 border border-gray-200 rounded-lg text-sm bg-white focus:outline-none focus:border-amber-400" value={filterCat} onChange={handleFilterCatChange}>
                    <option value="">All Categories</option>
                    {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                </select>

                {filterSubcategories.length > 0 && (
                    <select className="px-3 py-2 border border-gray-200 rounded-lg text-sm bg-white focus:outline-none focus:border-amber-400" value={filterSub} onChange={e => setFilterSub(e.target.value)}>
                        <option value="">All Subcategories</option>
                        {filterSubcategories.map(s => <option key={s}>{s}</option>)}
                    </select>
                )}

                <select className="px-3 py-2 border border-gray-200 rounded-lg text-sm bg-white focus:outline-none focus:border-amber-400" value={filterActive} onChange={e => setFilterActive(e.target.value)}>
                    <option value="">All Status</option>
                    <option value="true">Available</option>
                    <option value="false">Unavailable</option>
                </select>

                <button onClick={clearFilters} className="px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50 transition">
                    Clear Filters
                </button>
            </div>

            {/* Items Grid */}
            {loading ? <LoadingSpinner /> : paginatedItems.length === 0 ? (
                <div className="text-center py-12">
                    <div className="text-5xl mb-3">🍽️</div>
                    <p className="text-gray-500">No menu items found</p>
                    {(searchTerm || filterCat || filterSub || filterActive) && (
                        <button onClick={clearFilters} className="mt-3 px-4 py-2 border border-gray-200 rounded-lg text-sm hover:bg-gray-50">
                            Clear all filters
                        </button>
                    )}
                </div>
            ) : (
                <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
                        {paginatedItems.map(item => {
                            const isAvailable = item.isAvailable ?? true;
                            return (
                                <div key={item._id} className={`bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-md transition ${!isAvailable ? 'opacity-60' : ''}`}>
                                    {item.image ? (
                                        <img src={item.image} alt={item.name} className="w-full h-36 object-cover" onError={e => e.target.style.display = 'none'} />
                                    ) : (
                                        <div className="w-full h-36 bg-amber-50 flex items-center justify-center text-4xl">🍴</div>
                                    )}
                                    <div className="p-4">
                                        <div className="flex justify-between items-start">
                                            <h3 className="font-semibold text-gray-900">{item.name}</h3>
                                            <span className="font-bold text-amber-600">₹{item.basePrice}</span>
                                        </div>
                                        <div className="flex flex-wrap gap-1 mt-2">
                                            <span className="px-2 py-0.5 bg-gray-100 rounded-full text-xs">{item.category}</span>
                                            {item.subcategory && <span className="px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full text-xs">{item.subcategory}</span>}
                                            <span className={`px-2 py-0.5 rounded-full text-xs ${isAvailable ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                                {isAvailable ? 'Available' : 'Unavailable'}
                                            </span>
                                        </div>
                                        <p className="text-xs text-gray-400 mt-2 line-clamp-2">{item.description || 'No description'}</p>
                                        <div className="flex gap-2 mt-4">
                                            <button onClick={() => openEdit(item)} className="flex-1 px-2 py-1.5 border border-blue-300 text-blue-600 rounded-lg text-xs font-medium hover:bg-blue-50 transition">
                                                Edit
                                            </button>
                                            <button onClick={() => handleToggle(item)} className={`flex-1 px-2 py-1.5 border rounded-lg text-xs font-medium transition ${isAvailable ? 'border-red-300 text-red-600 hover:bg-red-50' : 'border-green-300 text-green-600 hover:bg-green-50'}`}>
                                                {isAvailable ? 'Deactivate' : 'Activate'}
                                            </button>
                                            <button onClick={() => setDeleteConfirm(item)} className="px-2 py-1.5 border border-red-300 text-red-600 rounded-lg text-xs font-medium hover:bg-red-50 transition">
                                                <Trash2 size={14} />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Pagination Controls */}
                    {totalItems > itemsPerPage && (
                        <div className="flex justify-between items-center pt-4">
                            <div className="flex items-center gap-4">
                                <span className="text-sm text-gray-500">Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, totalItems)} of {totalItems} items</span>
                                <select value={itemsPerPage} onChange={handleItemsPerPageChange} className="px-2 py-1 border border-gray-200 rounded-lg text-sm">
                                    <option value={12}>12 per page</option>
                                    <option value={24}>24 per page</option>
                                    <option value={36}>36 per page</option>
                                    <option value={48}>48 per page</option>
                                </select>
                            </div>
                            <div className="flex gap-2">
                                <button disabled={currentPage === 1} onClick={() => handlePageChange(currentPage - 1)} className="px-3 py-1 border border-gray-200 rounded-lg text-sm disabled:opacity-50 hover:bg-gray-50 transition">
                                    <ChevronLeft size={14} /> Prev
                                </button>
                                <div className="flex gap-1">
                                    {getPageNumbers().map((page, idx) => (
                                        <button key={idx} onClick={() => typeof page === 'number' && handlePageChange(page)} disabled={page === '...'} className={`px-3 py-1 rounded-lg text-sm transition ${currentPage === page ? 'bg-amber-500 text-white' : 'border border-gray-200 hover:bg-gray-50'}`}>
                                            {page}
                                        </button>
                                    ))}
                                </div>
                                <button disabled={currentPage === totalPages} onClick={() => handlePageChange(currentPage + 1)} className="px-3 py-1 border border-gray-200 rounded-lg text-sm disabled:opacity-50 hover:bg-gray-50 transition">
                                    Next <ChevronRight size={14} />
                                </button>
                            </div>
                        </div>
                    )}
                </>
            )}

            {/* Add/Edit Modal */}
            {showModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={() => setShowModal(false)}>
                    <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
                        <div className="flex justify-between items-center p-5 border-b border-gray-200">
                            <h2 className="text-xl font-bold text-gray-900">{editing ? `Edit: ${editing.name}` : 'Add Menu Item'}</h2>
                            <button onClick={() => setShowModal(false)} className="p-1 hover:bg-gray-100 rounded-lg">×</button>
                        </div>
                        <form onSubmit={handleSubmit}>
                            <div className="p-5 space-y-4">
                                <div className="grid grid-cols-2 gap-3">
                                    <div>
                                        <label style={labelStyle}>Item Name <span className="text-red-500">*</span></label>
                                        <input style={inputStyle} value={form.name} onChange={f('name')} required placeholder="e.g. Cappuccino" />
                                    </div>
                                    <div>
                                        <label style={labelStyle}>Price (₹) <span className="text-red-500">*</span></label>
                                        <input type="number" min="0" step="0.01" style={inputStyle} value={form.price} onChange={f('price')} required placeholder="0.00" />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-3">
                                    <div>
                                        <label style={labelStyle}>Category <span className="text-red-500">*</span></label>
                                        <select style={{ ...inputStyle, cursor: 'pointer' }} value={form.category} onChange={handleFormCategoryChange} required>
                                            <option value="">Select category...</option>
                                            {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                                        </select>
                                    </div>
                                    {formSubcategories.length > 0 && (
                                        <div>
                                            <label style={labelStyle}>Subcategory</label>
                                            <select style={{ ...inputStyle, cursor: 'pointer' }} value={form.subcategory} onChange={f('subcategory')}>
                                                <option value="">Select subcategory...</option>
                                                {formSubcategories.map(s => <option key={s}>{s}</option>)}
                                            </select>
                                        </div>
                                    )}
                                </div>

                                <div>
                                    <label style={labelStyle}>Description</label>
                                    <textarea rows={3} style={{ ...inputStyle, resize: 'vertical' }} value={form.description} onChange={f('description')} placeholder="Brief description..." />
                                </div>

                                <div>
                                    <label style={labelStyle}>Image URL</label>
                                    <input style={inputStyle} value={form.image} onChange={f('image')} placeholder="https://..." />
                                    {form.image && (
                                        <img src={form.image} alt="preview" className="mt-2 w-full h-32 object-cover rounded-lg" onError={e => e.target.style.display = 'none'} />
                                    )}
                                </div>

                                <label className="flex items-center gap-2 cursor-pointer">
                                    <input type="checkbox" checked={form.isAvailable} onChange={e => setForm(p => ({ ...p, isAvailable: e.target.checked }))} />
                                    <span className="text-sm text-gray-700">Available (visible to customers)</span>
                                </label>
                            </div>
                            <div className="flex justify-end gap-3 p-5 border-t border-gray-200">
                                <button type="button" style={btnSecondary} onClick={() => setShowModal(false)}>Cancel</button>
                                <button type="submit" style={{ ...btnPrimary, opacity: saving ? 0.7 : 1 }} disabled={saving}>
                                    {saving ? 'Saving...' : editing ? 'Update Item' : 'Add Item'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Delete Confirmation Modal */}
            {deleteConfirm && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={() => setDeleteConfirm(null)}>
                    <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full" onClick={e => e.stopPropagation()}>
                        <div className="p-5 border-b border-gray-200">
                            <h2 className="text-xl font-bold text-gray-900">Delete Item</h2>
                        </div>
                        <div className="p-5">
                            <p className="text-gray-700">Are you sure you want to delete <span className="font-semibold">{deleteConfirm.name}</span>?</p>
                            <p className="text-sm text-gray-500 mt-2">This action cannot be undone.</p>
                        </div>
                        <div className="flex justify-end gap-3 p-5 border-t border-gray-200">
                            <button className="px-4 py-2 border border-gray-200 rounded-lg text-gray-700 hover:bg-gray-50" onClick={() => setDeleteConfirm(null)}>Cancel</button>
                            <button className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 disabled:opacity-50" onClick={handleDelete} disabled={deleting}>
                                {deleting ? 'Deleting...' : 'Yes, Delete'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}