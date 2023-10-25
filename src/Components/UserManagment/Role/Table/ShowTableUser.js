import React, {useState, useEffect} from 'react';
import axios from "axios";
import {MDBBtn, MDBIcon, MDBTable, MDBTableBody, MDBTableHead} from "mdb-react-ui-kit";
import {useCountState} from "../../../../providers/CountProvider";
import {ApiNativeauth} from '../../../Api/Api'
import {useLocation} from "react-router-dom";

const ShowTableUser = (props) => {
    const location = useLocation()
    const token = localStorage.getItem('TOKEN')
    const {stateOperation, stateModalUser, stateSingleDataRole} = useCountState();
    const [idOperation, setIdOperation] = stateOperation;
    const [singleDataRole, setSingleDataRole] = stateSingleDataRole;
    const [toggleModalUser, setToggleModalUser] = stateModalUser;
    const [permissions, setPermissions] = useState([])
    const [statusLoaderinPage, setStatusLoaderinPage] = useState([])
    useEffect(() => {
        setSingleDataRole([])
    }, [location])
    const Operation = (id, data) => {
        setStatusLoaderinPage(['permissions', true])
        var config3 = {
            method: 'get',
            url: `${ApiNativeauth}api/v1/permission/admin/permissions/?roleId=${data.id}`,
            headers: {
                'Authorization': `Bearer ${token}`
            }
        }
        axios(config3)
            .then(function (res) {
                setStatusLoaderinPage(['permissions', false])
                setPermissions(res.data.data)
                setSingleDataRole(res.data.data[0])
                setToggleModalUser(!toggleModalUser);
                setIdOperation(id);
            })
            .catch(function (error) {
                setStatusLoaderinPage(['permissions', false])
            });
    }
    return (
        <div className={"wrapper__table-operation"}>
            <div className={"d-flex justify-content-center  flex-column"}>
                <MDBTable striped>
                    <MDBTableHead className={"wrapper__thead"}>
                        <tr>
                            <th scope="col">
                                نام
                            </th>
                            <th scope="col">
                                تعداد کابر
                            </th>
                            <th scope="col">
                                نام مدل
                            </th>
                            <th scope="col">عملیات</th>
                        </tr>
                    </MDBTableHead>
                    <MDBTableBody>
                        {props?.data?.length !== 0 ? (
                            props?.data?.map((item, index) => (
                                <tr className={"wrapper__tbody-body"} key={index}>
                                    <td>{item?.name}</td>
                                    <td>{item?.userCount}</td>
                                    <td>{item?.moduleName}</td>
                                    <td>
                                        <MDBBtn disabled={
                                            statusLoaderinPage[0] === "permissions" &&
                                            statusLoaderinPage[1] === true ? "disabled" : ""
                                        } color='light'
                                                onClick={() => Operation("user_edit", item)}
                                        >
                                            {
                                                statusLoaderinPage[0] === "permissions" &&
                                                statusLoaderinPage[1] === true ?
                                                    <span className={"button--loading"}>مشاهده</span>
                                                    :
                                                    <><MDBIcon fas icon="eye"/> مشاهده</>
                                            }
                                        </MDBBtn>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td>ایتیمی یافت نشد</td>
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