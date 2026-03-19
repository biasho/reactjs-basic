import React from "react";

class AddComponent extends React.Component {
    constructor(props) {
        super(props);
        // Bind the method here
        this.handleClickButton = this.handleClickButton.bind(this);
    }
    state = {
        title: '',
        salary: ''
    }
    handleOnchangetitle = (event) => {
        this.setState({
            title: event.target.value
        })
    }
    handleOnchangesalary = (event) => {
        this.setState({
            salary: event.target.value
        })
    }

    handleClickButton = (event) => {
        event.preventDefault()
        if (!this.state.title || !this.state.salary) {
            alert('Missing field');
            return;
        }
        this.props.addNewJob({
            id: Math.floor(Math.random() * 1000),
            title: this.state.title,
            salary: this.state.salary
        });
        // alert(123);
        this.setState({
            title: '',
            salary: ''
        })

    }

    render() {
        return (
            <>
                <h2>HTML Forms</h2>

                <form action="">
                    <label htmlFor="title">Title:</label><br />
                    <input type="text" id="title" name="title" onChange={(event) => this.handleOnchangetitle(event)} value={this.state.title} /><br />
                    <label htmlFor="salary">salary:</label><br />
                    <input type="text" id="salary" name="salary" onChange={(event) => this.handleOnchangesalary(event)} value={this.state.salary} /><br />
                    <input type="submit" value="Submit"
                        onClick={(event) => this.handleClickButton(event)}
                    /><br />
                </form>
            </>
        )
    }
}

export default AddComponent;