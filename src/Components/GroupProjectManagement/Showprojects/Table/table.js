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

const Table = ({ data }) => {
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

  if (!data) {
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
              <th scope="col"> نام فارسی پروژه</th>
              <th scope="col">نام مدیر </th>
              <th scope="col">دسته بندی</th>
              <th scope="col">نوع</th>
              <th scope="col">وضعیت</th>
              <th scope="col">تاریخ ایجاد </th>
              <th scope="col">عملیات</th>
            </tr>
          </MDBTableHead>
          <MDBTableBody className="wrapper__tbody-body">
            {data && data !== "" && data.length !== 0 ? (
              data.map((item, index) => (
                <tr className={"border-bottom"} key={index}>
                  <td>{index + 1}</td>
                  <td>{item.name}</td>
                  <td>{item.persian_name}</td>
                  <td>{item.manageUser_id}</td>
                  <td>
                    <div
                      className={`badge rounded-pill p-2 ${
                        item.categoryType == 1
                          ? "badge-warning"
                          : item.categoryType == 2
                          ? "badge-info"
                          : "badge-secondary"
                      }`}
                    >
                      {item.categoryType == 1
                        ? "Backend"
                        : item.categoryType == 2
                        ? "Frontend"
                        : "دسته بندی نشده"}
                    </div>
                  </td>
                  <td>
                    {item.type == 0
                      ? "Django"
                      : item.type == 1
                      ? "FastApi"
                      : item.type == 2
                      ? "Laravel"
                      : item.type == 3
                      ? "React"
                      : item.type == 4
                      ? "Flutter"
                      : "دسته بندی نشده"}
                  </td>
                  <td>
                    {item.status == 0 ? (
                      <div className="badge badge-danger rounded-pill p-2">
                        غیرفعال
                      </div>
                    ) : item.status == 1 ? (
                      <div className="badge badge-success rounded-pill p-2">
                        فعال
                      </div>
                    ) : (
                      <div className="badge rounded-pill p-2">نامشخص</div>
                    )}
                  </td>
                  <td>{item.modifiedAt}</td>
                  <td>
                    <Link
                      to={`/groupprojectmanagement/showproject/flowmanagement/${item.id}/${item.type}`}
                    >
                      <MDBBtn> مدیریت جریان</MDBBtn>
                    </Link>
                    <MDBBtn
                      onClick={function (event) {
                        setToggleModalContent(!toggleModalContent);
                        setItemLiset(["show", item]);
                      }}
                    >
                      مشاهده
                    </MDBBtn>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={5}>ایتیمی یافت نشد</td>
              </tr>
            )}
          </MDBTableBody>
        </MDBTable>
      </div>
    </div>
  );
};

export default Table;
