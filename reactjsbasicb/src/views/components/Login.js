import React, { useState, useEffect } from 'react';
import "./Login.scss";
import { Link, NavLink } from "react-router";
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import { loginUser } from '../../services/userServices';
const Login = (props) => {
    let navigate = useNavigate();
    let defaultObjValidInputs = {
        isValidValueLogin: true,
        isValidPassword: true,
    }
    const [objValidInputs, setObjValidInputs] = useState(defaultObjValidInputs);
    const [valueLogin, setValueLogin] = useState("");
    const [password, setPassword] = useState("");
    const handleCreateNewAccount = () => {
        // Push a new entry onto the history stack
        navigate('/register');
    }
    const handleLogin = async () => {
        setObjValidInputs(defaultObjValidInputs);
        if (!valueLogin) {
            setObjValidInputs({ ...defaultObjValidInputs, isValidValueLogin: false });
            toast.error('Please insert email or phone number');
            return;

        }
        if (!password) {
            setObjValidInputs({ ...defaultObjValidInputs, isValidPassword: false });
            toast.error('Please insert password');
            return;

        }
        const userData = {
            valueLogin: valueLogin,
            password: password
        };
        console.log(userData);
        let response = await loginUser(userData);
        console.log(">>> User Found log");
        if (response && response.data && +response.data.EC === 0) {
            //Success
            toast.success(response.data.EM);
            let user = {
                name: "Bob", age: 30, isAuthenticate: true,
                Token: "Fake Token"
            };
            sessionStorage.setItem("user", JSON.stringify(user));
            setTimeout(() => {
                navigate('/');
            }, 50);

        }
        else {
            toast.error(response.data.EM);
        }
    }
    const handlePressEnter = (event) => {
        console.log(event);
        if (event.key === 'Enter') {
            handleLogin();
        }
    }
    useEffect(() => {
        let retrievedUser = JSON.parse(sessionStorage.getItem("user"));
        if (retrievedUser !== null) navigate('/');
    }, []);
    return (
        <>
            <div className="login-container mt-3 ">
                <div className="container">
                    <div className="row">
                        <div className="content-left col-7 red">
                            left
                        </div>
                        <div className="content-rigt col-5 shadow green d-flex flex-column gap-3">
                            <form>
                                <h1 className="h3 mb-3 fw-normal">Please sign in</h1>
                                <div className="form-floating mb-3">
                                    <input type="email" className={objValidInputs.isValidValueLogin ? 'form-control' : 'form-control is-invalid'}
                                        value={valueLogin} onChange={(event) => setValueLogin(event.target.value)}
                                        id="floatingInput" placeholder="name@example.com"
                                    />
                                    <label for="floatingInput">Email address Or Phone Number</label>
                                </div>
                                <div className="form-floating mb-3">
                                    <input type="password" className={objValidInputs.isValidPassword ? 'form-control' : 'form-control is-invalid'}
                                        id="floatingPassword" placeholder="Password"
                                        value={password}
                                        onChange={(event) => setPassword(event.target.value)}
                                        onKeyDown={(event) => handlePressEnter(event)}
                                    />
                                    <label htmlFor="floatingPassword">Password</label>
                                </div>
                                <div className="form-check text-start my-3">
                                    <input className="form-check-input" type="checkbox" value="remember-me" id="checkDefault" />
                                    <label className="form-check-label" htmlFor="checkDefault">
                                        Remember me
                                    </label>
                                </div>
                                <button className="btn btn-primary w-100 py-2"
                                    type="button"
                                    onClick={() => handleLogin()}
                                >
                                    Sign in
                                </button>
                                <hr />
                                <div className="text-center">
                                    <button className="btn btn-success  py-2" onClick={() => handleCreateNewAccount()} type="button">
                                        Create New Account
                                    </button>
                                </div>

                                <p className="mt-5 mb-3 text-body-secondary">© 2017–2025

                                </p>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )

}
export default Login;