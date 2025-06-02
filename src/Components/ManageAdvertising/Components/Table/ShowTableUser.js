import React from 'react';
import {MDBBtn, MDBIcon, MDBTable, MDBTableBody, MDBTableHead} from "mdb-react-ui-kit";
import {useCountState} from "../../../../providers/CountProvider";
import {Link} from "react-router-dom"

const ShowTableUser = (props) => {
    const {stateOperation, stateModalUser, stateDataEdit} = useCountState();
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
                            <th>
                                عنوان تبلیغات
                            </th>
                            <th>
                                نوع تبلیغ
                            </th>
                            <th>
                                محل تبلیغ
                            </th>
                            <th>
                                اولین تبلیغ
                            </th>
                            <th>
                                تاریخ ایجاد
                            </th>
                            <th scope="col">عملیات</th>
                        </tr>
                    </MDBTableHead>
                    <MDBTableBody>
                        {props.data.length !== 0 ? (
                            props.data.map((item, index) => (
                                <tr className={`wrapper__tbody-body ${item.status ? '' : 'disabled'}`} key={index}>
                                    <td>{item.title}</td>
                                    <td>{item.type}</td>
                                    <td>{item.section}</td>
                                    <td>{item.section}</td>
                                    <td>{item.createdAt?.split("T")[0]}</td>
                                    <td scope="col">
                                        <MDBBtn
                                            color='light'
                                            onClick={() => Operation('advertising_add', item)}
                                        >
                                            <MDBIcon fas icon="eye"/> ویرایش
                                        </MDBBtn>
                                        {/*<MDBBtn color='light'*/}
                                        {/*        onClick={() => Operation('advert_remove', item)}*/}
                                        {/*>*/}
                                        {/*    <MDBIcon fas icon="ban"/>*/}
                                        {/*    <span className={'text__btn-popconfirm'}>*/}
                                        {/*    حذف*/}
                                        {/*    </span>*/}
                                        {/*</MDBBtn>*/}
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td>ایتیمی یافت نشد</td>
                                <td>ایتیمی یافت نشد</td>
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