import React, { useState, useEffect } from 'react';
import './App.css';

const restaurants = [
  { id: 1, name: 'Pizza Palace', cuisine: 'Italian', time: '20-30 min', rating: 4.5, image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=300&h=200&fit=crop' },
  { id: 2, name: 'Burger Hub', cuisine: 'Fast Food', time: '15-25 min', rating: 4.2, image: 'https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=300&h=200&fit=crop' },
  { id: 3, name: 'Sushi Express', cuisine: 'Japanese', time: '25-35 min', rating: 4.8, image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=300&h=200&fit=crop' }
];

const menuItems = {
  1: [
    { id: 1, name: 'Margherita Pizza', price: 12.99, image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=200&h=150&fit=crop' },
    { id: 2, name: 'Pepperoni Pizza', price: 15.99, image: 'https://images.unsplash.com/photo-1571997478779-2adcbbe9ab2f?w=200&h=150&fit=crop' }
  ],
  2: [
    { id: 3, name: 'Classic Burger', price: 8.99, image: 'https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=200&h=150&fit=crop' },
    { id: 4, name: 'Chicken Burger', price: 9.99, image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=200&h=150&fit=crop' }
  ],
  3: [
    { id: 5, name: 'Salmon Roll', price: 11.99, image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=200&h=150&fit=crop' },
    { id: 6, name: 'Tuna Sashimi', price: 13.99, image: 'https://images.unsplash.com/photo-1553621042-f6e147245754?w=200&h=150&fit=crop' }
  ]
};

function App() {
  const [selectedRestaurant, setSelectedRestaurant] = useState(null);
  const [cart, setCart] = useState([]);
  const [showCheckout, setShowCheckout] = useState(false);

  const addToCart = (item) => {
    const existing = cart.find(c => c.id === item.id);
    if (existing) {
      setCart(cart.map(c => c.id === item.id ? {...c, quantity: c.quantity + 1} : c));
    } else {
      setCart([...cart, {...item, quantity: 1}]);
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const getTotal = () => {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2);
  };

  const placeOrder = () => {
    alert(`Order placed! Total: $${getTotal()}`);
    setCart([]);
    setShowCheckout(false);
  };

  return (
    <div className="App">
      <header className="header">
        <h1>FastBite — Delicious Delivered</h1>
        <div className="cart-icon" onClick={() => setShowCheckout(true)}>
          🧺 Basket ({cart.length})
        </div>
      </header>

      {!selectedRestaurant ? (
        <div className="restaurants">
          <h2>Explore Restaurants</h2>
          <div className="restaurant-grid">
            {restaurants.map(restaurant => (
              <div key={restaurant.id} className="restaurant-card" onClick={() => setSelectedRestaurant(restaurant)}>
                <img src={restaurant.image} alt={restaurant.name} />
                <h3>{restaurant.name}</h3>
                <p>{restaurant.cuisine} • {restaurant.time}</p>
                <p>⭐ {restaurant.rating}</p>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="menu">
          <button onClick={() => setSelectedRestaurant(null)} className="back-btn">← Back to list</button>
          <h2>{selectedRestaurant.name} — Menu</h2>
          <div className="menu-grid">
            {menuItems[selectedRestaurant.id]?.map(item => (
              <div key={item.id} className="menu-item">
                <img src={item.image} alt={item.name} />
                <h4>{item.name}</h4>
                <p>${item.price}</p>
                <button onClick={() => addToCart(item)} className="add-btn">Add to Cart</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {showCheckout && (
        <div className="checkout-modal">
            <div className="checkout-content">
            <h3>Your Basket</h3>
            {cart.map(item => (
              <div key={item.id} className="cart-item">
                <span>{item.name} x{item.quantity}</span>
                <span>${(item.price * item.quantity).toFixed(2)}</span>
                <button onClick={() => removeFromCart(item.id)}>Remove</button>
              </div>
            ))}
            <div className="total">Total: ${getTotal()}</div>
            <div className="checkout-buttons">
              <button onClick={placeOrder} className="order-btn">Checkout</button>
              <button onClick={() => setShowCheckout(false)} className="close-btn">Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;