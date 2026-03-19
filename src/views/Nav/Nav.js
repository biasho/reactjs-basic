import React from "react";
import "./Nav.scss"
import { Link, NavLink } from "react-router";
class Nav extends React.Component {
    render() {
        return (
            <>
                <nav className="topnav">

                    <NavLink to="/" end>
                        Home
                    </NavLink>
                    <NavLink to="/todos" end>
                        Todos
                    </NavLink>
                    <NavLink to="/users" end>
                        Users
                    </NavLink>
                </nav>
            </>
        )
    }
}
export default Nav;