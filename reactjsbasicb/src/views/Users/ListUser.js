import React, { useEffect, useState } from 'react';
import axios from 'axios';
import "./ListUser.scss";
import withRouter from '../HOC/withRouter';
import { BrowserRouter, Routes, Route } from "react-router";
import { useNavigate } from 'react-router-dom';

class ListUser extends React.Component {
    state = {
        listUsers: []
    }


    async componentDidMount() {



        //let session = sessionStorage.getItem('account');

        const url = 'https://reqres.in/api/users?page=2';
        const config = {
            method: 'get', // Optional, defaults to get if not specified
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer mytoken',
                'x-api-key': 'reqres_3db4678125474f28bc6ed2eda73ae836'
            }
        };
        const res = await axios(url, {
            method: config.method,
            headers: config.headers
        });
        console.log(res.data.data);
        this.setState({
            listUsers: res && res.data && res.data.data ? res.data.data : []
        })


    }
    handleShowDetailUser = (user) => {

        if (this.props.router) {
            this.props.router.navigate(`/users/1`);
        } else {
            console.error("withRouter chưa được thiết lập đúng!");
        }
    }
    render() {
        let { listUsers } = this.state;
        let retrievedUser = JSON.parse(sessionStorage.getItem("user"));
        console.log(">>>seee", retrievedUser);
        if (retrievedUser === null) {
            this.props.router.navigate(`/login`);
        }
        return (
            <>
                <div className='list-user-container'>
                    <div className='title'>Fetch All User</div>
                    <div className='list-user-content'>
                        {listUsers && listUsers.length > 0 &&
                            listUsers.map((item, index) => {
                                return (
                                    <div className='child' key={item.id}
                                        onClick={() => this.handleShowDetailUser(item)}>
                                        {index + 1} - {item.first_name} - {item.last_name}

                                    </div>
                                )

                            })

                        }


                    </div>
                </div>
            </>
        )
    }
}
export default withRouter(ListUser)

