import React from 'react';
import { Routes, Route } from 'react-router-dom';
import ListTodo from '../views/Todos/ListTodo';
import DetailUser from '../views/Users/DetailUser';
import ListUser from '../views/Users/ListUser';
import Users from '../views/Users/Users';
import Login from '../views/components/Login';
import Register from '../views/components/Register';
import Home from '../views/Example/Home';
import PrivateRoutes from './PrivateRoutes';

const AppRoutes = (props) => {
    return (
        <>

            <Routes>
                <Route path='/todos' element={<ListTodo />} />
                <Route element={<PrivateRoutes />}>
                    <Route path="/projects" element={"Projects"} />
                    <Route path='/users' element={<Users />} />
                    <Route path='/users/detail' element={<DetailUser />} />
                </Route>
                <Route path='/login' element={<Login />} />
                <Route path='/register' element={<Register />} />

                <Route path='/' index element={<Home />} />
                <Route path="*" element={"404 Not Found"} />
            </Routes>

        </>
    )
}
export default AppRoutes