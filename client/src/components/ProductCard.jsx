import React from 'react';
import { ShoppingCart } from 'lucide-react';

const ProductCard = ({ product, onAddToCart }) => {
    const handleAddToCart = () => {
        const cart = JSON.parse(localStorage.getItem('cart') || '[]');
        const existingItem = cart.find(item => item.productId === product._id);

        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                productId: product._id,
                name: product.name,
                price: product.price,
                image: product.image,
                quantity: 1
            });
        }

        localStorage.setItem('cart', JSON.stringify(cart));
        window.dispatchEvent(new Event('cartUpdated'));

        if (onAddToCart) {
            onAddToCart(product);
        }
    };

    return (
        <div className="card h-100 shadow-sm border-0 product-card">
            <img
                src={product.image}
                className="card-img-top"
                alt={product.name}
                style={{ height: '200px', objectFit: 'cover' }}
            />
            <div className="card-body d-flex flex-column">
                <h5 className="card-title">{product.name}</h5>
                <p className="card-text text-muted small flex-grow-1">
                    {product.description.substring(0, 80)}...
                </p>
                <div className="d-flex justify-content-between align-items-center mt-2">
                    <h5 className="text-primary mb-0">₹{product.price}</h5>
                    <button
                        className="btn btn-primary btn-sm"
                        onClick={handleAddToCart}
                        disabled={product.stock === 0}
                    >
                        <ShoppingCart size={16} className="me-1" style={{ display: 'inline' }} />
                        Add to Cart
                    </button>
                </div>
                {product.stock === 0 && (
                    <span className="badge bg-danger mt-2">Out of Stock</span>
                )}
            </div>
        </div>
    );
};

export default ProductCard;
