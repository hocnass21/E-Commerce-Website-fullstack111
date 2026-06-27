import { useEffect, useState } from "react"

function Shop() {

  const [products, setProducts] = useState([])

  // 📦 récupérer produits
  useEffect(() => {

  fetch("http://localhost:3000/api/products/shop")
    .then(res => res.json())
    .then(data => {

      setProducts(data.products || [])

    })
    .catch(err => console.log(err))

}, [])
  // 🛒 ajouter panier
  const addToCart = (product) => {

    let cart =
      JSON.parse(localStorage.getItem("cart")) || []

    const existingProduct = cart.find(
      item => item._id === product._id
    )

    if (existingProduct) {

      existingProduct.quantity += 1

    } else {

      cart.push({
        ...product,
        quantity: 1
      })

    }

    localStorage.setItem(
      "cart",
      JSON.stringify(cart)
    )

    alert("Produit ajouté au panier")

  }

  return (
  <div style={{
    minHeight: "100vh",
    background: "linear-gradient(135deg,#0f172a,#1e293b)",
    color: "white",
    fontFamily: "Arial",
    padding: "30px"
  }}>

    {/* ================= HEADER ================= */}
    <div style={{
      maxWidth: "1100px",
      margin: "0 auto 30px auto",
      padding: "20px",
      background: "rgba(255,255,255,0.05)",
      borderRadius: "15px",
      backdropFilter: "blur(10px)"
    }}>
      <h1 style={{ margin: 0 }}>🛍️ Shop</h1>
      <p style={{ color: "#cbd5e1" }}>
        Discover products and add them to your cart
      </p>
    </div>

    {/* ================= PRODUCTS GRID ================= */}
    <div style={{
      maxWidth: "1100px",
      margin: "0 auto",
      display: "grid",
      gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
      gap: "20px"
    }}>

      {
        products.map(product => (

          <div
            key={product._id}
            style={{
              background: "rgba(255,255,255,0.08)",
              borderRadius: "18px",
              padding: "20px",
              backdropFilter: "blur(12px)",
              boxShadow: "0 8px 25px rgba(0,0,0,0.25)",
              transition: "0.3s",
            }}
          >

            {/* ================= PRODUCT TITLE ================= */}
            <h2 style={{
              marginBottom: "10px",
              fontSize: "18px"
            }}>
              {product.name}
            </h2>

            {/* ================= PRICE ================= */}
            <p style={{
              fontSize: "16px",
              color: "#93c5fd",
              margin: "5px 0"
            }}>
              💰 {product.price} DA
            </p>

            {/* ================= STOCK ================= */}
            <p style={{
              fontSize: "14px",
              color: "#cbd5e1",
              marginBottom: "15px"
            }}>
              📦 Stock: {product.quantity}
            </p>

            {/* ================= BUTTON ================= */}
            <button
              onClick={() => addToCart(product)}
              style={{
                width: "100%",
                padding: "10px",
                borderRadius: "10px",
                border: "none",
                background: "#3b82f6",
                color: "white",
                fontWeight: "bold",
                cursor: "pointer"
              }}
            >
              Ajouter au panier
            </button>

          </div>

        ))
      }

    </div>

  </div>
)

}

export default Shop