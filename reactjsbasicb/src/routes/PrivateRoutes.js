import { Routes, Route } from 'react-router-dom';
import { Navigate, Outlet } from 'react-router-dom';
import { use, useEffect } from 'react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';



const PrivateRoutes = (props) => {
    const [account, setAccount] = useState();
    let navigate = useNavigate();
    useEffect(() => {

        let retrievedUser = JSON.parse(sessionStorage.getItem("user"));
        console.log(">>>seee", retrievedUser);
        setAccount(retrievedUser);
        if (retrievedUser === null) navigate('/login');
        //let session = sessionStorage.getItem('account');

    }, []);
    return (
        <>
            <Outlet />

        </>
    )
}
export default PrivateRoutes