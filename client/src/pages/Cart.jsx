import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Cart = () => {
    const [cart, setCart] = useState([]);
    const navigate = useNavigate();
    const { isAuthenticated } = useAuth();

    useEffect(() => {
        loadCart();
        window.addEventListener('cartUpdated', loadCart);
        return () => window.removeEventListener('cartUpdated', loadCart);
    }, []);

    const loadCart = () => {
        const cartData = JSON.parse(localStorage.getItem('cart') || '[]');
        setCart(cartData);
    };

    const updateQuantity = (productId, change) => {
        const updatedCart = cart.map(item => {
            if (item.productId === productId) {
                const newQuantity = item.quantity + change;
                return { ...item, quantity: Math.max(1, newQuantity) };
            }
            return item;
        });

        setCart(updatedCart);
        localStorage.setItem('cart', JSON.stringify(updatedCart));
        window.dispatchEvent(new Event('cartUpdated'));
    };

    const removeItem = (productId) => {
        const updatedCart = cart.filter(item => item.productId !== productId);
        setCart(updatedCart);
        localStorage.setItem('cart', JSON.stringify(updatedCart));
        window.dispatchEvent(new Event('cartUpdated'));
    };

    const calculateTotal = () => {
        return cart.reduce((total, item) => total + (item.price * item.quantity), 0).toFixed(2);
    };

    const handleCheckout = () => {
        if (!isAuthenticated) {
            navigate('/login');
            return;
        }
        navigate('/checkout');
    };

    if (cart.length === 0) {
        return (
            <div className="container mt-5">
                <div className="text-center py-5">
                    <ShoppingBag size={64} className="text-muted mb-3" />
                    <h3>Your cart is empty</h3>
                    <p className="text-muted">Add some products to get started!</p>
                    <button className="btn btn-primary mt-3" onClick={() => navigate('/')}>
                        Continue Shopping
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="container mt-4 mb-5">
            <h2 className="mb-4">Shopping Cart</h2>

            <div className="row">
                <div className="col-lg-8">
                    <div className="card border-0 shadow-sm">
                        <div className="card-body">
                            <table className="table">
                                <thead>
                                    <tr>
                                        <th>Product</th>
                                        <th>Price</th>
                                        <th>Quantity</th>
                                        <th>Total</th>
                                        <th></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {cart.map(item => (
                                        <tr key={item.productId}>
                                            <td>
                                                <div className="d-flex align-items-center">
                                                    <img
                                                        src={item.image}
                                                        alt={item.name}
                                                        style={{ width: '60px', height: '60px', objectFit: 'cover' }}
                                                        className="rounded me-3"
                                                    />
                                                    <span>{item.name}</span>
                                                </div>
                                            </td>
                                            <td className="align-middle">₹{item.price}</td>
                                            <td className="align-middle">
                                                <div className="btn-group" role="group">
                                                    <button
                                                        className="btn btn-outline-secondary btn-sm"
                                                        onClick={() => updateQuantity(item.productId, -1)}
                                                    >
                                                        <Minus size={16} />
                                                    </button>
                                                    <span className="btn btn-outline-secondary btn-sm disabled">
                                                        {item.quantity}
                                                    </span>
                                                    <button
                                                        className="btn btn-outline-secondary btn-sm"
                                                        onClick={() => updateQuantity(item.productId, 1)}
                                                    >
                                                        <Plus size={16} />
                                                    </button>
                                                </div>
                                            </td>
                                            <td className="align-middle fw-bold">
                                                ₹{(item.price * item.quantity).toFixed(2)}
                                            </td>
                                            <td className="align-middle">
                                                <button
                                                    className="btn btn-danger btn-sm"
                                                    onClick={() => removeItem(item.productId)}
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>

                <div className="col-lg-4">
                    <div className="card border-0 shadow-sm">
                        <div className="card-body">
                            <h5 className="card-title mb-4">Order Summary</h5>

                            <div className="d-flex justify-content-between mb-2">
                                <span>Subtotal:</span>
                                <span>₹{calculateTotal()}</span>
                            </div>
                            <div className="d-flex justify-content-between mb-2">
                                <span>Shipping:</span>
                                <span>Free</span>
                            </div>
                            <hr />
                            <div className="d-flex justify-content-between mb-4">
                                <strong>Total:</strong>
                                <strong className="text-primary">₹{calculateTotal()}</strong>
                            </div>

                            <button
                                className="btn btn-primary w-100 mb-2"
                                onClick={handleCheckout}
                            >
                                Proceed to Checkout
                            </button>
                            <button
                                className="btn btn-outline-secondary w-100"
                                onClick={() => navigate('/')}
                            >
                                Continue Shopping
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Cart;
