import React from "react";
class AddTodo extends React.Component {
    state = {
        title: ''
    }
    handleOnchangeTitle = (event) => {
        this.setState({
            title: event.target.value
        })
    }
    handleOnclickAdd = (event) => {
        event.preventDefault()
        if (!this.state.title) {
            alert('Missing title')
            return;
        }
        let todo = {
            id: Math.floor(Math.random() * 1000),
            title: this.state.title,
        }
        this.props.addNewTodo(todo);
        this.setState({
            title: ''
        })
    }
    render() {
        return (
            <>
                <div className="add-todo">
                    <form >
                        <input type="text" value={this.state.title} onChange={(event) => this.handleOnchangeTitle(event)} />
                        <button className="add" onClick={(event) => this.handleOnclickAdd(event)}>Add </button>
                    </form>
                </div >
            </>
        )
    }


}
export default AddTodo;