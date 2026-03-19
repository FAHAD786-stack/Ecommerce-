const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const User = require('./models/User');
const Product = require('./models/Product');
require('dotenv').config();

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/data');
        console.log('MongoDB connected successfully');
    } catch (err) {
        console.error('MongoDB connection error:', err);
        process.exit(1);
    }
};

const seedData = async () => {
    await connectDB();

    try {
        // Clear existing data
        await User.deleteMany({});
        await Product.deleteMany({});

        console.log('Existing data cleared');

        // Create admin user
        const hashedPassword = await bcrypt.hash('admin123', 10);
        const adminUser = new User({
            name: 'Admin User',
            email: 'admin@shopsphere.com',
            password: hashedPassword,
            role: 'admin'
        });
        await adminUser.save();
        console.log('Admin user created: admin@shopsphere.com / admin123');

        // Create regular user
        const userPassword = await bcrypt.hash('user123', 10);
        const regularUser = new User({
            name: 'John Doe',
            email: 'user@example.com',
            password: userPassword,
            role: 'user'
        });
        await regularUser.save();
        console.log('Regular user created: user@example.com / user123');

        // Create sample products
        const products = [
            {
                name: 'Smartphone',
                description: 'High-performance smartphone with advanced features and stunning display',
                price: 39999,
                category: 'Electronics',
                stock: 50,
                image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=300'
            },
            {
                name: 'Wireless Headphones',
                description: 'High-quality wireless headphones with noise cancellation. Features include Bluetooth connectivity.',
                price: 999,
                category: 'Electronics',
                stock: 100,
                image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300'
            },
            {
                name: 'Running Shoes',
                description: 'Comfortable running shoes with excellent support and cushioning',
                price: 12000,
                category: 'Footwear',
                stock: 75,
                image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300'
            },
            {
                name: 'Laptop',
                description: 'Powerful laptop for work and entertainment with long battery life',
                price: 99999,
                category: 'Electronics',
                stock: 30,
                image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=300'
            },
            {
                name: 'Smart Watch',
                description: 'Feature-rich smartwatch with fitness tracking and notifications',
                price: 2999,
                category: 'Electronics',
                stock: 60,
                image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300'
            },
            {
                name: 'Backpack',
                description: 'Durable and spacious backpack perfect for travel and daily use',
                price: 1999,
                category: 'Accessories',
                stock: 120,
                image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300'
            },
            {
                name: 'Wireless Mouse',
                description: 'Ergonomic wireless mouse with precision tracking',
                price: 729,
                category: 'Electronics',
                stock: 150,
                image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=300'
            },
            {
                name: 'Coffee Maker',
                description: 'Automatic coffee maker for perfect coffee every morning',
                price: 1099,
                category: 'Home',
                stock: 40,
                image: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=300'
            }
        ];

        await Product.insertMany(products);
        console.log(`${products.length} sample products created`);

        console.log('\n✅ Database seeded successfully!');
        console.log('\nYou can now login with:');
        console.log('Admin: admin@shopsphere.com / admin123');
        console.log('User: user@example.com / user123');

        process.exit(0);
    } catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
};

seedData();
