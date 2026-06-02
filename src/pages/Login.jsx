import { useState, useEffect, useRef } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import { validateLogin } from "../validations/loginValidation";
import useAuth from "../hooks/useAuth";
import AuthAPI from "../services/authAPI";
import "./Login.css";

function Login() {
  const navigate = useNavigate();
  const { loginUser, isAuthenticated, userRole, logoutUser } = useAuth();
  const canvasContainerRef = useRef(null);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      if (userRole === "admin") {
        navigate("/dashboard");
      } else if (userRole === "employee") {
        navigate("/employee-dashboard");
      } else {
        logoutUser();
      }
    }
  }, [isAuthenticated, userRole, navigate, logoutUser]);

  // Load Three.js and initialize the 3D scene
  useEffect(() => {
    let animationFrameId;
    let renderer, scene, camera;
    let torusKnot, starField;
    let mouseX = 0;
    let mouseY = 0;

    const handleMouseMove = (e) => {
      mouseX = (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2);
      mouseY = (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2);
    };

    const handleResize = () => {
      if (!camera || !renderer) return;
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    };

    const initThree = () => {
      const THREE = window.THREE;
      if (!THREE || !canvasContainerRef.current) return;

      // 1. Scene & Camera Setup
      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
      camera.position.z = 5;

      // 2. WebGL Renderer
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

      // Append canvas to container
      if (canvasContainerRef.current) {
        canvasContainerRef.current.innerHTML = "";
        canvasContainerRef.current.appendChild(renderer.domElement);
      }

      // 3. Glowing Torus Knot Geometry
      const geometry = new THREE.TorusKnotGeometry(1.2, 0.35, 120, 16);
      const material = new THREE.MeshBasicMaterial({
        color: 0x6366f1, // Indigo-500
        wireframe: true,
      });
      torusKnot = new THREE.Mesh(geometry, material);
      scene.add(torusKnot);

      // 4. Particle Constellation Background (Starfield)
      const starsGeometry = new THREE.BufferGeometry();
      const starsCount = 500;
      const positions = new Float32Array(starsCount * 3);

      for (let i = 0; i < starsCount * 3; i++) {
        positions[i] = (Math.random() - 0.5) * 15;
      }

      starsGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      const starsMaterial = new THREE.PointsMaterial({
        color: 0x10b981, // Emerald-500
        size: 0.04,
        transparent: true,
        opacity: 0.7,
      });
      starField = new THREE.Points(starsGeometry, starsMaterial);
      scene.add(starField);

      // 5. Animation Loop
      const animate = () => {
        animationFrameId = requestAnimationFrame(animate);

        // Rotation
        if (torusKnot) {
          torusKnot.rotation.x += 0.003;
          torusKnot.rotation.y += 0.004;

          // Parallax effect with mouse input
          const targetX = mouseX * 0.8;
          const targetY = -mouseY * 0.8;
          torusKnot.rotation.x += (targetY - torusKnot.rotation.x) * 0.05;
          torusKnot.rotation.y += (targetX - torusKnot.rotation.y) * 0.05;
        }

        if (starField) {
          starField.rotation.y += 0.0008;
          // Drifting parallax stars
          starField.rotation.x += (mouseY * 0.1 - starField.rotation.x) * 0.05;
          starField.rotation.y += (mouseX * 0.1 - starField.rotation.y) * 0.05;
        }

        renderer.render(scene, camera);
      };

      animate();

      // Register listeners
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("resize", handleResize);
    };

    // Dynamic Script Loader for CDN version of Three.js
    let script = document.querySelector('script[src*="three.min.js"]');
    if (!script) {
      script = document.createElement("script");
      script.src = "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";
      script.async = true;
      script.onload = initThree;
      document.body.appendChild(script);
    } else {
      if (window.THREE) {
        initThree();
      } else {
        script.addEventListener("load", initThree);
      }
    }

    // Cleanup resources on unmount
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);

      if (renderer) {
        renderer.dispose();
      }
      if (scene) {
        scene.clear();
      }
    };
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();

    const validationErrors = validateLogin(email, password);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await AuthAPI.login(email, password);
      loginUser(response.role, response.user);
      toast.success(response.message || "Login successful!");
      
      if (response.role === "admin") {
        navigate("/dashboard");
      } else if (response.role === "employee") {
        navigate("/employee-dashboard");
      }
    } catch (error) {
      toast.error(error.message || "Invalid Credentials! Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="login-page">
      {/* 3D WebGL Canvas Container */}
      <div ref={canvasContainerRef} className="three-canvas-container"></div>

      {/* Dynamic glowing background elements */}
      <div className="bg-blob bg-blob-1"></div>
      <div className="bg-blob bg-blob-2"></div>
      <div className="bg-blob bg-blob-3"></div>

      <div className="login-card">
        <div className="login-header">
          <div className="logo-icon">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect>
              <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
            </svg>
          </div>
          <h1>EMS Login Portal</h1>
          <p className="login-subtitle">Sign in to access your portal</p>
        </div>

        <form className="login-form" onSubmit={handleSubmit}>
          {/* Email input field */}
          <div className="input-group-wrapper">
            <div className={`input-group ${errors.email ? "input-group-error" : ""}`}>
              <span className="input-icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                  <polyline points="22,6 12,13 2,6"></polyline>
                </svg>
              </span>
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) {
                    setErrors((prev) => ({ ...prev, email: "" }));
                  }
                }}
                required
              />
            </div>
            {errors.email && <p className="input-error-msg">{errors.email}</p>}
          </div>

          {/* Password input field */}
          <div className="input-group-wrapper">
            <div className={`input-group ${errors.password ? "input-group-error" : ""}`}>
              <span className="input-icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                  <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                </svg>
              </span>
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (errors.password) {
                    setErrors((prev) => ({ ...prev, password: "" }));
                  }
                }}
                required
              />
              <button
                type="button"
                className="password-toggle"
                onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path>
                    <line x1="1" y1="1" x2="23" y2="23"></line>
                  </svg>
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                    <circle cx="12" cy="12" r="3"></circle>
                  </svg>
                )}
              </button>
            </div>
            {errors.password && <p className="input-error-msg">{errors.password}</p>}
          </div>

          <button type="submit" className="login-btn-submit" disabled={isSubmitting}>
            {isSubmitting ? "Accessing..." : "Access Dashboard"}
          </button>
        </form>

        <div className="register-link-container">
          <span>New Employee?</span>
          <Link to="/register" className="register-link">Register here</Link>
        </div>

        <div className="login-card-footer">
          <p>Protected by multi-layer security protocols.</p>
        </div>
      </div>
    </div>
  );
}

export default Login;