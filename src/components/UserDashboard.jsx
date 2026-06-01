import React from 'react';
import { useStore } from '../context/StoreContext';
import { Package, Truck, CheckCircle, Clock } from 'lucide-react';

const UserDashboard = () => {
    const { currentUser, orders } = useStore();
    const userOrders = orders.filter(o => o.userId === currentUser?.id);

    const getStatusIcon = (status) => {
        switch (status) {
            case 'Pending': return <Clock size={20} className="text-amber-500" />;
            case 'Processing': return <Clock size={20} className="text-blue-500" />;
            case 'Shipped': return <Truck size={20} className="text-rose-gold" />;
            case 'Delivered': return <CheckCircle size={20} className="text-green-500" />;
            default: return <Package size={20} />;
        }
    };

    if (!currentUser) return <div className="p-24 text-center italic opacity-50">Please log in to view your orders.</div>;

    return (
        <div className="max-w-5xl mx-auto px-4 py-24 sm:px-6 lg:px-8">
            <div className="mb-12 border-b border-rose-gold/20 pb-6">
                <h2 className="text-4xl font-playfair text-gray-900">Your Boutique History</h2>
                <p className="text-sm text-gray-500 font-lato mt-2 italic">Track your elegant selections and their journey to you.</p>
            </div>

            {userOrders.length === 0 ? (
                <div className="text-center py-24 bg-white/50 border border-dashed border-rose-gold/20">
                    <Package className="mx-auto text-rose-gold/30 mb-4" size={48} />
                    <p className="text-gray-500 font-lato italic">No orders yet. Your style journey awaits.</p>
                </div>
            ) : (
                <div className="space-y-8">
                    {userOrders.map(order => (
                        <div key={order.id} className="bg-white border border-rose-gold/10 overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                            <div className="bg-cream/30 px-6 py-4 border-b border-rose-gold/10 flex flex-wrap justify-between items-center gap-4">
                                <div className="flex space-x-6">
                                    <div>
                                        <span className="block text-[10px] uppercase tracking-widest text-gray-400">Order Placed</span>
                                        <span className="text-sm font-lato">{order.date}</span>
                                    </div>
                                    <div>
                                        <span className="block text-[10px] uppercase tracking-widest text-gray-400">Total</span>
                                        <span className="text-sm font-lato font-bold">${order.total}</span>
                                    </div>
                                    <div>
                                        <span className="block text-[10px] uppercase tracking-widest text-gray-400">Tracking Number</span>
                                        <span className="text-sm font-mono text-rose-gold font-bold">{order.trackingNumber}</span>
                                    </div>
                                </div>
                                <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-full border border-rose-gold/20">
                                    {getStatusIcon(order.status)}
                                    <span className="text-xs uppercase tracking-widest font-bold">{order.status}</span>
                                </div>
                            </div>

                            <div className="p-6">
                                <div className="space-y-4">
                                    {order.items.map(item => (
                                        <div key={item.id} className="flex items-center space-x-4">
                                            <img src={item.image} alt={item.name} className="w-16 h-20 object-cover border border-rose-gold/10" />
                                            <div>
                                                <h4 className="font-playfair text-gray-900">{item.name}</h4>
                                                <p className="text-sm text-gray-500 italic">{item.category} (x{item.quantity})</p>
                                            </div>
                                            <div className="ml-auto font-lato text-sm font-bold">${item.price * item.quantity}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default UserDashboard;
