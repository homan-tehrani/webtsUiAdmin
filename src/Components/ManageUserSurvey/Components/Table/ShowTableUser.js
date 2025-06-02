import React, {useState} from 'react';
import {MDBBtn, MDBIcon, MDBTable, MDBTableBody, MDBTableHead} from "mdb-react-ui-kit";
import {useCountState} from "../../../../providers/CountProvider";
import {useNavigate} from "react-router-dom"
import {ApiSurvey} from '../../../Api/Api'
import axios from "axios";

const ShowTableUser = (props) => {
    const navigate = useNavigate()
    const {stateOperation, stateDataEdit, stateModalUser} = useCountState();
    const [idOperation, setIdOperation] = stateOperation;
    const [dataEdit, setDataEdit] = stateDataEdit
    const [statusLoaderinPage, setStatusLoaderinPage] = useState([]);
    const [toggleModalUser, setToggleModalUser] = stateModalUser;

    const Operation = (id, data) => {
        const token = localStorage.getItem('TOKEN')
        setStatusLoaderinPage(['surveyUser', true])
        var config = {
            method: 'get',
            url: `${ApiSurvey}v1/multiselect/multiselectUser/userSelects/?surveyUser_id=${data.id}`,
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }
        axios(config)
            .then(function (res) {
                setStatusLoaderinPage(['surveyUser', false])
                setDataEdit(res.data.data)
                setToggleModalUser(!toggleModalUser);
                setIdOperation(id);
            })
            .catch(function (error) {
                setStatusLoaderinPage(['surveyUser', false])
                console.log(error)
            });

    };
    return (
        <div className={"wrapper__table-operation"}>
            <div className={"d-flex justify-content-center  flex-column"}>
                <MDBTable striped>
                    <MDBTableHead className={"wrapper__thead"}>
                        <tr>
                            <th scope="col">
                                نام کاربری
                            </th>
                            <th scope="col">
                                تاریخ شرکت
                            </th>
                            <th scope="col">عملیات</th>
                        </tr>
                    </MDBTableHead>
                    <MDBTableBody>
                        {props.data.length !== 0 ? (
                            props.data.map((item, index) => (
                                <tr className={`wrapper__tbody-body `} key={index}>
                                    <td>{item?.user_id?.name}</td>
                                    <td>{item?.createdAt?.split("T")[0]}</td>
                                    <td>
                                        <MDBBtn
                                            color='light'
                                            onClick={() => Operation('survey_user', item)}>
                                            {
                                                statusLoaderinPage[0] === "surveyUser" &&
                                                statusLoaderinPage[1] === true ?
                                                    <span className={"button--loading"}>لیست پاسخ ها</span>
                                                    :
                                                    <>
                                                        <MDBIcon fas icon="list-ul"/>
                                                        <span className={'text__btn-popconfirm'}>
                                                            لیست پاسخ ها
                                                        </span>
                                                    </>
                                            }</MDBBtn>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td>ایتیمی یافت نشد</td>
                                <td>ایتیمی یافت نشد</td>
                                <td>ایتیمی یافت نشد</td>
                            </tr>
                        )}
                    </MDBTableBody>
                </MDBTable>
            </div>
        </div>
    );
};

export default ShowTableUser;