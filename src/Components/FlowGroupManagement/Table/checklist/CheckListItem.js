import { useState } from "react";
import {
  MDBTable,
  MDBTableHead,
  MDBTableBody,
  MDBBtn,
} from "mdb-react-ui-kit";
import DeleteCheckListItem from "../../Modal/CheckList/DeleetCheckListItem";
import EditCheckListItem from "../../Modal/CheckList/EditCheckListItem";
const CheckListItem = (props) => {
  const [flow, setFlow] = useState("");
  const [showFlowModal, setShowFlowModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [addModal, setAddModal] = useState(false);
  const deletetoggleShow = () => setShowDeleteModal(!showDeleteModal);
  const addtoggleShow = () => setAddModal(!addModal);
  const flowToggleShow = () => setShowFlowModal(!showFlowModal);


  return (
    <>
      <div className="wrapper__table-operation mt-4 ">
        <div className="d-flex justify-content-center flex-column">
          <MDBTable responsive align="middle">
            <MDBTableHead className="wrapper__thead">
              <tr>
                <th>#</th>
                <th scope="col">نام آیتم</th>
                <th scope="col">content id</th>
                <th scope="col">حذف</th>
                <th scope="col">عملیات</th>
              </tr>
            </MDBTableHead>
            <MDBTableBody className="wrapper__tbody-body">
              {props.flow.items ? (
                props.flow.items?.map((item, index) => {
                  return (
                    <tr key={item.id} className="border-bottom">
                      <th scope="row">{index + 1}</th>
                      <td>{item.name}</td>
                      <td>{item.content_id}</td>
                      <td>
                        <MDBBtn
                          onClick={function (e) {
                            setFlow(item);
                            deletetoggleShow();
                          }}
                          color="danger"
                        >
                          حذف
                        </MDBBtn>
                      </td>
                      <td>
                        <MDBBtn
                          onClick={function (e) {
                            setFlow(item);
                            flowToggleShow();
                          }}
                        >
                          ویرایش
                        </MDBBtn>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={6}> آیتمی یافت نشد</td>
                </tr>
              )}
            </MDBTableBody>
          </MDBTable>
        </div>
      </div>
      {showFlowModal && (
        <EditCheckListItem
          showModal={showFlowModal}
          setShowModal={setShowFlowModal}
          toggleShow={flowToggleShow}
          flow={flow}
        />
      )}
      {showDeleteModal && (
        <DeleteCheckListItem
          showModal={showDeleteModal}
          setShowModal={setShowDeleteModal}
          toggleShow={deletetoggleShow}
          flow={flow}
        />
      )}
    </>
  );
};

export default CheckListItem;