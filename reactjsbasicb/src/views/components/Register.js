import React, { useState, useEffect, use } from 'react';
import "./Register.scss";
import { Link, NavLink } from "react-router";
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import { registerNewUser } from '../../services/userServices';




const Register = (props) => {
    // Khai báo state lưu dữ liệu
    const [email, setEmail] = useState(null);
    const [phonenumber, setPhonenumber] = useState(null);
    const [password, setPassword] = useState(null);
    const [confirmPassword, setConfirmPassword] = useState(null);
    const [username, setUsername] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const defaultValidInput = {
        isValidEmail: true,
        isValidPhoneNumber: true,
        isValidPassword: true,
        isValidConfirmPassword: true

    }
    const [objCheckInputs, setObjCheckInputs] = useState(defaultValidInput);
    let navigate = useNavigate();
    const isValidInputs = () => {
        setObjCheckInputs(defaultValidInput);
        if (!email) {
            setObjCheckInputs({ ...defaultValidInput, isValidEmail: false });
            toast.error("Email is required");
            return false;
        }
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!regex.test(email)) {
            setObjCheckInputs({ ...defaultValidInput, isValidEmail: false });
            toast.error("Email Is not format");
            return false;
        }
        if (!phonenumber) {
            toast.error("Phone  is required");
            return false;
        }
        if (!password) {
            toast.error("Password is required");
            return false;
        }
        if (password != confirmPassword) {
            toast.error("Your password is not the same!");
            return false;
        }
        if (password.length < 6) {
            toast.error("Your Password have more than 5 letters")
            return false;
        }
        return true;
    }
    const handleRegister = async () => {

        let check = isValidInputs();
        let userData = { email, phonenumber, username, password, confirmPassword }
        if (check === true) {
            // toast("wow");
            const userData = {
                email: email,
                phonenumber: phonenumber,
                username: username,
                password: password
            };

            let responseData = await registerNewUser(userData);
            let servicesData = responseData.data;
            console.log(servicesData.EC);
            if (+servicesData.EC === 0) {
                toast.success(servicesData.EM);
                navigate('/login');//redicrect to Login Page
            }
            else {
                toast.error(servicesData.EM);
            }

        }
        // console.log(userData);

    }
    useEffect(() => {
        // axios.get('http://localhost:8080/api/v1/test-api')
        //     .then(response => {
        //         console.log(response);

        //     });
        // console.log('Chỉ chạy khi component được mount');
        // axios({
        //     method: 'post',
        //     url: 'http://localhost:8080/api/v1/register',
        //     data: {
        //         email: email,
        //         phonenumber: phonenumber,
        //         username: username,
        //         password: password
        //     }
        // });
    }, []);
    return (
        <>
            <div className="Register-container mt-3 ">
                <div className="container">
                    <div className="row">
                        <div className="content-left col-7 red">
                            left
                        </div>
                        <div className="content-rigt col-5 shadow green d-flex flex-column gap-3">
                            <form>
                                <h1 className="h3 mb-3 fw-normal">Please sign in</h1>
                                <div className="form-floating mb-3">
                                    <input type="email" className={objCheckInputs.isValidEmail ? "form-control" : "form-control is-invalid"}
                                        id="email" name="email"
                                        placeholder="name@example.com"
                                        value={email} onChange={(event) => setEmail(event.target.value)}
                                    />
                                    <label htmlFor="email">Email address</label>
                                </div>
                                <div className="form-floating mb-3">
                                    <input type="text" className="form-control"
                                        id="username" name="username" placeholder="User name"
                                        value={username} onChange={(event) => setUsername(event.target.value)}
                                    />
                                    <label htmlFor="username">User Name</label>
                                </div>
                                <div className="form-floating mb-3">
                                    <input type="phonenumber" className="form-control"
                                        id="phonenumber" name="phonenumber" placeholder=""
                                        value={phonenumber} onChange={(event) => setPhonenumber(event.target.value)}
                                    />
                                    <label htmlFor="phonenumber">Phone Number</label>
                                </div>
                                <div className="form-floating mb-3">
                                    <input type="password" className="form-control"
                                        name="password" id="password" placeholder="Password"
                                        value={password} onChange={(event) => setPassword(event.target.value)}
                                    />
                                    <label htmlFor="password">Password</label>
                                </div>
                                <div className="form-floating mb-3">
                                    <input type="password" className="form-control"
                                        id="confirm_password" placeholder="Confirm Password"
                                        value={confirmPassword}
                                        onChange={(event) => setConfirmPassword(event.target.value)}
                                    />
                                    <label htmlFor="confirm_password">Confirm Password</label>
                                </div>

                                <hr />
                                <div className="text-center">
                                    <button className="btn btn-success  py-2"
                                        onClick={() => handleRegister()}
                                        type="button">
                                        Create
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
export default Register;