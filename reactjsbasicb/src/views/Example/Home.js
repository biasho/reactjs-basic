import React from "react";
import Color from "../HOC/Color";
import { connect } from "react-redux";
class Home extends React.Component {
    handleOnclickDelete = (user) => {
        this.props.deleteUserRedux(user);
    }
    handleCreateNew = (event) => {
        this.props.createUserRedux();

        return;
    }
    render() {
        console.log(this.props.dataRedux)
        let listUsers = this.props.dataRedux;
        return (
            <>
                <h2>Welcome to Home</h2>
                <div>List User</div>
                {listUsers && listUsers.length > 0 &&
                    listUsers.map((item, index) => {
                        return (
                            <>
                                <div key={item.id}>
                                    {index + 1} . {item.name}
                                    <span onClick={() => this.handleOnclickDelete(item)}>x</span>
                                </div>
                            </>
                        )
                    })

                }
                <button onClick={(event) => this.handleCreateNew(event)}>Add new</button>

            </>
        )
    }
}
const mapStateToProps = (state) => {
    return {
        dataRedux: state.users
    }
}
const mapDispatchToProps = (dispatch) => {
    return {
        deleteUserRedux: (userDeleteRedux) => dispatch({ type: 'DELETE_USER', payload: userDeleteRedux }),
        createUserRedux: () => dispatch({ type: 'CREATE_USER' })
    }
}
export default connect(mapStateToProps, mapDispatchToProps)(Color(Home))