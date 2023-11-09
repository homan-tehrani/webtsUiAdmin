import React from "react";
import {
  MDBBtn,
  MDBIcon,
  MDBTable,
  MDBTableBody,
  MDBTableHead,
  MDBSpinner,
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

  if (!props.data) {
    return (
      <MDBBtn disabled className="d-flex  bg-info text-black">
        <MDBSpinner size="sm" role="status" tag="span" className="me-2" />
        در حال بارگذاری لیست پروژه ها
      </MDBBtn>
    );
  }

  return (
    <div className={"wrapper__table-operation"}>
      <div className={"d-flex justify-content-center  flex-column"}>
        <MDBTable align="middle">
          <MDBTableHead className={"wrapper__thead"}>
            <tr>
              <th>#</th>
              <th scope="col"> نام پروژه</th>
              <th scope="col">نام مدیر </th>
              <th scope="col">نوع</th>
              <th scope="col">تاریخ ایجاد </th>
              <th scope="col">عملیات</th>
            </tr>
          </MDBTableHead>
          <MDBTableBody>
            {props.data && props.data !== "" && props.data.length !== 0 ? (
              props.data.map((item, index) => (
                <tr className={"wrapper__tbody-body border-bottom"} key={index}>
                  <td>{index + 1}</td>
                  <td>{item.name}</td>
                  <td>{item.manageUser_id}</td>
                  <td>{item.status}</td>
                  <td>{item.modifiedAt}</td>
                  <td>
                    <MDBBtn className="border border-warning border-2 text-black bg-warning mx-2">
                      <Link
                        to={`/groupprojectmanagement/showproject/flowmanagement/${item.id}`}
                      >
                        <div className="text-black">
                          <span> مدیریت جریان</span>
                        </div>
                      </Link>
                    </MDBBtn>
                    <MDBBtn
                      className="border border-warning border-2 text-black bg-warning "
                      onClick={function (event) {
                        setToggleModalContent(!toggleModalContent);
                        setItemLiset(["show", item]);
                      }}
                    >
                      {/* {console.log(item)} */}
                      مشاهده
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
                    <Link
                      to={
                        "/groupprojectmanagement/showproject/flowmanagement/70"
                      }
                    >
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
              </tr>
            )}
          </MDBTableBody>
        </MDBTable>
      </div>
    </div>
  );
};

export default Table;
