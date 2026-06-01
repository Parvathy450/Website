import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Plus, Trash2, Edit2, Check, X, Lock } from 'lucide-react';

const AdminPanel = () => {
    const { products, categories, settings, addProduct, updateProduct, deleteProduct, setSettings, setCategories } = useStore();
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [password, setPassword] = useState('');
    const [editingId, setEditingId] = useState(null);
    const [editForm, setEditForm] = useState(null);
    const [newProduct, setNewProduct] = useState({ name: '', price: '', category: 'Gowns', image: '', description: '' });
    const [newCategory, setNewCategory] = useState('');

    const handleLogin = (e) => {
        e.preventDefault();
        if (password === settings.adminPassword) {
            setIsAuthenticated(true);
        } else {
            alert('Incorrect password');
        }
    };

    const startEdit = (product) => {
        setEditingId(product.id);
        setEditForm({ ...product });
    };

    const saveEdit = () => {
        updateProduct(editForm);
        setEditingId(null);
    };

    const handleAddProduct = (e) => {
        e.preventDefault();
        addProduct({ ...newProduct, price: parseFloat(newProduct.price) });
        setNewProduct({ name: '', price: '', category: 'Gowns', image: '', description: '' });
    };

    const handleAddCategory = () => {
        if (newCategory && !categories.includes(newCategory)) {
            setCategories([...categories, newCategory]);
            setNewCategory('');
        }
    };

    const handleDeleteCategory = (cat) => {
        if (cat === 'All') return;
        setCategories(categories.filter(c => c !== cat));
    };

    if (!isAuthenticated) {
        return (
            <div className="min-h-[60vh] flex items-center justify-center bg-cream/50">
                <form onSubmit={handleLogin} className="bg-white p-8 shadow-2xl border border-rose-gold/20 max-w-sm w-full text-center">
                    <Lock className="mx-auto mb-4 text-rose-gold" size={48} />
                    <h2 className="text-2xl font-playfair mb-6">Admin Access</h2>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter Password"
                        className="w-full px-4 py-3 border border-gray-200 focus:border-rose-gold outline-none mb-4 font-lato"
                    />
                    <button type="submit" className="w-full bg-rose-gold text-white py-3 uppercase tracking-widest text-sm hover:bg-rose-gold/90 transition-all">
                        Login
                    </button>
                </form>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8 bg-white min-h-screen">
            <div className="flex justify-between items-center mb-12 border-b border-rose-gold/20 pb-6">
                <h2 className="text-4xl font-playfair text-gray-900">Store Management</h2>
                <button onClick={() => setIsAuthenticated(false)} className="text-gray-500 hover:text-rose-gold text-sm uppercase tracking-widest">Logout</button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Settings & Categories */}
                <div className="space-y-12">
                    <section className="bg-cream/30 p-6 border border-rose-gold/10">
                        <h3 className="text-xl font-playfair mb-6 border-b border-rose-gold/10 pb-2 uppercase tracking-wider text-sm">Store Settings</h3>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-[10px] uppercase tracking-widest text-gray-500 mb-1">WhatsApp Number</label>
                                <input
                                    type="text"
                                    value={settings.whatsapp}
                                    onChange={(e) => setSettings({ ...settings, whatsapp: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-100 outline-none focus:border-rose-gold text-sm"
                                />
                            </div>
                            <div>
                                <label className="block text-[10px] uppercase tracking-widest text-gray-500 mb-1">Instagram Handle</label>
                                <input
                                    type="text"
                                    value={settings.instagram}
                                    onChange={(e) => setSettings({ ...settings, instagram: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-100 outline-none focus:border-rose-gold text-sm"
                                />
                            </div>
                            <div>
                                <label className="block text-[10px] uppercase tracking-widest text-gray-500 mb-1">Location</label>
                                <input
                                    type="text"
                                    value={settings.location}
                                    onChange={(e) => setSettings({ ...settings, location: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-100 outline-none focus:border-rose-gold text-sm"
                                />
                            </div>
                        </div>
                    </section>

                    <section className="bg-cream/30 p-6 border border-rose-gold/10">
                        <h3 className="text-xl font-playfair mb-6 border-b border-rose-gold/10 pb-2 uppercase tracking-wider text-sm">Categories</h3>
                        <div className="flex flex-wrap gap-2 mb-4">
                            {categories.map(cat => (
                                <span key={cat} className="flex items-center bg-white px-3 py-1 text-xs border border-rose-gold/20 text-gray-700">
                                    {cat}
                                    {cat !== 'All' && (
                                        <button onClick={() => handleDeleteCategory(cat)} className="ml-2 text-gray-400 hover:text-red-500">
                                            <X size={12} />
                                        </button>
                                    )}
                                </span>
                            ))}
                        </div>
                        <div className="flex gap-2">
                            <input
                                type="text"
                                value={newCategory}
                                onChange={(e) => setNewCategory(e.target.value)}
                                placeholder="New category..."
                                className="flex-grow px-3 py-2 border border-gray-100 outline-none focus:border-rose-gold text-sm"
                            />
                            <button
                                onClick={handleAddCategory}
                                className="bg-rose-gold text-white p-2 hover:bg-rose-gold/90"
                            >
                                <Plus size={20} />
                            </button>
                        </div>
                    </section>
                </div>

                {/* Inventory */}
                <div className="lg:col-span-2">
                    <section className="bg-white">
                        <h3 className="text-xl font-playfair mb-6 border-b border-rose-gold/10 pb-2 uppercase tracking-wider text-sm">Product Inventory</h3>

                        {/* Add New Product Form */}
                        <form onSubmit={handleAddProduct} className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12 p-6 border border-rose-gold/10 bg-cream/10">
                            <input
                                placeholder="Name" required
                                value={newProduct.name} onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })}
                                className="col-span-2 lg:col-span-2 px-3 py-2 border text-sm"
                            />
                            <input
                                type="number" placeholder="Price" required
                                value={newProduct.price} onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })}
                                className="px-3 py-2 border text-sm"
                            />
                            <select
                                value={newProduct.category} onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })}
                                className="px-3 py-2 border text-sm"
                            >
                                {categories.filter(c => c !== 'All').map(c => <option key={c} value={c}>{c}</option>)}
                            </select>
                            <input
                                placeholder="Image URL" required
                                value={newProduct.image} onChange={(e) => setNewProduct({ ...newProduct, image: e.target.value })}
                                className="col-span-2 lg:col-span-3 px-3 py-2 border text-sm"
                            />
                            <button className="bg-rose-gold text-white py-2 uppercase tracking-widest text-[10px] hover:bg-rose-gold/90 transition-all font-bold">Add Product</button>
                            <textarea
                                placeholder="Description" required
                                value={newProduct.description} onChange={(e) => setNewProduct({ ...newProduct, description: e.target.value })}
                                className="col-span-2 lg:col-span-4 px-3 py-2 border text-sm h-20"
                            ></textarea>
                        </form>

                        {/* List Products */}
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-cream/30 text-[10px] uppercase tracking-[0.2em] text-gray-500">
                                    <tr>
                                        <th className="px-4 py-3">Image</th>
                                        <th className="px-4 py-3">Product</th>
                                        <th className="px-4 py-3">Category</th>
                                        <th className="px-4 py-3">Price</th>
                                        <th className="px-4 py-3">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-rose-gold/10">
                                    {products.map(product => (
                                        <tr key={product.id} className="hover:bg-cream/5 transition-colors">
                                            <td className="px-4 py-4 w-16">
                                                <img src={product.image} className="w-12 h-12 object-cover border border-rose-gold/10" alt="" />
                                            </td>
                                            <td className="px-4 py-4">
                                                {editingId === product.id ? (
                                                    <input
                                                        value={editForm.name}
                                                        onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                                                        className="w-full border px-2 py-1 text-sm outline-rose-gold"
                                                    />
                                                ) : (
                                                    <div className="text-sm font-medium text-gray-900">{product.name}</div>
                                                )}
                                            </td>
                                            <td className="px-4 py-4">
                                                {editingId === product.id ? (
                                                    <select
                                                        value={editForm.category}
                                                        onChange={(e) => setEditForm({ ...editForm, category: e.target.value })}
                                                        className="w-full border px-2 py-1 text-sm outline-rose-gold"
                                                    >
                                                        {categories.filter(c => c !== 'All').map(c => <option key={c} value={c}>{c}</option>)}
                                                    </select>
                                                ) : (
                                                    <span className="text-xs text-rose-gold uppercase tracking-widest">{product.category}</span>
                                                )}
                                            </td>
                                            <td className="px-4 py-4 font-lato text-sm">
                                                {editingId === product.id ? (
                                                    <input
                                                        type="number" value={editForm.price}
                                                        onChange={(e) => setEditForm({ ...editForm, price: parseFloat(e.target.value) })}
                                                        className="w-20 border px-2 py-1 text-sm outline-rose-gold"
                                                    />
                                                ) : (
                                                    `$${product.price}`
                                                )}
                                            </td>
                                            <td className="px-4 py-4">
                                                <div className="flex space-x-2">
                                                    {editingId === product.id ? (
                                                        <>
                                                            <button onClick={saveEdit} className="text-green-600 hover:text-green-800"><Check size={18} /></button>
                                                            <button onClick={() => setEditingId(null)} className="text-gray-400 hover:text-gray-600"><X size={18} /></button>
                                                        </>
                                                    ) : (
                                                        <>
                                                            <button onClick={() => startEdit(product)} className="text-blue-500 hover:text-blue-700"><Edit2 size={16} /></button>
                                                            <button onClick={() => deleteProduct(product.id)} className="text-red-400 hover:text-red-600"><Trash2 size={16} /></button>
                                                        </>
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    );
};

export default AdminPanel;
