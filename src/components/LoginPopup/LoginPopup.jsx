import React, { useState } from 'react'
import './LoginPopup.css'

const LoginPopup = ({ setShowLogin }) => {

  const [currState, setCurrState] = useState("Sign Up")
  const [formData, setFormData] = useState({ name: "", email: "", password: "" })
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(false)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
    setError("")
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    try {
      // TODO: connect to your AuthContext login/register here
      console.log(currState, formData)
      setShowLogin(false)
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className='login-popup'>
      <form className="login-popup-container" onSubmit={handleSubmit}>

        {/* Title + Close */}
        <div className="login-popup-title">
          <h2>{currState}</h2>
          <span className="login-popup-close" onClick={() => setShowLogin(false)}>✕</span>
        </div>

        {/* Error */}
        {error && <p className="login-popup-error">⚠️ {error}</p>}

        {/* Fields */}
        <div className="login-popup-fields">
          {currState === "Sign Up" && (
            <input
              type="text"
              name="name"
              placeholder="Your full name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          )}
          <input
            type="email"
            name="email"
            placeholder="Email address"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>

        {/* Submit */}
        <button type="submit" disabled={loading}>
          {loading ? <span className="login-popup-spinner" /> : currState === "Sign Up" ? "Create Account" : "Sign In"}
        </button>

        {/* Terms (Sign Up only) */}
        {currState === "Sign Up" && (
          <div className="login-popup-condition">
            <input type="checkbox" required />
            <p>I agree to the <span>Terms of Use</span> & <span>Privacy Policy</span></p>
          </div>
        )}

        {/* Toggle Login / Sign Up */}
        <p className="login-popup-toggle">
          {currState === "Sign Up"
            ? <>Already have an account? <span onClick={() => setCurrState("Login")}>Login here</span></>
            : <>New to CampusKitchen? <span onClick={() => setCurrState("Sign Up")}>Create account</span></>
          }
        </p>

      </form>
    </div>
  )
}

export default LoginPopup