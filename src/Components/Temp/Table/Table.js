import React from 'react';
import {MDBBtn, MDBTable, MDBTableBody, MDBTableHead} from "mdb-react-ui-kit";
import Pagination from "./Pagination/Pagination";
import {useCountState} from "../../../providers/CountProvider";

const Table = (props) => {
    let colorList = ["info", "warning"];
    const {stateCurrentPage, stateOperation, stateModal, stateModalUser, stateSingleData} = useCountState();
    const [currentPage, setCurrentPage] = stateCurrentPage;
    const [idOperation, setIdOperation] = stateOperation;
    const [singleData, setSingleData] = stateSingleData;
    const [toggleModalUser, setToggleModalUser] = stateModalUser;
    const Operation = (id, data) => {
        setSingleData(data)
        setToggleModalUser(!toggleModalUser);
        setIdOperation(id);
    };
    return (
        <div className={"wrapper__table-operation"}>
            <div className={"d-flex justify-content-center  flex-column"}>
                <MDBTable striped>
                    <MDBTableHead className={"wrapper__thead"}>
                        <tr>
                            {props.items.length !== 0 &&
                                props.items.map((item, index) => (
                                    <th key={index} scope="col">
                                        {props.header[item]}
                                    </th>
                                ))}
                            <th scope="col"></th>
                        </tr>
                    </MDBTableHead>
                    <MDBTableBody>
                        {props.data.length !== 0 ? (
                            props.data.map((item, index) => (
                                <tr className={"wrapper__tbody-body"} key={index}>
                                    {
                                        props.typeData === "content" ?
                                            props.items.map((id, index) => {
                                                var td
                                                if (id === "creator" ) {
                                                    item[id].map((creator, index) => {
                                                        td = <td key={index}>{creator.name}</td>;
                                                    })
                                                }else if(id === "portal"){
                                                    item[id].map((portal, index) => {
                                                        td = <td key={index}>{portal.name}</td>;
                                                    })
                                                }else if(id === "status"){
                                                    td = <td key={index}><span className={`${item[id] === false ? "Inactive__content":"active__content"} status__content`}></span>{item[id] === false ? "غیرفعال":"فعال"}</td>;
                                                }else{
                                                    td = <td key={index}>{item[id]}</td>;
                                                }
                                                //
                                                //  ?
                                                //
                                                //     :
                                                //     td = <td key={index}>{item[id]}</td>;
                                                // if (id === "title") {
                                                //     td = <td key={index}>{item[id]}</td>;
                                                // }
                                                return td
                                            })

                                            :
                                            props.items.map((id, index) => {
                                                return <td key={index}>{item[id]}</td>;
                                            })
                                    }

                                    <td>
                                        {/*{props.buttonOperation &&*/}
                                        {/*    props.buttonOperation.map((button, inde) => (*/}
                                        {/*        <MDBBtn*/}
                                        {/*            color={colorList[inde]}*/}
                                        {/*            key={inde}*/}
                                        {/*            onClick={() => Operation(button[1], item)}*/}
                                        {/*        >*/}
                                        {/*            {button[0]}*/}
                                        {/*        </MDBBtn>*/}
                                        {/*    ))}*/}
                                        <MDBBtn
                                            className='text-dark' color='light'
                                            onClick={() => Operation("user_edit", item)}
                                        >
                                            <MDBIcon fas icon="eye"/> مشاهده
                                        </MDBBtn>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td>ایتیمی یافت نشد</td>
                            </tr>
                        )}
                    </MDBTableBody>
                </MDBTable>
                <Pagination
                    className="pagination-bar"
                    url={props.url}
                    currentPage={parseInt(props.currentPage)}
                    totalCount={props.totalPage * 20}
                    pageSize={props.PageSize}
                    onPageChange={(page) => setCurrentPage(page)}
                />
            </div>
        </div>
    );
};

export default Table;