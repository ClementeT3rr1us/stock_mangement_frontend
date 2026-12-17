
import { useState } from 'react'
import backgroundImg from './assets/background_1.jpg'
import appLogo from './assets/logo.png'
import './App.css'

function App() {
  const [showPassword, setShowPassword] = useState(false)

  return (
    <div
      className="login-body"
      style={{ backgroundImage: `url(${backgroundImg})` }}
    >
      <div className="login-overlay"></div>

      <div className="login-layout">

        {/* Área visual */}
        <div className="login-left">
          <div className="vertical-divider"></div>
        </div>

        {/* Área do formulário */}
        <div className="login-right">
          <div className="login-card">

            <h1>
              <img src={appLogo} width={100} height={100}/>
            </h1>

            <form onSubmit={(e) => e.preventDefault()}>

              {/* Email */}
              <div className="form-group">
                <label htmlFor="email">Email</label>

                <div className="input-wrapper">
                  <span className="input-icon">✉</span>

                  <input
                    type="email"
                    id="email"
                    placeholder="Enter your Email"
                    required
                  />
                </div>
              </div>

              {/* Password */}
              <div className="form-group">
                <label htmlFor="password">Password</label>

                <div className="input-wrapper">
                  <span className="input-icon">♙</span>

                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="password"
                    placeholder="Enter your password"
                    required
                  />

                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label="Mostrar ou ocultar password"
                  >
                    {showPassword ? '◉' : '⊘'}
                  </button>
                </div>
              </div>

              <a href="#" className="forgot-password">
                Forgot password?
              </a>

              {/* Divider */}
              <div className="divider">
                <span></span>
                <p>Or continue with</p>
                <span></span>
              </div>

              {/* Google */}
              <button type="button" className="google-login">
                <span className="google-icon">G</span>
              </button>

              {/* Register */}
              <p className="register-text">
                Don't have an account?
                <a href="#"> Register here</a>
              </p>

              {/* Login button */}
              <button type="submit" className="login-button">
                Login
                <span>→</span>
              </button>

            </form>
          </div>
        </div>

      </div>
    </div>
  )
}

export default App
