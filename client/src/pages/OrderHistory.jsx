import React, { useState, useEffect } from 'react';
import { orderAPI } from '../api/api';
import { Package, Calendar, DollarSign } from 'lucide-react';

const OrderHistory = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchOrders();
    }, []);

    const fetchOrders = async () => {
        try {
            const response = await orderAPI.getUserOrders();
            setOrders(response.data);
        } catch (error) {
            console.error('Error fetching orders:', error);
        } finally {
            setLoading(false);
        }
    };

    const getStatusBadge = (status) => {
        const statusColors = {
            'Pending': 'warning',
            'Paid': 'info',
            'Shipped': 'primary',
            'Delivered': 'success'
        };
        return `badge bg-${statusColors[status] || 'secondary'}`;
    };

    if (loading) {
        return (
            <div className="container mt-5 text-center">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
            </div>
        );
    }

    return (
        <div className="container mt-4 mb-5">
            <h2 className="mb-4">Order History</h2>

            {orders.length === 0 ? (
                <div className="text-center py-5">
                    <Package size={64} className="text-muted mb-3" />
                    <h4>No orders yet</h4>
                    <p className="text-muted">Start shopping to see your orders here!</p>
                </div>
            ) : (
                <div className="row">
                    {orders.map(order => (
                        <div key={order._id} className="col-12 mb-3">
                            <div className="card border-0 shadow-sm">
                                <div className="card-body">
                                    <div className="row">
                                        <div className="col-md-8">
                                            <h5 className="mb-3">
                                                Order #{order._id.slice(-8)}
                                                <span className={`ms-2 ${getStatusBadge(order.status)}`}>
                                                    {order.status}
                                                </span>
                                            </h5>

                                            <div className="mb-3">
                                                <small className="text-muted d-flex align-items-center mb-2">
                                                    <Calendar size={16} className="me-2" />
                                                    {new Date(order.createdAt).toLocaleDateString()}
                                                </small>
                                                <small className="text-muted d-flex align-items-center">
                                                    <DollarSign size={16} className="me-2" />
                                                    Total: ₹{order.totalPrice.toFixed(2)}
                                                </small>
                                            </div>

                                            <div>
                                                <strong>Items:</strong>
                                                <ul className="list-unstyled mt-2">
                                                    {order.products.map((item, index) => (
                                                        <li key={index} className="mb-1">
                                                            {item.name} x {item.quantity} - ₹{item.price}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default OrderHistory;
