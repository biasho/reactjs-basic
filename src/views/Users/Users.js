import React, { useEffect, useState } from 'react';
import axios from 'axios';
import "./Users.scss";
import { useNavigate } from 'react-router-dom';
import { fetchAllUsers, deleteUser } from '../../services/userServices';
import ReactPaginate from 'react-paginate';
import ModalDelete from './ModalDelete';
import ModalUser from './ModalUser';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import { toast } from 'react-toastify';

const Users = (props) => {
    const [listUsers, setListUsers] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [currentLimit, setCurrentLimit] = useState(2);
    const [totalPages, setTotalPages] = useState(0);
    //modal delete
    const [show, setShow] = useState(false);

    const handleClose = () => {
        setShow(false);
        setDataModal({});
    }
    const handleShow = () => setShow(true);
    const [dataModal, setDataModal] = useState({});
    useEffect(() => {
        fetchUsers();
    }, [currentPage]);
    const fetchUsers = async () => {

        let response = await fetchAllUsers(currentPage, currentLimit);
        console.log("ACBV", response);

        if (response && response.data && response.data.EC === 0) {
            setListUsers(response.data.DT.users);
            setTotalPages(response.data.DT.totalPages);
        }
    }
    const handlePageClick = async (event) => {
        setCurrentPage(+event.selected + 1)
    };
    const handleDeleteUser = async (user) => {
        setDataModal(user);
        handleShow();

    }
    const handleConfirmDeleteUser = async () => {

        let response = await deleteUser(dataModal);
        if (response && response.data && response.data.EC === 0) {
            await fetchUsers();
            toast.success("Successfully");
            handleClose()

            return;
        }
        else {
            toast.error("Error");
            return;

        }
    }
    return (
        <>
            <div className="container-fluid manage-users-container">
                <div className="users-header">
                    <div className="title"><h3>Table Users</h3></div>
                    <div className="action">
                        <button type="button" className="btn btn-primary m-2">Refresh</button>
                        <button type="button" className="btn btn-success m-2">Create New User</button>
                        <ModalUser title="Create New User" />
                    </div>
                </div>
                <div className='users-body'>
                    <table className="table table-hover">
                        <thead>
                            <tr>
                                <th scope="col">No</th>
                                <th scope="col">ID</th>
                                <th scope="col">Email</th>
                                <th scope="col">Phone</th>
                                <th scope="col">User Name</th>
                                <th scope="col">Address</th>
                                <th scope="col">Group</th>
                                <th scope="col">Action</th>
                            </tr>

                        </thead>
                        <tbody>
                            {listUsers && listUsers.length > 0 &&
                                listUsers.map((item, index) => {
                                    return (
                                        <> <tr key={`row-${index}`}>
                                            <th scope="row">{index + 1}</th>
                                            <td>{item.id}</td>
                                            <td>{item.email}</td>
                                            <td>{item.phonenumber}</td>
                                            <td>{item.address}</td>
                                            <td>{item.username}</td>
                                            <td>{item.Group}</td>
                                            <td>
                                                <button type="button" className="btn btn-warning m-2">Edit</button>
                                                <button type="button" className="btn btn-danger m-2"
                                                    onClick={() => handleDeleteUser(item)}
                                                >
                                                    Delete
                                                </button>
                                                <ModalDelete
                                                    show={show} handleClose={handleClose}
                                                    handleShow={handleShow}
                                                    handleConfirmDeleteUser={handleConfirmDeleteUser}
                                                    dataModal={dataModal}
                                                />
                                            </td>
                                        </tr></>
                                    )
                                })
                            }
                        </tbody>
                    </table>

                </div>
                {totalPages > 0 &&
                    <>
                        <div className='users-footer '>

                            <ReactPaginate
                                previousLabel="previous"
                                nextLabel="next"
                                breakLabel="..."
                                breakClassName="page-item"
                                breakLinkClassName="page-link"
                                pageCount={totalPages}
                                pageRangeDisplayed={4}
                                marginPagesDisplayed={2}
                                onPageChange={handlePageClick}
                                containerClassName="pagination justify-content-center"
                                pageClassName="page-item"
                                pageLinkClassName="page-link"
                                previousClassName="page-item"
                                previousLinkClassName="page-link"
                                nextClassName="page-item"
                                nextLinkClassName="page-link"
                                activeClassName="active"
                            />

                        </div>
                    </>
                }



            </div>
        </>
    );
}

export default Users