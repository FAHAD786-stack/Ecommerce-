import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { orderAPI } from '../api/api';
import { CheckCircle } from 'lucide-react';

const Checkout = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleCheckout = async () => {
        try {
            setLoading(true);
            setError('');

            const cart = JSON.parse(localStorage.getItem('cart') || '[]');

            if (cart.length === 0) {
                navigate('/cart');
                return;
            }

            const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

            const orderData = {
                products: cart.map(item => ({
                    productId: item.productId,
                    name: item.name,
                    quantity: item.quantity,
                    price: item.price
                })),
                totalPrice
            };

            await orderAPI.createOrder(orderData);

            // Clear cart
            localStorage.setItem('cart', JSON.stringify([]));
            window.dispatchEvent(new Event('cartUpdated'));

            // Show success and redirect
            setTimeout(() => {
                navigate('/orders');
            }, 2000);
        } catch (error) {
            setError(error.response?.data?.message || 'Failed to create order');
        } finally {
            setLoading(false);
        }
    };

    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2);

    return (
        <div className="container mt-5 mb-5">
            <div className="row justify-content-center">
                <div className="col-md-8">
                    <div className="card border-0 shadow-sm">
                        <div className="card-body p-4">
                            <h3 className="mb-4">Checkout</h3>

                            {error && (
                                <div className="alert alert-danger">{error}</div>
                            )}

                            {loading && !error && (
                                <div className="alert alert-success d-flex align-items-center">
                                    <CheckCircle className="me-2" size={24} />
                                    <span>Order placed successfully! Redirecting...</span>
                                </div>
                            )}

                            <h5 className="mb-3">Order Summary</h5>
                            <div className="table-responsive">
                                <table className="table">
                                    <thead>
                                        <tr>
                                            <th>Product</th>
                                            <th>Quantity</th>
                                            <th>Price</th>
                                            <th>Total</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {cart.map(item => (
                                            <tr key={item.productId}>
                                                <td>{item.name}</td>
                                                <td>{item.quantity}</td>
                                                <td>₹{item.price}</td>
                                                <td>₹{(item.price * item.quantity).toFixed(2)}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                    <tfoot>
                                        <tr>
                                            <td colSpan="3" className="text-end"><strong>Total:</strong></td>
                                            <td><strong className="text-primary">₹{totalPrice}</strong></td>
                                        </tr>
                                    </tfoot>
                                </table>
                            </div>

                            <div className="mt-4">
                                <button
                                    className="btn btn-primary btn-lg w-100"
                                    onClick={handleCheckout}
                                    disabled={loading}
                                >
                                    {loading ? 'Processing...' : 'Place Order'}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
