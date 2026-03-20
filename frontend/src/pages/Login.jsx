import React, { useContext, useState, useEffect } from "react";
import { AppContext } from "../context/AppContext";
import axios from "axios";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const { backendUrl, token, setToken } = useContext(AppContext);
  const navigate = useNavigate();

  // Sign Up / Login toggle
  const [state, setState] = useState("Sign Up");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    try {
      // ---------------- SIGN UP ----------------
      if (state === "Sign Up") {
        const { data } = await axios.post(
          `${backendUrl}/api/user/register`,
          { name, email, password }
        );

        if (data.success) {
          toast.success("Account created successfully, please login");

          // ✅ IMPORTANT: signup me token set NAHI karna
          setState("Login");
          setName("");
          setEmail("");
          setPassword("");
        } else {
          toast.error(data.message);
        }
      }

      // ---------------- LOGIN ----------------
      else {
        const { data } = await axios.post(
          `${backendUrl}/api/user/login`,
          { email, password }
        );

        if (data.success) {
          localStorage.setItem("token", data.token);
          setToken(data.token);
          toast.success("Login successful");
        } else {
          toast.error(data.message);
        }
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  // ✅ LOGIN ke baad hi redirect
  useEffect(() => {
    if (token) {
      navigate("/");
    }
  }, [token, navigate]);

  return (
    <form className="login_section" onSubmit={onSubmitHandler}>
      <div className="card_login">
        <p className="login_text">
          {state === "Sign Up" ? "Create Account" : "Login"}
        </p>

        <p>
          Please {state === "Sign Up" ? "sign up" : "log in"} to book appointment
        </p>

        {/* Full Name only for Sign Up */}
        {state === "Sign Up" && (
          <div className="login_width">
            <p>Full Name</p>
            <input
              className="input-login"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
        )}

        <div className="w-full">
          <p>Email</p>
          <input
            className="input-login"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="w-full">
          <p>Password</p>
          <input
            className="input-login"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="button_login">
          {state === "Sign Up" ? "Create Account" : "Login"}
        </button>

        {/* Toggle text */}
        {state === "Sign Up" ? (
          <p>
            Already have an account?{" "}
            <button
              type="button"
              className="link_login"
              onClick={() => setState("Login")}
            >
              Login here
            </button>
          </p>
        ) : (
          <p>
            Create new account?{" "}
            <button
              type="button"
              className="link_login"
              onClick={() => setState("Sign Up")}
            >
              Click here
            </button>
          </p>
        )}
      </div>
    </form>
  );
};

export default Login;
