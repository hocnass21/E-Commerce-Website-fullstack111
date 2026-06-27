import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Login() {

  const navigate = useNavigate()

  const [form, setForm] = useState({
    email: '',
    password: '',
  })

  const [error, setError] = useState('')

  // changer inputs
  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value,
    })
  }

  // submit login
  const handleSubmit = async (e) => {

    e.preventDefault()

    try {

      console.log('FORM:', form)

      const response = await fetch(
  'http://localhost:3000/api/auth/login',
  
  {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(form),
  }
)
      console.log(
        'STATUS:',
        response.status
      )

      const data = await response.json()

      console.log('DATA:', data)

      // erreur login
      if (!response.ok) {

        setError(data.message)

        return
      }

      // sauvegarder token
      localStorage.setItem(
        'token',
        data.token
      )

      // sauvegarder user
      localStorage.setItem(
        'user',
        JSON.stringify(data.user)
      )

      localStorage.setItem(
     'userId',
     data.user._id
     )

      console.log('LOGIN SUCCESS')

      // redirect dashboard
      navigate('/dashboard')

    } catch (err) {

      console.log('ERROR:', err)

      setError('Server error')
    }
  }

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background:
          'linear-gradient(135deg,#0f172a,#1e293b)',
      }}
    >

      <form
        onSubmit={handleSubmit}
        style={{
          width: '350px',
          padding: '35px',
          borderRadius: '20px',
          background:
            'rgba(255,255,255,0.08)',
          backdropFilter: 'blur(12px)',
          display: 'flex',
          flexDirection: 'column',
          gap: '15px',
          boxShadow:
            '0 8px 25px rgba(0,0,0,0.25)',
        }}
      >

        <h1
          style={{
            color: 'white',
            textAlign: 'center',
          }}
        >
          Login
        </h1>

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          style={{
            padding: '14px',
            borderRadius: '10px',
            border: 'none',
            outline: 'none',
          }}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          style={{
            padding: '14px',
            borderRadius: '10px',
            border: 'none',
            outline: 'none',
          }}
        />

        {error && (
          <p
            style={{
              color: 'red',
              textAlign: 'center',
            }}
          >
            {error}
          </p>
        )}

        <button
          type="submit"
          style={{
            padding: '14px',
            border: 'none',
            borderRadius: '10px',
            background: '#3b82f6',
            color: 'white',
            fontWeight: 'bold',
            cursor: 'pointer',
            fontSize: '16px',
          }}
        >
          Login
        </button>

      </form>
    </div>
  )
}

export default Login