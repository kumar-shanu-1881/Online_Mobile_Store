// components/Shop.jsx
import React, { useState } from 'react';
import './Shop.css'; // Import the CSS file

const Shop = () => {
  // Sample product data
  const products = [
    {
      id: 1,
      name: 'Motorola Razer 40 ultra ',
      price: 699,
      category: 'Flagship',
      image: '/images/motrola razar 40 ultra.jpg',
    },
    {
      id: 2,
      name: 'realme 14 pro',
      price: 499,
      category: 'Mid-Range',
      image: '/images/realme 14 pro.webp',
    },
    {
      id: 3,
      name: 'Asus Zebfone 9',
      price: 899,
      category: 'Flagship',
      image: '/images/Asus-Zenfone-9-770x433.avif',
    },
    {
      id: 4,
      name: 'realme C 65',
      price: 399,
      category: 'Budget',
      image: '/images/realme c65.webp',
    },
    {
      id: 5,
      name: 'Motorola edge 50 neo',
      price: 599,
      category: 'Mid-Range',
      image: '/images/moto edge 50 neo.webp',
    },
    {
      id: 6,
      name: 'Asus ROG 6 ',
      price: 799,
      category: 'Flagship',
      image: '/images/asus_rog_phone_6-sixteen_nine.jpg',
    },
    {
        id: 7,
        name: 'Oneplus 11 5g',
        price: 799,
        category: 'Flagship',
        image: '/images/oneplus 115g.png',
      },
      {
        id: 6,
        name: 'Oneplus 11 r',
        price: 799,
        category: 'Flagship',
        image: '/images/oneplus11r.webp',
      },
      {
        id: 6,
        name: 'Nothing phone 2a',
        price: 799,
        category: 'Flagship',
        image: '/images/nnothing 2a.jpg',
      },
      {
        id: 6,
        name: 'Asus ROG 6 ',
        price: 799,
        category: 'Flagship',
        image: '/images/oneplusnord30.jpg',
      },
  ];

  // State for filters and sorting
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [sortBy, setSortBy] = useState('default');
  const [searchQuery, setSearchQuery] = useState('');

  // Filter and sort products
  const filteredProducts = products
    .filter((product) => {
      const matchesCategory =
        categoryFilter === 'All' || product.category === categoryFilter;
      const matchesSearch = product.name
        .toLowerCase()
        .includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === 'priceLowToHigh') return a.price - b.price;
      if (sortBy === 'priceHighToLow') return b.price - a.price;
      return 0;
    });

  return (
    <div className="shop-container">
      {/* Shop Header */}
      <section className="shop-header">
        <h1>Shop Our Latest Mobiles</h1>
        <p>Explore our wide range of smartphones and find the perfect one for you.</p>
      </section>

      {/* Filters and Search */}
      <section className="filters">
        <div className="search-bar">
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="filter-options">
          <label>
            Category:
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
            >
              <option value="All">All</option>
              <option value="Flagship">Flagship</option>
              <option value="Mid-Range">Mid-Range</option>
              <option value="Budget">Budget</option>
            </select>
          </label>
          <label>
            Sort By:
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
              <option value="default">Default</option>
              <option value="priceLowToHigh">Price: Low to High</option>
              <option value="priceHighToLow">Price: High to Low</option>
            </select>
          </label>
        </div>
      </section>

      {/* Product Grid */}
      <section className="product-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <div key={product.id} className="product-card">
              <img src={product.image} alt={product.name} />
              <h3>{product.name}</h3>
              <p>${product.price}</p>
              <p className="category">{product.category}</p>
              <button className="view-details">View Details</button>
            </div>
          ))
        ) : (
          <p className="no-results">No products found.</p>
        )}
      </section>
    </div>
  );
};

export default Shop;