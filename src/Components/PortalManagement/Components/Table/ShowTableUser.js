import React from 'react';
import {MDBBtn, MDBIcon, MDBTable, MDBTableBody, MDBTableHead} from "mdb-react-ui-kit";
import {useCountState} from "../../../../providers/CountProvider";

const ShowTableUser = (props) => {
    const {stateOperation, stateDataEdit, stateModalUser} = useCountState();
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
                            <th scope="col">
                                نام
                            </th>
                            <th scope="col">
                                آدرس دامنه
                            </th>
                            <th scope="col">
                                نام مدیر
                            </th>
                            <th scope="col">
                                وزن
                            </th>
                            <th scope="col">عملیات</th>
                        </tr>
                    </MDBTableHead>
                    <MDBTableBody>
                        {props.data.length !== 0 ? (
                            props.data.map((item, index) => (
                                <tr className={`wrapper__tbody-body ${item.status ? '' : 'disabled'}`} key={index}>
                                    <td>{item.name}</td>
                                    <td>{item.url}</td>
                                    <td>{item?.admin_id?.name}</td>
                                    <td>{item.weight}</td>
                                    <td>
                                        <MDBBtn color='light' disabled={item.status ? '' : 'disabled'}
                                                onClick={() => Operation('user_edit', item)}
                                        >
                                            <MDBIcon fas icon="users"/>
                                            <span className={'text__btn-popconfirm'}>
                                            مدیریت کاربران
                                                </span>
                                        </MDBBtn>
                                        <MDBBtn color='light' disabled={item.status ? '' : 'disabled'}
                                                onClick={() => Operation('node_edit', item)}
                                        >
                                            <MDBIcon far icon="file-alt"/>
                                            <span className={'text__btn-popconfirm'}>
                                            مدیریت گره
                                            </span>
                                        </MDBBtn>
                                        <MDBBtn color='light' disabled={item.status ? '' : 'disabled'}
                                                onClick={() => Operation('category_edit', item)}
                                        >
                                            <MDBIcon fas icon="layer-group"/>
                                            <span className={'text__btn-popconfirm'}>
                                            مدیریت دسته بندی
                                            </span>
                                        </MDBBtn>
                                        <MDBBtn
                                            color='light'
                                            onClick={() => Operation('portal_edit', item)}
                                        >
                                            <MDBIcon fas icon="pencil-alt"/>
                                            <span className={'text__btn-popconfirm'}>
                                            ویرایش
                                            </span>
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