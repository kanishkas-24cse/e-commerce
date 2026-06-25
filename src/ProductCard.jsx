// import { Link } from 'react-router-dom'
// import React, { useState } from 'react'
// function ProductCard({ product, cart, addToCart }) {
//   const [boughtItems, setBoughtItems] = useState([])
//   return (
//     <div className="container">

//       {product.map((item) => (

//         <div className="card" key={item.id}>

//           <Link to={`/product/${item.id}`}>

//   <img
//     src={item.image}
//     alt={item.name}
//   />

// </Link>
//           <h2>{item.name}</h2>

//           <h3 className="price">₹{item.price}</h3>

//           <div className="btn-group">

//             {/* <button
//   onClick={() => alert("Order Successful ✅")} */}
// {/* > */}
// {/* 
//   Buy Now
// </button> */}

//             <button
//   className={
//     cart.some(p => p.id === item.id)
//       ? "success-btn"
//       : ""
//   }
//   onClick={() => addToCart(item)}
// >
//               {
//                 cart.some(p => p.id === item.id)
//                   ? "Added ✓"
//                   : "Add To Cart"
//               }
//             </button>

//           </div>

//         </div>

//       ))}

//     </div>
//   )
// }

// export default ProductCard

// import React from 'react'
// import { Link } from 'react-router-dom'

// function ProductCard({ product, addToCart }) {
//   return (
//   <div className="product-container">
//     <div className="product-card">
//       <img src="..." />
//       <h3>Product</h3>
//       <p>Price</p>
//     </div>
//   </div>
// );
//     <div className="container">

//       {product.map((item) => (

//         <div className="card" key={item.id}>

//           <Link to={`/product/${item.id}`}>
//             <img
//               src={item.image}
//               alt={item.name}
//             />
//           </Link>

//           <h2>{item.name}</h2>

//           <h3 className="price">₹{item.price}</h3>

//           <div className="btn-group">

            

//             <button
//               onClick={() => addToCart(item)}
//             >
//               Add To Cart
//             </button>

//           </div>

//         </div>

//       ))}

//     </div>
//   )
// }

// export default ProductCard


import React from 'react'
import { Link } from 'react-router-dom'

function ProductCard({ product, addToCart }) {
  return (
    <div className="container">

      {product.map((item) => (

        <div className="card" key={item.id}>

          <Link to={`/product/${item.id}`}>
            <img
              src={item.image}
              alt={item.name}
            />
          </Link>

          <h2>{item.name}</h2>

          <h3 className="price">₹{item.price}</h3>

          <div className="btn-group">

            

            <button
              onClick={() => addToCart(item)}
            >
              Add To Cart
            </button>

          </div>

        </div>

      ))}				

    </div>
  )
}

export default ProductCard