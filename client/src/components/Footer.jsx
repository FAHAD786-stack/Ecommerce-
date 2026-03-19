import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-dark text-white mt-5 py-4">
            <div className="container">
                <div className="row">
                    <div className="col-md-4 mb-3">
                        <h5 className="text-secondary">ShopSphere</h5>
                        <p className="small">Your one-stop shop for the latest products.</p>
                    </div>
                    <div className="col-md-4 mb-3">
                        <h6>Quick Links</h6>
                        <ul className="list-unstyled">
                            <li><a href="/" className="text-white-50 text-decoration-none">Home</a></li>
                            <li><a href="/" className="text-white-50 text-decoration-none">Shop</a></li>
                            <li><a href="/cart" className="text-white-50 text-decoration-none">Cart</a></li>
                        </ul>
                    </div>
                    <div className="col-md-4 mb-3">
                        <h6>Contact</h6>
                        <p className="small text-white-50">
                            Email: support@shopease.com<br />
                            Phone: +1 234 567 8900
                        </p>
                    </div>
                </div>
                <hr className="bg-white-50" />
                <div className="text-center small text-white-50">
                    <p className="mb-0">&copy; 2026 ShopSphere. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
