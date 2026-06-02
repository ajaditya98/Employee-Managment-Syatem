import { useState, useEffect, useRef } from "react";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";
import AuthAPI from "../services/authAPI";
import { useDepartments } from "../context/DepartmentContext";
import "./Login.css"; // Reuse login animations and styles

function EmployeeRegister() {
  const navigate = useNavigate();
  const canvasContainerRef = useRef(null);
  const { departments, loading: loadingDepts } = useDepartments();

  const [formData, setFormData] = useState({
    employeeId: "",
    name: "",
    email: "",
    password: "",
    mobile: "",
    department: "",
    designation: "",
    joiningDate: new Date().toISOString().split('T')[0],
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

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

      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
      camera.position.z = 5;

      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

      if (canvasContainerRef.current) {
        canvasContainerRef.current.innerHTML = "";
        canvasContainerRef.current.appendChild(renderer.domElement);
      }

      const geometry = new THREE.TorusKnotGeometry(1.2, 0.35, 120, 16);
      const material = new THREE.MeshBasicMaterial({
        color: 0x6366f1, // Indigo-500
        wireframe: true,
      });
      torusKnot = new THREE.Mesh(geometry, material);
      scene.add(torusKnot);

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

      const animate = () => {
        animationFrameId = requestAnimationFrame(animate);

        if (torusKnot) {
          torusKnot.rotation.x += 0.003;
          torusKnot.rotation.y += 0.004;

          const targetX = mouseX * 0.8;
          const targetY = -mouseY * 0.8;
          torusKnot.rotation.x += (targetY - torusKnot.rotation.x) * 0.05;
          torusKnot.rotation.y += (targetX - torusKnot.rotation.y) * 0.05;
        }

        if (starField) {
          starField.rotation.y += 0.0008;
          starField.rotation.x += (mouseY * 0.1 - starField.rotation.x) * 0.05;
          starField.rotation.y += (mouseX * 0.1 - starField.rotation.y) * 0.05;
        }

        renderer.render(scene, camera);
      };

      animate();

      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("resize", handleResize);
    };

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

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);

      if (renderer) renderer.dispose();
      if (scene) scene.clear();
    };
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    if (errors[e.target.name]) {
      setErrors((prev) => ({ ...prev, [e.target.name]: "" }));
    }
  };

  const validateForm = () => {
    const tempErrors = {};
    if (!formData.employeeId.trim()) tempErrors.employeeId = "Employee ID is required";
    if (!formData.name.trim()) tempErrors.name = "Name is required";
    if (!formData.email.trim()) tempErrors.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) tempErrors.email = "Invalid email format";
    
    if (!formData.password) tempErrors.password = "Password is required";
    else if (formData.password.length < 6) tempErrors.password = "Password must be at least 6 characters";

    if (!formData.mobile.trim()) tempErrors.mobile = "Mobile number is required";
    else if (!/^\d{10}$/.test(formData.mobile.trim())) tempErrors.mobile = "Mobile number must be 10 digits";

    if (!formData.department) tempErrors.department = "Department selection is required";

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      const response = await AuthAPI.register(formData);
      toast.success(response.message || "Registration successful! Waiting for approval.");
      navigate("/");
    } catch (err) {
      toast.error(err.message || "Registration failed");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="login-page">
      <div ref={canvasContainerRef} className="three-canvas-container"></div>
      <div className="bg-blob bg-blob-1"></div>
      <div className="bg-blob bg-blob-2"></div>
      <div className="bg-blob bg-blob-3"></div>

      <div className="login-card" style={{ maxWidth: "520px", padding: "2.5rem 2rem" }}>
        <div className="login-header" style={{ marginBottom: "1.5rem" }}>
          <h1>Employee Registration</h1>
          <p className="login-subtitle">Submit details to request access to portal</p>
        </div>

        <form className="login-form" onSubmit={handleSubmit} style={{ gap: "1rem" }}>
          <div className="input-group-wrapper">
            <div className={`input-group ${errors.employeeId ? "input-group-error" : ""}`}>
              <input
                type="text"
                name="employeeId"
                placeholder="Employee ID (e.g. EMP101)"
                value={formData.employeeId}
                onChange={handleChange}
                required
              />
            </div>
            {errors.employeeId && <p className="input-error-msg">{errors.employeeId}</p>}
          </div>

          <div className="input-group-wrapper">
            <div className={`input-group ${errors.name ? "input-group-error" : ""}`}>
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                required
              />
            </div>
            {errors.name && <p className="input-error-msg">{errors.name}</p>}
          </div>

          <div className="input-group-wrapper">
            <div className={`input-group ${errors.email ? "input-group-error" : ""}`}>
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            {errors.email && <p className="input-error-msg">{errors.email}</p>}
          </div>

          <div className="input-group-wrapper">
            <div className={`input-group ${errors.password ? "input-group-error" : ""}`}>
              <input
                type="password"
                name="password"
                placeholder="Password (Min 6 chars)"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>
            {errors.password && <p className="input-error-msg">{errors.password}</p>}
          </div>

          <div className="input-group-wrapper">
            <div className={`input-group ${errors.mobile ? "input-group-error" : ""}`}>
              <input
                type="text"
                name="mobile"
                placeholder="10-Digit Mobile Number"
                value={formData.mobile}
                onChange={handleChange}
                required
              />
            </div>
            {errors.mobile && <p className="input-error-msg">{errors.mobile}</p>}
          </div>

          <div className="input-group-wrapper">
            <div className={`input-group ${errors.department ? "input-group-error" : ""}`} style={{ padding: "0 0.5rem" }}>
              <select
                name="department"
                value={formData.department}
                onChange={handleChange}
                disabled={loadingDepts}
                style={{
                  background: "transparent",
                  border: "none",
                  color: "#f8fafc",
                  outline: "none",
                  width: "100%",
                  padding: "0.875rem 0.5rem",
                  fontSize: "0.95rem"
                }}
                required
              >
                <option value="" style={{ background: "#0f172a", color: "#64748b" }}>Select Department</option>
                {departments.map((dept) => (
                  <option
                    key={dept.id}
                    value={dept.department_name}
                    style={{ background: "#0f172a", color: "#f8fafc" }}
                  >
                    {dept.department_name}
                  </option>
                ))}
              </select>
            </div>
            {errors.department && <p className="input-error-msg">{errors.department}</p>}
          </div>

          <div className="input-group-wrapper">
            <div className="input-group">
              <input
                type="text"
                name="designation"
                placeholder="Designation (Optional, e.g. Software Developer)"
                value={formData.designation}
                onChange={handleChange}
              />
            </div>
          </div>

          <button type="submit" className="login-btn-submit" disabled={isSubmitting}>
            {isSubmitting ? "Registering..." : "Submit Request"}
          </button>
        </form>

        <div className="register-link-container" style={{ marginTop: "1rem" }}>
          <span>Already registered?</span>
          <Link to="/" className="register-link">Log in</Link>
        </div>
      </div>
    </div>
  );
}

export default EmployeeRegister;
