
"use client";

import { useState } from "react";
import {
  UtensilsCrossed,
  ShoppingCart,
  Search,
  Clock,
  Star,
  Plus,
  Menu,
} from "lucide-react";

const dishes = [
  {
    id: 1,
    name: "Classic Burger",
    category: "Burgers",
    price: 199,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600",
  },
  {
    id: 2,
    name: "Margherita Pizza",
    category: "Pizza",
    price: 249,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=600",
  },
  {
    id: 3,
    name: "Pasta Alfredo",
    category: "Pasta",
    price: 229,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=600",
  },
  {
    id: 4,
    name: "French Fries",
    category: "Sides",
    price: 99,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600",
  },
  {
    id: 5,
    name: "Chicken Sandwich",
    category: "Burgers",
    price: 179,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=600",
  },
  {
    id: 6,
    name: "Chocolate Dessert",
    category: "Desserts",
    price: 149,
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600",
  },
];

const categories = ["All", "Burgers", "Pizza", "Pasta", "Sides", "Desserts"];

export default function Home() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState<{ [key: number]: number }>({});

  const filteredDishes = dishes.filter((dish) => {
    const matchesCategory =
      category === "All" || dish.category === category;
    const matchesSearch = dish.name
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const cartCount = Object.values(cart).reduce((a, b) => a + b, 0);

  const total = dishes.reduce(
    (sum, dish) => sum + dish.price * (cart[dish.id] || 0),
    0
  );

  return (
    <main className="min-h-screen bg-[#faf9f6] text-gray-900">
      <nav className="flex items-center justify-between px-6 md:px-16 py-5 bg-white shadow-sm">
        <div className="flex items-center gap-2 text-2xl font-bold text-orange-600">
          <UtensilsCrossed size={28} />
          DineDesk
        </div>

        <div className="hidden md:flex gap-8 text-gray-600 font-medium">
          <a href="#home" className="hover:text-orange-600">Home</a>
          <a href="#menu" className="hover:text-orange-600">Menu</a>
          <a href="#about" className="hover:text-orange-600">About</a>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative">
            <ShoppingCart size={25} className="text-orange-600" />
            {cartCount > 0 && (
              <span className="absolute -top-3 -right-3 bg-red-500 text-white rounded-full text-xs px-2 py-1">
                {cartCount}
              </span>
            )}
          </div>
          <a
            href="#menu"
            className="hidden sm:block bg-orange-600 text-white px-5 py-2 rounded-full hover:bg-orange-700"
          >
            Order Now
          </a>
          <Menu className="md:hidden" />
        </div>
      </nav>

      <section
        id="home"
        className="px-6 md:px-16 py-20 md:py-28 bg-orange-50"
      >
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-orange-600 font-semibold mb-4">
              FRESH FOOD • FAST DELIVERY
            </p>
            <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
              Delicious Food,
              <span className="text-orange-600"> Delivered Fresh.</span>
            </h1>
            <p className="text-gray-600 text-lg mt-6">
              Discover delicious meals, order your favourites and enjoy
              a wonderful dining experience with DineDesk.
            </p>
            <a
              href="#menu"
              className="inline-block mt-8 bg-orange-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-orange-700"
            >
              Explore Menu →
            </a>
          </div>

          <img
            src="https://images.unsplash.com/photo-1547592180-85f173990554?w=900"
            alt="Fresh restaurant food"
            className="w-full h-80 md:h-96 object-cover rounded-3xl shadow-xl"
          />
        </div>
      </section>

      <section id="menu" className="px-6 md:px-16 py-16 max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <p className="text-orange-600 font-semibold">OUR MENU</p>
          <h2 className="text-4xl font-bold mt-2">Explore Our Dishes</h2>
          <p className="text-gray-500 mt-3">
            Freshly prepared meals for every craving.
          </p>
        </div>

        <div className="max-w-md mx-auto mb-8 relative">
          <Search className="absolute left-4 top-3.5 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="Search your favourite food..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-3 border rounded-full outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>

        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`px-6 py-2 rounded-full font-medium ${
                category === item
                  ? "bg-orange-600 text-white"
                  : "bg-white border hover:border-orange-500"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredDishes.map((dish) => (
            <div
              key={dish.id}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition"
            >
              <img
                src={dish.image}
                alt={dish.name}
                className="w-full h-52 object-cover"
              />

              <div className="p-5">
                <div className="flex justify-between items-center">
                  <h3 className="text-xl font-bold">{dish.name}</h3>
                  <span className="flex items-center gap-1 text-sm">
                    <Star size={15} className="text-yellow-500 fill-yellow-500" />
                    {dish.rating}
                  </span>
                </div>

                <p className="text-gray-500 text-sm mt-2">
                  {dish.category}
                </p>

                <div className="flex justify-between items-center mt-5">
                  <span className="text-xl font-bold text-orange-600">
                    ₹{dish.price}
                  </span>

                  <button
                    onClick={() =>
                      setCart((prev) => ({
                        ...prev,
                        [dish.id]: (prev[dish.id] || 0) + 1,
                      }))
                    }
                    className="flex items-center gap-2 bg-orange-600 text-white px-4 py-2 rounded-full hover:bg-orange-700"
                  >
                    <Plus size={17} /> Add
                  </button>
                </div>

                {cart[dish.id] > 0 && (
                  <p className="text-green-600 text-sm mt-3">
                    Added to cart: {cart[dish.id]}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        {filteredDishes.length === 0 && (
          <p className="text-center text-gray-500 py-10">
            No dishes found.
          </p>
        )}
      </section>

      <section id="about" className="bg-orange-600 text-white px-6 py-14">
        <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-8 text-center">
          <div>
            <Clock className="mx-auto mb-3" size={32} />
            <h3 className="font-bold text-xl">Quick Ordering</h3>
            <p className="mt-2 text-orange-100">Simple and convenient food ordering.</p>
          </div>
          <div>
            <UtensilsCrossed className="mx-auto mb-3" size={32} />
            <h3 className="font-bold text-xl">Fresh Food</h3>
            <p className="mt-2 text-orange-100">Delicious meals made fresh.</p>
          </div>
          <div>
            <Star className="mx-auto mb-3" size={32} />
            <h3 className="font-bold text-xl">Great Experience</h3>
            <p className="mt-2 text-orange-100">Enjoy every bite with DineDesk.</p>
          </div>
        </div>
      </section>

      <footer className="bg-gray-950 text-gray-300 text-center py-6">
        © 2026 DineDesk. All rights reserved.
      </footer>

      {cartCount > 0 && (
        <div className="fixed bottom-5 right-5 bg-white shadow-xl border rounded-2xl p-5 z-50">
          <p className="font-bold text-lg">Your Cart</p>
          <p className="text-gray-500 text-sm mt-1">
            {cartCount} items
          </p>
          <p className="text-orange-600 font-bold text-xl mt-2">
            Total: ₹{total}
          </p>
          <button
            onClick={() => alert("Your order has been placed successfully!")}
            className="mt-3 w-full bg-orange-600 text-white py-2 rounded-xl"
          >
            Place Order
          </button>
        </div>
      )}
    </main>
  );
}
