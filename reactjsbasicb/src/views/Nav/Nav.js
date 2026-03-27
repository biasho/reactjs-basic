import React, { useEffect, useState } from "react";
import "./Nav.scss"
import { Link, NavLink, useLocation } from "react-router";
//import { useLocation } from 'react-router-dom';
const Nav = (props) => {
    const [isShow, setIsShow] = useState(true);
    const { pathname, search } = useLocation();
    useEffect(() => {
        // const location = useLocation();
        if (pathname === "/login") {
            console.log(">>>>", pathname);
            setIsShow(false);
        }
    }, [])
    return (
        <>
            {isShow === true &&
                <nav className="topnav">

                    <NavLink to="/" end>
                        Home
                    </NavLink>
                    <NavLink to="/todos" end>
                        Todos
                    </NavLink>
                    <NavLink to="/login" end>
                        Login
                    </NavLink>
                    <NavLink to="/users" end>
                        Users
                    </NavLink>
                </nav>
            }
        </>
    )
}

// class Nav extends React.Component {
//     render() {
//        useEffect(props)=>{

//        })
//         return (
//             <>
//                 <nav className="topnav">

//                     <NavLink to="/" end>
//                         Home
//                     </NavLink>
//                     <NavLink to="/todos" end>
//                         Todos
//                     </NavLink>
//                     <NavLink to="/login" end>
//                         Login
//                     </NavLink>
//                     <NavLink to="/users" end>
//                         Users
//                     </NavLink>
//                 </nav>
//             </>
//         )
//     }
// }
export default Nav;