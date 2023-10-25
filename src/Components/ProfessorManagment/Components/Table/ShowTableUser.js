import React from 'react';
import {MDBBtn, MDBIcon, MDBTable, MDBTableBody, MDBTableHead} from "mdb-react-ui-kit";
import {useCountState} from "../../../../providers/CountProvider";
import {Link} from "react-router-dom"
const ShowTableUser = (props) => {
    const {stateOperation, stateModalUser,stateDataEdit} = useCountState();
    const [idOperation, setIdOperation] = stateOperation;
    const [dataEdit, setDataEdit] = stateDataEdit
    const [toggleModalUser, setToggleModalUser] = stateModalUser;
    const Operation = (id, data) => {
        setDataEdit(data)
        setToggleModalUser(!toggleModalUser);
        setIdOperation(id);
    };
    return (
        <div className={"wrapper__table-operation"}>
            <div className={"d-flex justify-content-center  flex-column"}>
                <MDBTable striped>
                    <MDBTableHead className={"wrapper__thead"}>
                        <tr>
                            <th >
                                نام استاد
                            </th>
                            <th >
                                نام درخواست کننده
                            </th>
                            <th >
                                توضیحات
                            </th>
                            <th scope="col">عملیات</th>
                        </tr>
                    </MDBTableHead>
                    <MDBTableBody>
                        {props.data.length !== 0 ? (
                            props.data.map((item, index) => (
                                <tr className={`wrapper__tbody-body ${item.status ? '':'disabled'}`} key={index}>
                                    <td>{item.name}</td>
                                    <td>{item.degreeEducation}</td>
                                    <td>{item.description}</td>
                                    <td scope="col">
                                        <Link
                                            color='light'
                                            className={"ripple ripple-surface btn btn-light text-dark"}
                                            to={`/admin/professor/invitations-managment/${item.id}`}
                                        >
                                            <MDBIcon fas icon="chalkboard-teacher" /> جلسات
                                        </Link>
                                        <MDBBtn
                                            color='light'
                                            onClick={() => Operation('show_item', item)}
                                        >
                                            <MDBIcon fas icon="eye"/> <span>ویرایش</span>
                                        </MDBBtn>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td>ایتیمی یافت نشد</td>
                                <td>ایتیمی یافت نشد</td>
                                <td>ایتیمی یافت نشد</td>
                                <td></td>
                            </tr>
                        )}
                    </MDBTableBody>
                </MDBTable>
            </div>
        </div>
    );
};

export default ShowTableUser;