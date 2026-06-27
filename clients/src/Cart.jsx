import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'

console.log("CART COMPONENT LOADED")

function Cart() {

  const [cart, setCart] = useState([])

  // 👤 infos client
  const [customerName, setCustomerName] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')

  const navigate = useNavigate()

  useEffect(() => {
    const savedCart =
      JSON.parse(localStorage.getItem('cart')) || []

    setCart(savedCart)
  }, [])

  // ================= CHECKOUT =================
  const checkout = async () => {

    try {

      if (cart.length === 0) {
        alert("Panier vide")
        return
      }

      const orderData = {
       // userId: localStorage.getItem("userId"), 
        customerName,
        phone,
        address,

        products: cart.map(item => ({
          productId: item._id,
          quantity: item.quantity
        }))
      }

      console.log("ORDER DATA:", orderData)

      const response = await fetch(
        "http://localhost:3000/api/orders",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(orderData)
        }
      )

      const data = await response.json()

      if (response.ok) {

        alert("Commande envoyée avec succès ✔")

        // vider panier
        localStorage.removeItem("cart")
        

        setCart([])

        // reset inputs
        setCustomerName('')
        setPhone('')
        setAddress('')

        // retour shop
        navigate('/shop')

      } else {
        alert(data.message)
      }

    } catch (err) {
      console.log(err)
      alert("Erreur serveur")
    }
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
      maxWidth: "1000px",
      margin: "0 auto 25px auto",
      padding: "20px",
      borderRadius: "15px",
      background: "rgba(255,255,255,0.05)",
      backdropFilter: "blur(10px)"
    }}>
      <h1 style={{ margin: 0 }}>🛒 Mon panier</h1>
      <p style={{ color: "#cbd5e1" }}>
        Vérifiez vos articles avant de confirmer
      </p>
    </div>

    {/* ================= MAIN GRID ================= */}
    <div style={{
      maxWidth: "1000px",
      margin: "0 auto",
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "20px"
    }}>

      {/* ================= FORM CLIENT ================= */}
      <div style={{
        padding: "25px",
        borderRadius: "18px",
        background: "rgba(255,255,255,0.08)",
        backdropFilter: "blur(12px)",
        boxShadow: "0 8px 25px rgba(0,0,0,0.25)"
      }}>

        <h2>👤 Informations client</h2>

        <input
          placeholder="Nom"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          style={inputStyle}
        />

        <input
          placeholder="Téléphone"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          style={inputStyle}
        />

        <input
          placeholder="Adresse"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          style={inputStyle}
        />

      </div>

      {/* ================= CART ITEMS ================= */}
      <div style={{
        padding: "25px",
        borderRadius: "18px",
        background: "rgba(255,255,255,0.08)",
        backdropFilter: "blur(12px)",
        boxShadow: "0 8px 25px rgba(0,0,0,0.25)"
      }}>

        <h2>🧾 Produits</h2>

        {cart.length === 0 ? (
          <p style={{ color: "#cbd5e1" }}>Panier vide</p>
        ) : (
          cart.map((item, index) => (
            <div key={index} style={{
              padding: "12px",
              marginBottom: "10px",
              borderRadius: "10px",
              background: "rgba(255,255,255,0.1)"
            }}>

              <h3 style={{ margin: "0 0 5px 0" }}>
                {item.name}
              </h3>

              <p style={{ margin: "5px 0", color: "#93c5fd" }}>
                💰 {item.price} DA
              </p>

              <p style={{ margin: 0, color: "#cbd5e1" }}>
                📦 Quantité: {item.quantity}
              </p>

            </div>
          ))
        )}

      </div>

    </div>

    {/* ================= BUTTON ================= */}
    <div style={{
      maxWidth: "1000px",
      margin: "30px auto 0 auto",
      textAlign: "center"
    }}>

      <button
        onClick={checkout}
        style={{
          padding: "14px 25px",
          borderRadius: "12px",
          border: "none",
          background: "#10b981",
          color: "white",
          fontWeight: "bold",
          fontSize: "16px",
          cursor: "pointer"
        }}
      >
        ✅ Confirmer la commande
      </button>

    </div>

  </div>
)
}
const inputStyle = {
  width: "100%",
  padding: "12px",
  marginBottom: "10px",
  borderRadius: "10px",
  border: "none",
  outline: "none"
}

export default Cart
