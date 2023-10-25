import React, {useState} from 'react';
import {MDBBtn, MDBInput, MDBIcon} from "mdb-react-ui-kit";
import axios from 'axios'


const ButtomAddPortal = () => {
    const [showPopconfirm, setShowPopconfirm] = useState(false);
    const [titleInput, setTitleInput] = useState("");
    const [typeRole, setTypeRole] = useState("DEFAULT");
    const [data, setData] = useState()
    const [messageError, setMessageError] = useState({"nameRole": "", "typeRole": ""})
    const Validation = () => {
        if (!titleInput) {
            setMessageError(messageError => ({
                ...messageError,
                nameRole: "نام پورتال الزامی است"
            }))
        } else {
            setMessageError(messageError => ({
                ...messageError,
                nameRole: ""
            }))
        }
        if (titleInput) {
            return true
        } else {
            return false
        }
    }
    const AddRole = () => {
        var statusValidation = Validation()
        if (statusValidation) {
            var dataJson = {"name": titleInput, "moduleId": typeRole}
            var config = {
                method: 'post',
                url: `https://nativeauth.webts.ir/api/v1/role/admin/role`,
                data: dataJson
            }
            axios(config)
                .then(function (res) {
                    setData(res.data)
                    setShowPopconfirm(!showPopconfirm)
                })
                .catch(function (error) {
                    console.log(error);
                });
        }
    }
    return (
        <div className={"wrapper__button_add-role"}>
            <div className={"wrapper__part-button"}>
                <MDBBtn
                    className={"me-1"}
                    color={"success"}
                    onClick={() => {
                        setShowPopconfirm(!showPopconfirm);
                    }}
                >
                    <div className={"d-flex align-items-center"}>
                        <MDBIcon fas icon="plus"/>
                        <span className={"text__btn-popconfirm"}>افزودن اساتید</span>
                    </div>
                </MDBBtn>
            </div>
            <div className={`form__popconfirm ${showPopconfirm === true ? "show_popconfirm" : ""}`}>
                <div className={"wrapper__form-popconfirm"}>
                    <div className={"title__popconfirm"}>
                        <MDBInput
                            onChange={(e) => setTitleInput(e.target.value)}
                            label="نام استاد"
                            id="role"
                            type="text"
                        />
                        <small className={"error_message"}>{messageError.nameRole ? messageError.nameRole : ''}</small>
                    </div>
                    <div className={"d-flex part__btn-popconfirm"}>
                        <MDBBtn onClick={() => {
                            AddRole()
                        }} className="me-1 flex-fill">
                            ذخیره
                        </MDBBtn>
                        <MDBBtn
                            className="me-1 flex-fill"
                            color="secondary"
                            onClick={() => {
                                setShowPopconfirm(!showPopconfirm);
                            }}
                        >
                            انصراف
                        </MDBBtn>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ButtomAddPortal;