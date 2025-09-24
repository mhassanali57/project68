// app/page.tsx
"use client";

import React from "react";

const StorePage = () => {
  return (
    <main className="min-h-screen flex flex-col font-sans">
      {/* Navbar */}
      <header className="fixed top-0 w-full bg-white shadow z-50">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
          <h1 className="text-2xl font-bold text-indigo-600">Hassan Store</h1>
          <nav className="hidden md:flex space-x-6 font-medium text-gray-700">
            <a href="#categories" className="hover:text-indigo-600">Categories</a>
            <a href="#products" className="hover:text-indigo-600">Products</a>
            <a href="#deal" className="hover:text-indigo-600">Deals</a>
            <a href="#reviews" className="hover:text-indigo-600">Reviews</a>
          </nav>
          <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition">
            Cart 🛒
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="mt-20 relative w-full h-[70vh] flex items-center justify-center text-center text-white">
        <img
          src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=1600&h=900&fit=crop"
          alt="Store Hero"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="relative z-10">
          <h2 className="text-5xl font-extrabold mb-4">Welcome to Hassan Store</h2>
          <p className="text-lg mb-6">Find the best deals on top-quality products</p>
          <a
            href="#products"
            className="px-6 py-3 bg-yellow-400 text-black rounded-lg font-semibold hover:bg-yellow-300 transition"
          >
            Shop Now
          </a>
        </div>
      </section>

      {/* Categories */}
      <section id="categories" className="px-6 py-16 bg-gray-50">
        <h2 className="text-3xl font-bold text-center mb-10">Shop by Category</h2>
        <div className="flex overflow-x-auto gap-6 pb-4 scrollbar-hide max-w-7xl mx-auto">
          {[
            { name: "Electronics", icon: "💻" },
            { name: "Fashion", icon: "👕" },
            { name: "Home", icon: "🏠" },
            { name: "Beauty", icon: "💄" },
            { name: "Sports", icon: "⚽" },
            { name: "Books", icon: "📚" },
          ].map((cat, i) => (
            <div
              key={i}
              className="min-w-[150px] bg-white rounded-xl shadow p-6 text-center hover:shadow-lg transition"
            >
              <div className="text-4xl mb-2">{cat.icon}</div>
              <p className="font-semibold">{cat.name}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section id="products" className="px-6 py-16 bg-white">
        <h2 className="text-3xl font-bold text-center mb-12">Featured Products</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {[
            {
              name: "Smartphone",
              price: "$699",
              img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=600&h=400&fit=crop",
            },
            {
              name: "Headphones",
              price: "$199",
              img: "https://images.unsplash.com/photo-1580894894513-541a1fc7c46f?w=600&h=400&fit=crop",
            },
            {
              name: "Sneakers",
              price: "$129",
              img: "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=600&h=400&fit=crop",
            },
            {
              name: "Coffee Maker",
              price: "$89",
              img: "https://images.unsplash.com/photo-1509460913899-515f1df34fea?w=600&h=400&fit=crop",
            },
            {
              name: "Backpack",
              price: "$59",
              img: "https://images.unsplash.com/photo-1580910051074-3f0cbb6ab3ed?w=600&h=400&fit=crop",
            },
            {
              name: "Smartwatch",
              price: "$249",
              img: "https://images.unsplash.com/photo-1519741497674-611481863552?w=600&h=400&fit=crop",
            },
          ].map((product, i) => (
            <div
              key={i}
              className="bg-gray-50 rounded-xl shadow hover:shadow-xl transition overflow-hidden"
            >
              <img
                src={product.img}
                alt={product.name}
                className="w-full h-52 object-cover"
              />
              <div className="p-6 text-center">
                <h3 className="text-xl font-semibold mb-2">{product.name}</h3>
                <p className="text-indigo-600 font-bold mb-4">{product.price}</p>
                <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Deal of the Day */}
      <section id="deal" className="px-6 py-20 bg-gradient-to-r from-indigo-600 to-purple-600 text-white text-center">
        <h2 className="text-3xl font-bold mb-6">Deal of the Day</h2>
        <p className="text-lg mb-6">50% Off on Wireless Headphones 🎧</p>
        <a
          href="#products"
          className="px-6 py-3 bg-yellow-400 text-black rounded-lg font-semibold hover:bg-yellow-300 transition"
        >
          Shop Now
        </a>
      </section>

      {/* Reviews */}
      <section id="reviews" className="px-6 py-20 bg-gray-50">
        <h2 className="text-3xl font-bold text-center mb-12">Customer Reviews</h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {[
            {
              name: "Ali Khan",
              text: "Amazing store with fast delivery and great prices. Highly recommend!",
              img: "https://randomuser.me/api/portraits/men/45.jpg",
            },
            {
              name: "Sara Ahmed",
              text: "Love the product quality! Hassan Store never disappoints.",
              img: "https://randomuser.me/api/portraits/women/65.jpg",
            },
            {
              name: "David Lee",
              text: "The best online shopping experience I’ve had so far!",
              img: "https://randomuser.me/api/portraits/men/33.jpg",
            },
          ].map((review, i) => (
            <div
              key={i}
              className="bg-white rounded-xl shadow p-6 text-center"
            >
              <img
                src={review.img}
                alt={review.name}
                className="w-20 h-20 rounded-full mx-auto mb-4 object-cover"
              />
              <p className="text-gray-600 italic mb-4">“{review.text}”</p>
              <h4 className="font-bold">{review.name}</h4>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-12 bg-gray-900 text-gray-300">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4 text-white">Hassan Store</h3>
            <p>Your one-stop shop for everything you need, from electronics to fashion.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-3 text-white">Stay Updated</h4>
            <form className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 p-3 rounded-lg text-black"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-yellow-400 text-black rounded-lg font-semibold hover:bg-yellow-300 transition"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
        <p className="text-center mt-8">&copy; {new Date().getFullYear()} Hassan Store. All rights reserved.</p>
      </footer>
    </main>
  );
};

export default StorePage;
