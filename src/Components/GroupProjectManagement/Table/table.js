import React from "react";
import {
  MDBBtn,
  MDBIcon,
  MDBTable,
  MDBTableBody,
  MDBTableHead,
} from "mdb-react-ui-kit";
import { useCountState } from "../../../providers/CountProvider";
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
              <th scope="col">نام</th>
              <th scope="col">نام مشتری</th>
              <th scope="col">تاریخ ایجاد</th>
              <th scope="col">عملیات</th>
            </tr>
          </MDBTableHead>
          <MDBTableBody>
            {props.data && props.data !== "" && props.data.length !== 0 ? (
              props.data.map((item, index) => (
                <tr className={"wrapper__tbody-body"} key={index}>
                  <td>{item.name}</td>
                  <td>{item.id}</td>
                  <td>{item.createdAt}</td>
                  <td>
                    <MDBBtn className="border border-warning border-2 text-black bg-warning mx-2">
                      <Link to={`/groupprojectmanagement/showproject/${item.id}`}>
                        <div className="text-black">
                          <span>نمایش پروژه ها</span>
                        </div>
                      </Link>
                    </MDBBtn>
                    <MDBBtn className="border border-warning border-2 text-black bg-warning mx-2">
                      <Link to={"/groupprojectmanagement/financialmanagement"}>
                        <div className="text-black">
                          <span> مدیریت مالی</span>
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
              ))
            ) : (
              <tr>
                <td>ایتیمی یافت نشد</td>
                <td>ایتیمی یافت نشد</td>
                <td>ایتیمی یافت نشد</td>
                <td>
                  <MDBBtn className="border border-warning border-2 text-black bg-warning mx-2">
                    <Link to={"/groupprojectmanagement/showproject"}>
                      <div className="text-black">
                        <span>نمایش پروژه ها</span>
                      </div>
                    </Link>
                  </MDBBtn>
                  <MDBBtn className="border border-warning border-2 text-black bg-warning mx-2">
                    <Link to={"/groupprojectmanagement/financialmanagement"}>
                      <div className="text-black">
                        <span> مدیریت مالی</span>
                      </div>
                    </Link>
                  </MDBBtn>
                  <MDBBtn
                    className="border border-warning border-2 text-black bg-warning "
                    onClick={function (event) {
                      setToggleModalContent(!toggleModalContent);
                      setItemLiset(["show"]);
                    }}>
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
