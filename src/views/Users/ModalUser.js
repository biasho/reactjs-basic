import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import Form from 'react-bootstrap/Form';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

import React, { useEffect, useState } from 'react';
import { Toast } from 'react-bootstrap';
import { fetchGroup } from '../../services/userServices';
import _ from 'lodash';
const ModalUser = (props) => {
    const [userGroups, setUserGroups] = useState([])

    const [show, setShow] = useState(false);
    const defaultUserData = {
        email: '',
        phoneNumber: '',
        password: '',
        address: '',
        username: '',
        groupId: '',
        gender: ''
    }
    const validInputsDefault = {
        validEmail: true,
        validPhoneNumber: true,
        validPassword: true,
        validAddress: true,
        validUsername: true,
        validGroupId: true,
        validGender: true
    }
    const [userData, setUserData] = useState(defaultUserData);
    const [validInputs, setValidInputs] = useState(validInputsDefault);
    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);
    useEffect(() => {
        getGroups();
    }, [])
    const getGroups = async () => {
        let response = await fetchGroup();
        if (response && response.data && response.data.EC === 0) {
            setUserGroups(response.data.DT);
            // console.log('>>check group .>', userGroups);
        }
        else {
            Toast.error("Group Not Found");

        }
    }
    const handleOnChangeInput = (value, name) => {
        let _userData = _.cloneDeep(userData);
        _userData[name] = value;
        setUserData(_userData)
    }
    const checkValidateInputs = () => {
        let array = ["email", "phoneNumner", "password", "groupId"];
        for (let index = 0; index < array.length; index++) {
            const element = array[index];
            // if(userData[element])

        }
    }
    return (
        <>
            <Button variant="primary" onClick={handleShow}>
                Launch demo modal
            </Button>

            <Modal size='lg' show={show} onHide={handleClose} >
                <Modal.Header closeButton>
                    <Modal.Title>{props.title}</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Container>
                        <Row>
                            <Col md={6} xs={6}>
                                <Form.Group className="mb-6" controlId="formBasicEmail">
                                    <Form.Label>Email address<Form.Text className='text-danger'>*</Form.Text></Form.Label>
                                    <Form.Control className={validInputs.validEmail ? "" : "is-invalid"} type="email" placeholder="Enter email"
                                        value={userData.email}
                                        onChange={(event) => handleOnChangeInput(event.target.value, "email")}
                                    />
                                    <Form.Text className="text-muted">
                                        We'll never share your email with anyone else.
                                    </Form.Text>
                                </Form.Group>
                            </Col>
                            <Col md={6} xs={6}>
                                <Form.Group className="mb-6" controlId="formBasicEmail">
                                    <Form.Label>Phone Number<Form.Text className='text-danger'>*</Form.Text></Form.Label>
                                    <Form.Control type="text" placeholder="Enter Phone Number"
                                        value={userData.phoneNumber}
                                        onChange={(event) => handleOnChangeInput(event.target.value, "phoneNumber")}
                                    />
                                    <Form.Text className="text-muted" hidden>
                                        We'll never share your phone number with anyone else.
                                    </Form.Text>
                                </Form.Group>
                            </Col>
                            <Col md={6} xs={6}>
                                <Form.Group className="mb-6" controlId="formBasicEmail">
                                    <Form.Label>User Name</Form.Label>
                                    <Form.Control type="text" placeholder="Enter User Name"
                                        value={userData.username}
                                        onChange={(event) => handleOnChangeInput(event.target.value, "username")}

                                    />
                                    <Form.Text className="text-muted " hidden>
                                        We'll never share your address with anyone else.
                                    </Form.Text>
                                </Form.Group>
                            </Col>
                            <Col md={6} xs={6}>
                                <Form.Group className="mb-6" controlId="formBasicEmail">
                                    <Form.Label>Address</Form.Label>
                                    <Form.Control type="text" placeholder="Enter Address"
                                        value={userData.address}
                                        onChange={(event) => handleOnChangeInput(event.target.value, "address")}
                                    />
                                    <Form.Text className="text-muted " hidden>
                                        We'll never share your address with anyone else.
                                    </Form.Text>
                                </Form.Group>
                            </Col>

                            <Col md={6} xs={6}>
                                <Form.Group className="mb-6" controlId="formBasicEmail">
                                    <Form.Label>Password<Form.Text className='text-danger'>*</Form.Text></Form.Label>
                                    <Form.Control type="password" placeholder="Enter Password"
                                        value={userData.password}
                                        onChange={(event) => handleOnChangeInput(event.target.value, "password")}

                                    />
                                    <Form.Text className="text-muted " hidden>
                                        We'll never share your address with anyone else.
                                    </Form.Text>
                                </Form.Group>
                            </Col>
                            <Col md={6} xs={6}>
                                <Form.Group className="mb-6" controlId="formBasicEmail">
                                    <Form.Label>Confirm Password<Form.Text className='text-danger'>*</Form.Text></Form.Label>
                                    <Form.Control type="password" placeholder="Enter Confirm Password"
                                        value={userData.confirmpassword}
                                        onChange={(event) => handleOnChangeInput(event.target.value, "confirmpassword")}
                                    />
                                    <Form.Text className="text-muted " hidden>
                                        We'll never share your address with anyone else.
                                    </Form.Text>
                                </Form.Group>
                            </Col>

                            <Col md={6} xs={6}>
                                <Form.Group className="mb-6" controlId="formBasicEmail">
                                    <Form.Label>Sex<Form.Text className='text-danger'>*</Form.Text></Form.Label>
                                    <Form.Select
                                        onChange={(event) => handleOnChangeInput(event.target.value, "gender")}

                                    >
                                        <option value={"Male"} >Male</option>
                                        <option selected value={"Female"}>FeMale</option>
                                        <option value={"Other"}>Other</option>
                                    </Form.Select>
                                </Form.Group>
                            </Col>
                            <Col md={6} xs={6}>
                                <Form.Group className="mb-6" controlId="formBasicEmail">
                                    <Form.Label>Group<Form.Text className='text-danger'>*</Form.Text></Form.Label>
                                    <Form.Select
                                        onChange={(event) => handleOnChangeInput(event.target.value, "groupId")}

                                    >
                                        {userGroups && userGroups.length > 0 &&
                                            userGroups.map((item, index) => {
                                                return (
                                                    <>
                                                        <option key={`Group-${index}`} value={item.id} >{item.name}</option>

                                                    </>
                                                )

                                            })

                                        }

                                    </Form.Select>
                                </Form.Group>
                            </Col>
                        </Row>

                    </Container>

                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>
                        Close
                    </Button>
                    <Button variant="primary" onClick={handleClose}>
                        Save
                    </Button>
                </Modal.Footer>
            </Modal>
        </>
    )

}
export default ModalUser