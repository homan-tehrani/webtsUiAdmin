import React from "react";
import {
  MDBBtn,
  MDBIcon,
  MDBTable,
  MDBTableBody,
  MDBTableHead,
} from "mdb-react-ui-kit";


const Table = ({ data }) => {

  const deleteHandler = () => {
    console.log("no api")
  }

  
  return (
    <div className={"wrapper__table-operation"}>
      <div className={"d-flex justify-content-center  flex-column"}>
        <MDBTable align="middle">
          <MDBTableHead className={"wrapper__thead"}>
            <tr>
              <th scope="col"> نام</th>
              <th scope="col"> توضیحات </th>
              <th scope="col">تاریخ ایجاد </th>
              <th scope="col">عملیات</th>
            </tr>
          </MDBTableHead>
          <MDBTableBody>
            {data && data !== "" && data.length !== 0 ? (
              data?.map((item, index) => (
                <tr className={"wrapper__tbody-body border-bottom"} key={index}>
                  <td>{item.name}</td>
                  <td>{item.description}</td>

                  <td>{item.createAt}</td>
                  <td>
                    <MDBBtn
                    size="sm"
                      className="bg-danger"
                      onClick={deleteHandler}
                    >
                      حذف
                    </MDBBtn>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4}>ایتیمی یافت نشد</td>
              </tr>
            )}
          </MDBTableBody>
        </MDBTable>
      </div>
    </div>
  );
};

export default Table;
