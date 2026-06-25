import { useState,useEffect } from 'react'
import './App.css'
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  useParams
} from 'react-router-dom'


import ProductCard from './ProductCard'

import mobile from './assets/mobile.jpg'
import laptop from './assets/laptop.jpg'
import headset from './assets/headset.jpg'
import handbag from './assets/handbag.jpg'
import shoe from './assets/shoe.jpg'
import waterbottle from './assets/waterbottle.jpg'
import hoodie from './assets/hoodie.jpg'
import collegebag from './assets/collegebag.jpg'

function App() {
const [cart, setCart] = useState(() => {
  const saved = localStorage.getItem("cart")
  return saved ? JSON.parse(saved) : []
})

useEffect(() => {
  localStorage.setItem("cart", JSON.stringify(cart))
}, [cart])

const addToCart = (product) => {

  alert("Added To Cart ✅")

  const exists = cart.find(item => item.id === product.id)
  if (exists) {
    setCart(
      cart.map(item =>
        item.id === product.id
          ? { ...item, qty: (item.qty || 1) + 1 }
          : item
      )
    )
  } else {
    setCart([
      ...cart,
      { ...product, qty: 1 }
    ])
  }
}
const removeFromCart = (id) => {
  setCart(cart.filter(item => item.id !== id))
}
const increaseQty = (id) => {
  setCart(
    cart.map(item =>
      item.id === id
        ? { ...item, qty: item.qty + 1 }
        : item
    )
  )
}

const decreaseQty = (id) => {
  setCart(
    cart.map(item =>
      item.id === id
        ? {
            ...item,
            qty: item.qty > 1
              ? item.qty - 1
              : 1
          }
        : item
    )
  )
}
const [search, setSearch] = useState("")


  const products = [
    { id: 1, image: mobile, name: "iPhone 15", price: 79999 },
    { id: 2, image: laptop, name: "HP Laptop", price: 55000 },
    { id: 3, image: headset, name: "Boat Headset", price: 1999 },
    { id: 4, image: handbag, name: "Ladies Handbag", price: 1499 },
    { id: 5, image: shoe, name: "Sports Shoes", price: 2499 },
    { id: 6, image: hoodie, name: "Winter Hoodie", price: 999 },
    { id: 7, image: collegebag, name: "College Backpack", price: 1299 },
    { id: 8, image: waterbottle, name: "Water Bottle", price: 499 }
  ]

const filteredProducts = products.filter(product =>
  product.name.toLowerCase().includes(search.toLowerCase())
)
const totalPrice = cart.reduce(
  (sum, item) => sum + (item.price * (item.qty || 1)),
  0
)

  function Home() {
    return (
      <>
        <h1 className="page-title">Welcome to MiniMart</h1>
        <ProductCard
  product={filteredProducts}
  cart={cart}
  addToCart={addToCart}
/>
      </>
    )
  }

  function Products() {
    return (
      <>
        <h1 className="page-title">Products</h1>
        <ProductCard
 product={filteredProducts}
  cart={cart}
  addToCart={addToCart}
/>
      </>
    )
  }
  function ProductDetails() {

  const { id } = useParams()

  const product = products.find(
    item => item.id === Number(id)
  )

  if (!product) {
    return <h1>Product Not Found</h1>
  }

  return (
    <div className="page">

      <h1>{product.name}</h1>

      <img
        src={product.image}
        alt={product.name}
        className="details-image"
      />

<h2>₹{product.price}</h2>

<p>
  High quality product available at MiniMart.
</p>

<div className="btn-group">

  <button
    onClick={() => addToCart(product)}
  >
    Add To Cart
  </button>

  <button
    onClick={() => alert("Order Successful ✅")}
  >
    Buy Now
  </button>

</div>

</div>

  )
}

  function About() {
  return (
    <div className="page">

      <h1>About MiniMart</h1>

      <p>
        MiniMart is a trusted online shopping platform
        that provides quality products at affordable prices.
      </p>

      <br />

      <h2>Our Mission</h2>

      <p>
        To make online shopping simple, fast,
        and accessible for everyone.
      </p>

      <br />

      <h2>Customer Support</h2>

      <p>📧 support@minimart.com</p>
      <p>📞 +91 98765 43210</p>
      <p>🕒 9 AM - 8 PM</p>

      <br />

      <h2>Address</h2>

      <p>
        MiniMart Pvt Ltd,
        Chennai,
        Tamil Nadu,
        India.
      </p>

      <br />

      <h2>Trending Products 🔥</h2>

      <ul>
        <p>iPhone 15</p>
        <p>HP Laptop</p>
        <p>Boat Headset</p>
        <p>Sports Shoes</p>
      </ul>

      <br />


    </div>
  )
}
function Cart() {
  return (
    <div className="page">
      <h1>Cart</h1>

      {cart.length === 0 ? (
        <div>
          <h2>🛒 Cart is Empty</h2>
          <p>Add some products to continue shopping.</p>
        </div>
      ) : (
        <>
          <div className="container">
            {cart.map((item) => (
              <div className="card" key={item.id}>
                <img
                  src={item.image}
                  alt={item.name}
                />

                <h2>{item.name}</h2>

                <h3 className="price">
                  ₹{item.price}
                </h3>

                <h4>Quantity: {item.qty || 1}</h4>

                <div className="qty-box">
                  <button
                    onClick={() => decreaseQty(item.id)}
                  >
                    -
                  </button>

                  <span>{item.qty}</span>

                  <button
                    onClick={() => increaseQty(item.id)}
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={() => removeFromCart(item.id)}
                >
                  Remove
                </button>
              </div>
            ))}
          </div>

          <button
            className="buy-cart-btn"
            onClick={() => {
              alert("Order Successful ✅")
              setCart([])
            }}
          >
            Confirm Order
          </button>

          <button
            onClick={() => setCart([])}
          >
            Clear Cart
          </button>

          <h2>Total Price: ₹{totalPrice}</h2>
        </>
      )}
    </div>
  )
}
  return (
    <BrowserRouter>

      <nav className="navbar">
        <h1 className="logo">MINIMART</h1>
        <input
  type="text"
  placeholder="Search products..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
/>

        <ul>
          <li><Link to="/">Home</Link></li>
          <li><Link to="/products">Products</Link></li>
          <li><Link to="/about">About</Link></li>
          <li>
  <Link to="/cart">
    Cart ({cart.length})
  </Link>
</li>
        </ul>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/about" element={<About />} />
        <Route path="/cart" element={<Cart />} />
        <Route
  path="/product/:id"
  element={<ProductDetails />}
/>
      </Routes>

      <footer className="footer">
  <p> MiniMart | Customer Care: +91 98765 43210</p>
</footer>

    </BrowserRouter>
  )
}

export default App




