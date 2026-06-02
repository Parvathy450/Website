import React, { useState } from 'react';
import { X, Mail, Lock, User, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const AuthModal = ({ isOpen, onClose }) => {
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');
    const { login, signup } = useStore();

    if (!isOpen) return null;

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');
        setMessage('');
        if (isLogin) {
            if (login(formData.email, formData.password)) {
                onClose();
            } else {
                setError('Invalid email or password. Please try again.');
            }
        } else {
            if (signup(formData)) {
                onClose();
            } else {
                setError('Email already exists. Please use a different email.');
            }
        }
    };

    const handleSwitch = (loginState) => {
        setIsLogin(loginState);
        setError('');
        setMessage('');
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose}></div>

            <div className="relative bg-cream w-full max-w-md p-8 shadow-2xl border border-rose-gold/20 animate-fade-in">
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-400 hover:text-rose-gold">
                    <X size={24} />
                </button>

                <h2 className="text-3xl font-playfair text-center mb-8">
                    {isLogin ? 'Welcome Back' : 'Create Account'}
                </h2>

                {error && (
                    <div className="mb-6 p-3 bg-red-50 border border-red-100 text-red-600 text-sm font-lato animate-shake">
                        {error}
                    </div>
                )}

                {message && (
                    <div className="mb-6 p-3 bg-blue-50 border border-blue-100 text-blue-600 text-sm font-lato">
                        {message}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    {!isLogin && (
                        <div className="relative">
                            <User className="absolute left-3 top-3 text-rose-gold/50" size={20} />
                            <input
                                type="text"
                                placeholder="Full Name"
                                required
                                className="w-full pl-12 pr-4 py-3 bg-white border border-rose-gold/10 outline-none focus:border-rose-gold transition-colors font-lato"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            />
                        </div>
                    )}

                    <div className="relative">
                        <Mail className="absolute left-3 top-3 text-rose-gold/50" size={20} />
                        <input
                            type="email"
                            placeholder="Email Address"
                            required
                            className="w-full pl-12 pr-4 py-3 bg-white border border-rose-gold/10 outline-none focus:border-rose-gold transition-colors font-lato"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        />
                    </div>

                    <div className="relative">
                        <Lock className="absolute left-3 top-3 text-rose-gold/50" size={20} />
                        <input
                            type="password"
                            placeholder="Password"
                            required
                            className="w-full pl-12 pr-4 py-3 bg-white border border-rose-gold/10 outline-none focus:border-rose-gold transition-colors font-lato"
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                        />
                    </div>

                    {isLogin && (
                        <div className="flex justify-end">
                            <button
                                type="button"
                                onClick={() => setMessage('Please contact support@esterboutique.com to reset your password.')}
                                className="text-xs text-rose-gold/60 hover:text-rose-gold font-lato italic transition-colors"
                            >
                                Forgot Password?
                            </button>
                        </div>
                    )}

                    <button
                        type="submit"
                        className="w-full bg-rose-gold text-white py-4 uppercase tracking-[0.2em] text-xs font-bold hover:bg-rose-gold/90 transition-all flex items-center justify-center group"
                    >
                        {isLogin ? 'Login' : 'Sign Up'}
                        <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform" />
                    </button>
                </form>

                <div className="mt-8 text-center text-sm text-gray-500 font-lato italic">
                    {isLogin ? (
                        <p>
                            New to Ester?{' '}
                            <button
                                onClick={() => handleSwitch(false)}
                                className="text-rose-gold font-bold hover:underline"
                            >
                                Create an account
                            </button>
                        </p>
                    ) : (
                        <p>
                            Already have an account?{' '}
                            <button
                                onClick={() => handleSwitch(true)}
                                className="text-rose-gold font-bold hover:underline"
                            >
                                Log in
                            </button>
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AuthModal;
