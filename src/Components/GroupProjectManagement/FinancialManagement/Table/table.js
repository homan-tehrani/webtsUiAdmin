import React from "react";
import {
  MDBBtn,
  MDBIcon,
  MDBTable,
  MDBTableBody,
  MDBTableHead,
} from "mdb-react-ui-kit";
import { useCountState } from "../../../../providers/CountProvider";
import { Link, useLocation, useNavigate } from "react-router-dom";

const Table = (props) => {
  const {
    stateDataForm,
    stateModalContent,
    stateItemLiset,
    stateIdData,
    stateSingleDataContent,
    stateModalUser,
  } = useCountState();
  const [toggleModalContent, setToggleModalContent] = stateModalContent;
  const [itemLiset, setItemLiset] = stateItemLiset;
  const [toggleModalUser, setToggleModalUser] = stateModalUser;

  const Operation = (id, status) => {
    setItemLiset([id, status]);
    setToggleModalUser(!toggleModalUser);
  };
  return (
    <div className={"wrapper__table-operation"}>
      <div className={"d-flex justify-content-center  flex-column"}>
        <MDBTable align="middle">
          <MDBTableHead className={"wrapper__thead"}>
            <tr>
              <th>#</th>
              <th scope="col"> نام</th>
              <th scope="col">تعداد سکه</th>
              <th scope="col">مبلغ</th>
              <th scope="col">تاریخ</th>
              <th scope="col"></th>
              <th scope="col"></th>
              <th scope="col"></th>
              <th scope="col"></th>
              <th scope="col"></th>
              <th scope="col"></th>
            </tr>
          </MDBTableHead>
          <MDBTableBody>
            {props.data && props.data !== "" && props.data.length !== 0 ? (
              props.data.map((item, index) => (
                <tr className={"wrapper__tbody-body border-bottom"} key={index}>
                  <td>{index+1}</td>
                  <td
                    className={`status__command status_${
                      item.status === 0 ? "pending" : ""
                    }${item.status === 1 ? "accept" : ""}${
                      item.status === 2 ? "reject" : ""
                    }`}
                  >
                    <span>
                      {item.status === 0
                        ? "درحال بررسی"
                        : item.status === 1
                        ? "تایید شده"
                        : "رد شده"}
                    </span>
                  </td>
                  <td>{item.comment}</td>
                  <td>{item.name}</td>
                  <td>{item.createdAt.date}</td>
                  <td>
                    <MDBBtn
                      id={"accept"}
                      color="light"
                      onClick={() => Operation(item.id, "show__accept")}
                    >
                      <MDBIcon far icon="check-circle" /> تایید کردن
                    </MDBBtn>
                    <MDBBtn
                      id={"reject"}
                      color="light"
                      onClick={() => Operation(item.id, "show__reject")}
                    >
                      <MDBIcon far icon="times-circle" /> رد کردن
                    </MDBBtn>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={10}>ایتیمی یافت نشد</td>
              </tr>
            )}
          </MDBTableBody>
        </MDBTable>
      </div>
    </div>
  );
};

export default Table;
