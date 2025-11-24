import { useState } from "react";
import API_BASE_URL from "./apiConfig";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function AuthService() {
  const [isLoading, setLoading] = useState(false);
  const [response, setResponse] = useState(null);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const login = async (email, password) => {
    setLoading(true);
    setError(null);
    setResponse(null);

    try {
      const res = await axios.post(`${API_BASE_URL}/auth-service/auth/signin`, {
        email,
        password
      });

      console.log("signin response:", res.data);

      if (res.data?.response?.token) {
        setResponse(true);
        setError(null);
        // store user info / token
        localStorage.setItem("user", JSON.stringify(res.data.response));
        return res.data;
      } else {
        // unexpected successful response without token
        setResponse(null);
        setError(res.data?.message || "Login failed: no token returned.");
        return null;
      }
    } catch (err) {
      console.error("Login error:", {
        message: err.message,
        status: err.response?.status,
        data: err.response?.data
      });

      if (err.response?.status === 401) {
        setError("Invalid email or password!");
      } else if (err.response?.status === 503) {
        setError("Authentication service is temporarily unavailable. Try again later.");
      } else {
        setError(err.response?.data?.message || err.message || "Unable to perform login now. Try again later!");
      }
      setResponse(null);
      return null;
    } finally {
      setLoading(false);
    }
  };

  const save = async (username, email, password) => {
    setLoading(true);
    setError(null);
    setResponse(null);

    try {
      const res = await axios.post(`${API_BASE_URL}/auth-service/auth/signup`, {
        username,
        email,
        password
      });

      console.log("signup response:", res.data);

      if (res.data?.success) {
        setResponse(true);
        setError(null);
        navigate(`/auth/userRegistrationVerfication/${email}`);
        return res.data;
      } else {
        setResponse(null);
        setError(res.data?.message || "Registration failed.");
        return null;
      }
    } catch (err) {
      console.error("Signup error:", err.response?.data || err.message);
      setResponse(null);
      setError(err.response?.data?.message || "Unable to register now. Try again later!");
      return null;
    } finally {
      setLoading(false);
    }
  };

  const verifyRegistration = async (verificationCode) => {
    setLoading(true);
    setError(null);
    setResponse(null);

    try {
      const res = await axios.get(`${API_BASE_URL}/auth-service/auth/signup/verify`, {
        params: { code: verificationCode }
      });

      console.log("verify response:", res.data);

      if (res.data?.success) {
        setResponse(true);
        setError(null);
        navigate(`/auth/success-registration`);
        return res.data;
      } else {
        setResponse(null);
        setError(res.data?.message || "Verification failed.");
        return null;
      }
    } catch (err) {
      console.error("Verify error:", err.response?.data || err.message);
      setResponse(null);
      setError(err.response?.data?.message || "Unable to verify now. Try again later!");
      return null;
    } finally {
      setLoading(false);
    }
  };

  const resendVerificationCode = async (email) => {
    setError(null);
    setResponse(null);

    try {
      const res = await axios.get(`${API_BASE_URL}/auth-service/auth/signup/resend`, {
        params: { email }
      });

      console.log("resend response:", res.data);

      if (res.data?.success) {
        setResponse(true);
        setError(null);
        return res.data;
      } else {
        setResponse(null);
        setError(res.data?.message || "Unable to resend verification code.");
        return null;
      }
    } catch (err) {
      console.error("Resend error:", err.response?.data || err.message);
      setResponse(null);
      setError(err.response?.data?.message || "Unable to resend code now. Try again later!");
      return null;
    }
  };

  return {
    login,
    save,
    verifyRegistration,
    resendVerificationCode,
    isLoading,
    response,
    error
  };
}

export default AuthService;