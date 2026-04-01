import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import Form from 'react-bootstrap/Form';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';

import React, { act, useEffect, useState } from 'react';
import { toast } from 'react-toastify';
import { fetchGroup, createNewUser, updateCurrentUser } from '../../services/userServices';
import _ from 'lodash';
const ModalUser = (props) => {
    const [userGroups, setUserGroups] = useState([])
    const { actionModalUser, dataModal } = props;
    const defaultUserData = {
        email: '',
        phoneNumber: '',
        password: '',
        address: '',
        username: '',
        sex: 'FeMale',
        groupId: ''
    }
    const validInputsDefault = {
        email: true,
        phoneNumber: true,
        password: true,
    }
    const [userData, setUserData] = useState(defaultUserData);
    const [validInputs, setValidInputs] = useState(validInputsDefault);
    const [show, setShow] = useState(props.isShowModalUser);


    useEffect(() => {
        getGroups();

    }, [])
    useEffect(() => {
        if (actionModalUser === "EDIT") {
            setUserData(dataModal);
        }

    }, [dataModal])

    const getGroups = async () => {
        let response = await fetchGroup();
        if (response && response.EC === 0) {
            setUserGroups(response.DT);
            let groups = response.DT;
            setUserData({ ...userData, groupId: groups[0].id });
            // console.log('>>check group .>', userGroups);
        }
        else {
            toast.error("Group Not Found");

        }
    }
    const handleOnChangeInput = (value, name) => {
        let _userData = _.cloneDeep(userData);
        _userData[name] = value;
        setUserData(_userData)
    }
    const handleConfirmUser = async () => {
        let check = checkValidateInputs();
        if (check === true) {
            let res = actionModalUser === "CREATE" ? await createNewUser(userData) : await updateCurrentUser(userData);
            if (res && res.EC !== 0) {
                toast.error(res.EM);
                let _validInputs = _.cloneDeep(validInputsDefault);
                _validInputs[res.DT] = false;
                setValidInputs(_validInputs);
            }
            else if (res && res.EC === 0) {
                props.handleCloseModalUser();
                setUserData({ ...defaultUserData });
                toast.success(res.EM);


            }
            else {
                toast.error("Failed to create new user");
            }
        }
    }
    const checkValidateInputs = () => {
        let array = ['email', 'phoneNumber', 'password'];
        if (actionModalUser !== "CREATE") { array = ['email', 'phoneNumber']; }

        let check = true;
        for (let index = 0; index < array.length; index++) {
            let element = array[index];
            if (!userData[element]) {
                let _validInputs = _.cloneDeep(validInputsDefault);
                _validInputs[element] = false;
                setValidInputs(_validInputs);
                toast.error(`${element} is required!`);
                check = false;
                break;
            }

        }
        return check;
    }
    return (
        <>


            <Modal size='lg' show={props.isShowModalUser} onHide={props.handleCloseModalUser} >
                <Modal.Header closeButton>
                    <Modal.Title> {props.actionModalUser === "CREATE" ? "Create New user" : "Edit User"}</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Container>
                        <Row>
                            <Col md={6} xs={6}>
                                <Form.Group className="mb-6" controlId="formBasicEmail">
                                    <Form.Label>Email address<Form.Text className='text-danger'>*</Form.Text></Form.Label>
                                    <Form.Control className={validInputs.email ? "" : "is-invalid"} type="email" placeholder="Enter email"
                                        value={userData.email}
                                        disabled={actionModalUser === "EDIT" ? true : false}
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
                                        className={validInputs.phoneNumber ? "" : "is-invalid"}
                                        disabled={actionModalUser === "EDIT" ? true : false}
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
                            {actionModalUser === "CREATE" && (
                                <>
                                    <Col md={6} xs={6}>
                                        <Form.Group className="mb-6" controlId="formBasicEmail">
                                            <Form.Label>Password<Form.Text className='text-danger'>*</Form.Text></Form.Label>
                                            <Form.Control type="password" placeholder="Enter Password"
                                                value={userData.password}
                                                className={validInputs.password ? "" : "is-invalid"}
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
                                </>
                            )}


                            <Col md={6} xs={6}>
                                <Form.Group className="mb-6" controlId="formBasicEmail">
                                    <Form.Label>Sex<Form.Text className='text-danger'>*</Form.Text></Form.Label>
                                    <Form.Select
                                        onChange={(event) => handleOnChangeInput(event.target.value, "sex")}

                                    >
                                        <option value={"Male"} >Male</option>
                                        <option selected value={"FeMale"}>FeMale</option>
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
                    <Button variant="secondary" onClick={props.handleCloseModalUser}>
                        Close
                    </Button>
                    <Button variant="primary" onClick={() => handleConfirmUser()}>
                        {actionModalUser === "CREATE" ? "Save" : "Save Changes"}
                    </Button>
                </Modal.Footer>
            </Modal>
        </>
    )

}
export default ModalUser