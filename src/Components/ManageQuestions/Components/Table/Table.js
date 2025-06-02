import React from 'react';
import {MDBBtn, MDBIcon, MDBTable, MDBTableBody, MDBTableHead} from "mdb-react-ui-kit";
import {useCountState} from "../../../../providers/CountProvider";
import {useNavigate} from "react-router-dom"
import {useParams} from 'react-router-dom';

const Table = (props) => {
    let {id} = useParams();
    const navigate = useNavigate()
    const {stateOperation, stateDataEdit, stateModalUser, stateData} = useCountState();
    const [idOperation, setIdOperation] = stateOperation;
    const [dataEdit, setDataEdit] = stateDataEdit
    const [data, setData] = stateData
    const [toggleModalUser, setToggleModalUser] = stateModalUser;
    const Operation = (id, data) => {
        // setData([])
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
                                سوالات
                            </th>
                            <th scope="col">
                                آیتم ها
                            </th>
                            <th scope="col">
                                تاریخ ایجاد
                            </th>
                            <th scope="col">عملیات</th>
                        </tr>
                    </MDBTableHead>
                    <MDBTableBody>
                        {props.data.length !== 0 ?
                            props.data.map((item, index) => (
                                <tr className={`wrapper__tbody-body ${item?.status ? '' : 'disabled'}`} key={index}>
                                    <td>{item?.title}</td>
                                    <td>{item?.questions}</td>
                                    <td>{item?.createdAt !== null && item?.createdAt?.split("T")[0]}</td>
                                    <td>
                                        <MDBBtn
                                            color='light'
                                            disabled={item?.status ? '' : 'disabled'}
                                            onClick={() => Operation('manage_options', item)}
                                        >
                                            <MDBIcon fas icon="pencil-alt"/>
                                            <span className={'text__btn-popconfirm'}>
                                            مدیریت گزینه ها
                                            </span>
                                        </MDBBtn>
                                        <MDBBtn color='light'
                                                disabled={item?.status ? '' : 'disabled'}
                                                onClick={() => Operation('edit_question', item)}
                                        >
                                            <MDBIcon far icon="edit"/>
                                            <span className={'text__btn-popconfirm'}>
                                            ویرایش
                                            </span>
                                        </MDBBtn>
                                        <MDBBtn color='light'
                                                disabled={item?.status ? '' : 'disabled'}
                                                onClick={() => Operation('remove_question', item)}
                                        >
                                            <MDBIcon far icon="trash-alt"/>
                                            <span className={'text__btn-popconfirm'}>
                                            حذف
                                            </span>
                                        </MDBBtn>
                                    </td>
                                </tr>
                            ))
                            :
                            <tr>
                                <td>ایتیمی یافت نشد</td>
                                <td>ایتیمی یافت نشد</td>
                                <td>ایتیمی یافت نشد</td>
                                <td></td>
                            </tr>
                        }
                    </MDBTableBody>
                </MDBTable>
            </div>
        </div>
    );
};

export default Table;