import React from "react";
import {
  MDBBtn,
  MDBIcon,
  MDBTable,
  MDBTableBody,
  MDBTableHead,
} from "mdb-react-ui-kit";
import { useCountState } from "../../../../../providers/CountProvider";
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
              <th scope="col"> مراحل جریان</th>
              <th scope="col"> جریان </th>
              <th scope="col"> وزن </th>
              <th scope="col">نام تیم </th>
              <th scope="col">عملیات</th>
            </tr>
          </MDBTableHead>
          <MDBTableBody>
            {props.data && props.data !== "" && props.data.length !== 0 ? (
              props.data.map((item, index) => (
                <tr className={"wrapper__tbody-body"} key={index}>
                  <td>{item.workFlow_id.name}</td>
                  <td>{item.workFlow_id.workFlowCategory.name}</td>
                  <td>{item.workFlow_id.weight}</td>
                  <td>
                    {item.teams.map((itemm, indexx) => (
                      <p className="badge badge-danger ">{itemm.name}</p>
                    ))}
                  </td>
                  <td>
                    <MDBBtn
                      className="border border-warning border-2 text-black bg-warning mx-2 "
                      onClick={function (event) {
                        setToggleModalContent(!toggleModalContent);
                        setItemLiset(["Team-assignment", item.id]);
                      }}
                    >
                      مدیریت تیم
                    </MDBBtn>
                    <MDBBtn
                      className="border border-warning border-2 text-black bg-warning "
                      onClick={function (event) {
                        setToggleModalContent(!toggleModalContent);
                        setItemLiset(["delete"]);
                      }}
                    >
                      حذف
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
                  <MDBBtn
                    className="border border-warning border-2 text-black bg-warning mx-2 "
                    onClick={function (event) {
                      setToggleModalContent(!toggleModalContent);
                      setItemLiset(["Team-assignment"]);
                    }}
                  >
                    مدیریت تیم
                  </MDBBtn>
                  {/* <MDBBtn
                    className="border border-warning border-2 text-black bg-warning mx-3 "
                    onClick={function (event) {
                      setToggleModalContent(!toggleModalContent);
                      setItemLiset(["show"]);
                    }}
                  >
                    مشاهده
                  </MDBBtn> */}
                  <MDBBtn
                    className="border border-warning border-2 text-black bg-warning "
                    onClick={function (event) {
                      setToggleModalContent(!toggleModalContent);
                      setItemLiset(["delete"]);
                    }}
                  >
                    حذف
                  </MDBBtn>
                </td>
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
