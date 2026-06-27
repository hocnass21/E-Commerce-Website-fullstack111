import { useState } from "react"
import { useNavigate } from "react-router-dom"

function Register() {

  const navigate = useNavigate()

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
  })

  const [message, setMessage] = useState("")
  const [error, setError] = useState("")

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      const response = await fetch(
        'http://localhost:3000/api/auth/register',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(form),
        }
      )

      const data = await response.json()

      console.log(data)

      if (!response.ok) {
        setError(data.message)
        setMessage("")
        return
      }

      // ✅ SUCCESS
      setMessage("🎉 Inscription réussie !")
      setError("")

      // (optionnel) vider form
      setForm({
        name: '',
        email: '',
        password: '',
      })

      // (optionnel) redirect login
      setTimeout(() => {
        navigate("/login")
      }, 1500)

    } catch (err) {
      console.log(err)
      setError("Server error")
    }
  }

return (
  <div style={{
    minHeight: "100vh",
    background: "linear-gradient(135deg,#0f172a,#1e293b)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    fontFamily: "Arial",
    color: "white"
  }}>

    {/* ================= CARD ================= */}
    <form
      onSubmit={handleSubmit}
      style={{
        width: "360px",
        padding: "30px",
        borderRadius: "18px",
        background: "rgba(255,255,255,0.08)",
        backdropFilter: "blur(12px)",
        boxShadow: "0 8px 25px rgba(0,0,0,0.25)",
        display: "flex",
        flexDirection: "column",
        gap: "12px"
      }}
    >

      {/* ================= TITLE ================= */}
      <h2 style={{
        textAlign: "center",
        marginBottom: "10px"
      }}>
        Create Account 🚀
      </h2>

      <p style={{
        textAlign: "center",
        color: "#cbd5e1",
        marginTop: "-5px"
      }}>
        Join us and start selling/buying
      </p>

      {/* ================= INPUTS ================= */}
      <input
        type="text"
        name="name"
        placeholder="Name"
        value={form.name}
        onChange={handleChange}
        style={inputStyle}
      />

      <input
        type="email"
        name="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
        style={inputStyle}
      />

      <input
        type="password"
        name="password"
        placeholder="Password"
        value={form.password}
        onChange={handleChange}
        style={inputStyle}
      />

      {/* ================= MESSAGES ================= */}
      {message && (
        <p style={{
          color: "#4ade80",
          textAlign: "center",
          fontSize: "14px"
        }}>
          {message}
        </p>
      )}

      {error && (
        <p style={{
          color: "#f87171",
          textAlign: "center",
          fontSize: "14px"
        }}>
          {error}
        </p>
      )}

      {/* ================= BUTTON ================= */}
      <button
        type="submit"
        style={{
          padding: "12px",
          borderRadius: "10px",
          border: "none",
          background: "#3b82f6",
          color: "white",
          fontWeight: "bold",
          cursor: "pointer",
          fontSize: "15px",
          marginTop: "5px"
        }}
      >
        Register
      </button>

    </form>

  </div>
)}
const inputStyle = {
  width: "100%",
  padding: "12px",
  marginBottom: "10px",
  borderRadius: "10px",
  border: "none",
  outline: "none"
}
export default Register