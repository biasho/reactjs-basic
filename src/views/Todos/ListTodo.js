import React from "react";
import AddTodo from "./AddTodo";
import "./ListTodo.scss";
import { toast } from 'react-toastify';
class ListTodo extends React.Component {
    state = {
        ListTodos: [
            { id: 'todo1', title: 'Homework' },
            { id: 'todo2', title: 'Cooking' },
            { id: 'todo3', title: 'Sleeping' },
        ],
        editTodo: {}
    }
    addNewTodo = (todo) => {
        this.setState({
            ListTodos: [...this.state.ListTodos, todo]
        })
        toast.success('Wow so easy !');
    }
    handleDeleteTodo = (todo) => {
        let currentTodos = this.state.ListTodos;
        currentTodos = currentTodos.filter(item => item.id !== todo.id);
        this.setState({
            ListTodos: currentTodos
        })
        console.log(todo)
    }
    handleEditTodo = (todo) => {
        let { editTodo, ListTodos } = this.state;
        let isObjectEmpty = Object.keys(editTodo).length === 0;
        //click save
        if (isObjectEmpty === false && editTodo.id === todo.id) {
            const objectTodoUpdate = ListTodos.find(item => item.id === todo.id);

            // 2. If found, modify its properties directly
            if (objectTodoUpdate) {
                objectTodoUpdate.title = editTodo.title;
            }
            this.setState({
                ListTodos: ListTodos,
                editTodo: ''
            })
            console.log(ListTodos);
            toast.success('Update Todo success !');
            return;
        }
        //click Edit
        this.setState({
            editTodo: todo
        })
    }
    handleOnChangeTodo = (event) => {
        let editTodoCopy = { ...this.state.editTodo };
        editTodoCopy.title = event.target.value;
        this.setState({
            editTodo: editTodoCopy
        })
        console.log(editTodoCopy);
    }
    render() {
        let { ListTodos, editTodo } = this.state;
        let isObjectEmpty = Object.keys(editTodo).length === 0;
        return (
            <div className="list-todo-contianer">
                <AddTodo addNewTodo={this.addNewTodo} />
                <div className="list-todo-content">
                    {ListTodos && ListTodos.length > 0 &&
                        ListTodos.map((item, index) => {
                            return (
                                <div className="todo-child" key={item.id}>
                                    {isObjectEmpty === true ?
                                        <span>{index + 1}. {item.title}</span>
                                        :
                                        <>
                                            {
                                                editTodo.id === item.id ?

                                                    <span>
                                                        <input type="text" defaultValue={item.title}
                                                            onChange={(event) => this.handleOnChangeTodo(event)}
                                                        />
                                                    </span>
                                                    :
                                                    <span>{index + 1}. {item.title}</span>
                                            }
                                        </>

                                    }


                                    <button className="edit"
                                        onClick={() => this.handleEditTodo(item)}
                                    >
                                        <>
                                            {isObjectEmpty === false && editTodo.id === item.id ?
                                                'Save'
                                                :
                                                'Edit'
                                            }
                                        </>

                                    </button>


                                    <button
                                        className="delete"
                                        onClick={() => this.handleDeleteTodo(item)}
                                    >Delete
                                    </button>
                                </div>
                            )
                        }

                        )
                    }


                </div >
            </div >
        )
    }
}
export default ListTodo;