import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Link } from "react-router-dom"

function Dashboard() {
  const navigate = useNavigate()
  const user = JSON.parse(localStorage.getItem('user') || 'null')
  console.log("USER =", user)
  const token = localStorage.getItem('token')

  const [products, setProducts] = useState([])
  const [deleteQuantity, setDeleteQuantity] = useState({})

  const [form, setForm] = useState({
    name: '',
    price: '',
    quantity: '',
  })
    const logout = () => {

  localStorage.removeItem('token')
  localStorage.removeItem('user')
  localStorage.removeItem('userId')

  navigate('/login')
}
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  // ================= GET PRODUCTS =================
  useEffect(() => {
    console.log(
  `http://localhost:3000/api/products/seller?userId=${user._id}`
)
  fetch(`http://localhost:3000/api/products/seller?userId=${user._id}`)
    .then(res => res.json())
    .then(data => {
      console.log("DATA =", data)

      setProducts(data.products || [])
    })
    .catch(err => console.log(err))
}, [])
  // ================= HANDLE INPUT =================
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    })
  }

  // ================= ADD PRODUCT =================
  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setSuccess('')

    try {
      const response = await fetch(
        'http://localhost:3000/api/products',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            ...form,
            userId: user._id // ✅ IMPORTANT FIX
          })
        }
      )

      const data = await response.json()

      if (!response.ok) {
        setError(data.message)
        return
      }

      setProducts(prev => [...prev, data.product])

      setForm({
        name: '',
        price: '',
        quantity: '',
      })

      setSuccess('Product added')

    } catch (err) {
      console.log(err)
      setError('Server error')
    }
  }

  // ================= DELETE PRODUCT =================
const deleteProduct = async (id) => {

  try {

    const quantity =
      Number(deleteQuantity[id]) || 1

    console.log(quantity)

    const response = await fetch(
      `http://localhost:3000/api/products/${id}`,
      {
        method: 'DELETE',

        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },

        body: JSON.stringify({
          quantity
        })

      }
    )

    const data = await response.json()

    if (!response.ok) {
      setError(data.message)
      return
    }

    setProducts(prev =>
      prev.map(product => {

        if (product._id === id) {

          const newQty =
            product.quantity - quantity

          if (newQty <= 0) {
            return null
          }

          return {
            ...product,
            quantity: newQty
          }

        }

        return product

      }).filter(Boolean)
    )

  } catch (err) {

    console.log(err)
    setError('Server error')

  }

}

  // ================= UI =================
  return (
  <div style={{
    minHeight: "100vh",
    background: "linear-gradient(135deg,#0f172a,#1e293b)",
    color: "white",
    fontFamily: "Arial, sans-serif",
    padding: "30px"
  }}>

    {/* ================= HEADER ================= */}
    <div style={{
      maxWidth: "1100px",
      margin: "0 auto",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "25px",
      padding: "15px 20px",
      background: "rgba(255,255,255,0.05)",
      borderRadius: "15px",
      backdropFilter: "blur(10px)"
    }}>

      <div>
        <h1 style={{ margin: 0 }}>Dashboard</h1>
        <p style={{ margin: 0, color: "#cbd5e1" }}>
          Welcome{user?.name ? `, ${user.name}` : ''}
        </p>
      </div>

      <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>

        <Link
          to="/seller-orders"
          style={{
            padding: "10px 15px",
            borderRadius: "8px",
            background: "#10b981",
            color: "white",
            textDecoration: "none",
            fontWeight: "bold"
          }}
        >
          Commandes reçues
        </Link>

        <button
          onClick={logout}
          style={{
            padding: "10px 15px",
            borderRadius: "8px",
            background: "#ef4444",
            color: "white",
            border: "none",
            cursor: "pointer"
          }}
        >
          Logout
        </button>

      </div>
    </div>

    {/* ================= MAIN GRID ================= */}
    <div style={{
      maxWidth: "1100px",
      margin: "0 auto",
      display: "grid",
      gridTemplateColumns: "1fr 1fr",
      gap: "20px"
    }}>

      {/* ================= FORM CARD ================= */}
      <form
        onSubmit={handleSubmit}
        style={{
          padding: "25px",
          borderRadius: "18px",
          background: "rgba(255,255,255,0.08)",
          backdropFilter: "blur(12px)",
          boxShadow: "0 8px 25px rgba(0,0,0,0.25)",
          display: "flex",
          flexDirection: "column",
          gap: "12px"
        }}
      >

        <h2 style={{ marginBottom: "10px" }}>Add Product</h2>

        <input
          type="text"
          name="name"
          placeholder="Product name"
          value={form.name}
          onChange={handleChange}
          style={inputStyle}
        />

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={form.price}
          onChange={handleChange}
          style={inputStyle}
        />

        <input
          type="number"
          name="quantity"
          placeholder="Quantity"
          value={form.quantity}
          onChange={handleChange}
          style={inputStyle}
        />

        {error && <p style={{ color: "#f87171" }}>{error}</p>}
        {success && <p style={{ color: "#4ade80" }}>{success}</p>}

        <button
          type="submit"
          style={{
            padding: "12px",
            borderRadius: "10px",
            border: "none",
            background: "#3b82f6",
            color: "white",
            fontWeight: "bold",
            cursor: "pointer"
          }}
        >
          Add Product
        </button>

      </form>

      {/* ================= PRODUCTS CARD ================= */}
      <div style={{
        padding: "25px",
        borderRadius: "18px",
        background: "rgba(255,255,255,0.08)",
        backdropFilter: "blur(12px)",
        boxShadow: "0 8px 25px rgba(0,0,0,0.25)"
      }}>

        <h2>My Products</h2>

        {products.length === 0 ? (
          <p style={{ color: "#cbd5e1" }}>No products yet</p>
        ) : (
          products.map(product => (
            <div
              key={product._id}
              style={{
                padding: "12px",
                marginBottom: "10px",
                borderRadius: "10px",
                background: "rgba(255,255,255,0.1)"
              }}
            >

              <strong>{product.name}</strong>

              <p style={{ margin: "5px 0", color: "#cbd5e1" }}>
                Price: {product.price} | Qty: {product.quantity}
              </p>

              <input
                type="number"
                min="1"
                value={deleteQuantity[product._id] || 1}
                onChange={(e) =>
                  setDeleteQuantity({
                    ...deleteQuantity,
                    [product._id]: Number(e.target.value)
                  })
                }
                style={{
                  padding: "6px",
                  width: "60px",
                  marginRight: "10px",
                  borderRadius: "6px",
                  border: "none"
                }}
              />

              <button
                onClick={() => deleteProduct(product._id)}
                style={{
                  padding: "6px 10px",
                  borderRadius: "6px",
                  border: "none",
                  background: "#ef4444",
                  color: "white",
                  cursor: "pointer"
                }}
              >
                Delete
              </button>

            </div>
          ))
        )}

      </div>

    </div>
  </div>
)
}

const inputStyle = {
  padding: '14px',
  borderRadius: '10px',
  border: 'none',
  outline: 'none',
}

export default Dashboard