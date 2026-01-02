


import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router";
import { toast } from "react-toastify";
import * as z from "zod";
import "./Login.css";

let userSchema = z.object({
    username: z.string().min(3, "Username must be at least 3 characters").max(10, "Username must be at most 10 characters"),
    password: z.string().min(6, "Password must be at least 6 characters")
})

const Login = () => {
    let [user, setUser] = useState({ username: "", password: "" })
    let [errors, setErrors] = useState({})
    let navigate = useNavigate()

    const handlechange = (e) => {
        setUser({ ...user, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        let result = userSchema.safeParse(user)
        if (!result.success) {
            let newErrors = {}
            result.error.issues.forEach(err => newErrors[err.path[0]] = err.message)
            setErrors(() => newErrors)
            return;
        }
        setErrors({})
        try {
            let response = await axios.post('https://dummyjson.com/auth/login', user, { credentials: 'include' })
            localStorage.setItem("token", response.data.accessToken)
            console.log(response);

            setUser({ username: "", password: "" })
            toast.success("Login success")
            setTimeout(() => {
                navigate("/")
            }, 8000)
        } catch (err) {
            console.log(err);
            toast.error("Login Failed")
        }
    }

    return (
        <div className="login-page">
            <div className="login-container">
                <h1 className="login-title">Login Form</h1>
                <form onSubmit={handleSubmit} className="login-form">
                    <div className="mb-3">
                        <label htmlFor="username" className="form-label">
                            Username :
                        </label>
                        <input
                            type="text"
                            className="form-control"
                            id="username"
                            value={user.username}
                            onChange={handlechange}
                            name="username"
                            placeholder="Enter your username"
                        />
                        {errors && errors.username && <p><small className="text-danger">{errors.username}</small></p>}
                    </div>
                    
                    <div className="mb-3">
                        <label htmlFor="password" className="form-label">
                            Password :
                        </label>
                        <input
                            type="password"
                            className="form-control"
                            id="password"
                            value={user.password}
                            onChange={handlechange}
                            name="password"
                            placeholder="Enter your password"
                        />
                        {errors && errors.password && <p><small className="text-danger">{errors.password}</small></p>}
                    </div>

                    <button type="submit" className="btn btn-primary">
                        Submit
                    </button>
                </form>
            </div>
        </div>
    );
};

export default Login;
