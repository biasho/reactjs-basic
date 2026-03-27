import logo from './logo.svg';
import './App.scss';
import ListTodo from './Todos/ListTodo';
import ListUser from './Users/ListUser';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Nav from './Nav/Nav';
import Home from './Example/Home';
import ReactDOM from "react-dom/client";
//import { BrowserRouter, Routes, Route } from "react-router";
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import DetailUser from './Users/DetailUser';
import Login from './components/Login';

function App() {
  return (
    <BrowserRouter>

      <div className="App">
        <Nav />

        <header className="App-header">
          <img src={logo} className="App-logo" alt="logo" />
          <Routes>
            <Route index element={<Home />} />
            <Route path="/todos" element={<ListTodo />} />
            <Route path="/login" element={<Login />} />
            <Route path="/users" element={<ListUser />} />
            <Route path="/users/:id" element={<DetailUser />} />
          </Routes>

        </header>
        <body></body>
        <ToastContainer
          position="top-right"
          autoClose={5000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick={false}
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"
        />
      </div>
    </BrowserRouter>
  );
}

export default App;
