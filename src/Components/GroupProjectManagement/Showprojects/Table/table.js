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
        <MDBTable striped>
          <MDBTableHead className={"wrapper__thead"}>
            <tr>
              <th scope="col"> نام پروژه</th>
              <th scope="col">نام مدیر </th>
              <th scope="col">نوع</th>
              <th scope="col">تاریخ ایجاد </th>
              <th scope="col">عملیات</th>
              <th scope="col"></th>
             
             
            </tr>
          </MDBTableHead>
          <MDBTableBody>
            {props.data && props.data !== "" && props.data.length !== 0 ? (
              props.data.map((item, index) => (
                <tr className={"wrapper__tbody-body"} key={index}>
                  
                  <td>{item.name}</td>
                  <td>{item.modifiedAt}</td>
                  <td>{item.status}</td>
                  <td>{item.modifiedAt}</td>
                  {/* <td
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
                  </td> */}
                  <td>
                  <MDBBtn className="border border-warning border-2 text-black bg-warning mx-2">
                    <Link to={"/groupprojectmanagement/showproject/flowmanagement/70"}>
                      <div className="text-black">
                        <span> مدیریت جریان</span>
                      </div>
                    </Link>
                  </MDBBtn>
                  <MDBBtn
                    className="border border-warning border-2 text-black bg-warning "
                    onClick={function (event) {
                      setToggleModalContent(!toggleModalContent);
                      setItemLiset(["show"]);
                    }}
                  >
                    مشاهده
                  </MDBBtn>
                </td>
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
                <td>ایتیمی یافت نشد</td>
                <td>ایتیمی یافت نشد</td>
                <td>ایتیمی یافت نشد</td>
                <td>ایتیمی یافت نشد</td>
                <td>
                  <MDBBtn className="border border-warning border-2 text-black bg-warning mx-2">
                    <Link to={"/groupprojectmanagement/showproject/flowmanagement"}>
                      <div className="text-black">
                        <span> مدیریت جریان</span>
                      </div>
                    </Link>
                  </MDBBtn>
                  <MDBBtn
                    className="border border-warning border-2 text-black bg-warning "
                    onClick={function (event) {
                      setToggleModalContent(!toggleModalContent);
                      setItemLiset(["show"]);
                    }}
                  >
                    مشاهده
                  </MDBBtn>
                </td>
                <td> </td>
                <td> </td>
                <td> </td>
                <td> </td>
                <td> </td>
                <td> </td>
              </tr>
            )}
          </MDBTableBody>
        </MDBTable>
      </div>
    </div>
  );
};

export default Table;
