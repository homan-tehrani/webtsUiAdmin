import {
  MDBBtn,
  MDBModal,
  MDBModalDialog,
  MDBModalContent,
  MDBModalHeader,
  MDBModalTitle,
  MDBModalBody,
  MDBModalFooter,
  MDBInput,
  MDBFile,
  MDBRow,
  MDBCol,
} from "mdb-react-ui-kit";
import { ApiSupervisor } from "../../../Api/Api";
import axios from "axios";
import { useState } from "react";
import { toast } from "react-toastify";
import  { useCountState } from '../../../../providers/CountProvider'

const EditCheckListItem = ({ toggleShow, showModal, setShowModal, flow }) => {
  const { stateLoad } = useCountState()
  const [load, setLoad] = stateLoad 
  const token = localStorage.getItem("TOKEN");
  const [editClicked, setEditClicked] = useState(true);
  const [data, setData] = useState({
    name: flow.name,
    content_id: flow.content_id,
    functionName: flow.functionName,
  });
  const changeHandler = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };
  const submitEdit = () => {
    var config = {
      method: "put",
      url: `${ApiSupervisor}v1/checkList/checkListApi/editCheckListItem/`,
      data: {
        id: flow.id,
        type: 0 ,
        name: data.name,
        content_id: data.content_id,
      },
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    };

    axios(config).then((res) => {
        {toast.success(res.data.message)}
      setLoad(!load);
      toggleShow();
    })
    .catch((error) => {
      toast.error(error.response.data.message);
      console.log(error);
    });
    ;
  };

  return (
    <>
      <MDBModal show={showModal} setShow={setShowModal} tabIndex="-1">
        <MDBModalDialog centered>
          <MDBModalContent>
            <MDBModalHeader className={editClicked ? "bg-white" : "bg-primary"}>
              <MDBModalTitle className={editClicked && "text-secondary"}>
                مشاهده اطلاعات آیتم چک لیست
              </MDBModalTitle>
              {editClicked && (
                <MDBBtn
                  color="warning"
                  className="mx-4"
                  size="sm"
                  onClick={() => setEditClicked(!editClicked)}
                >
                  ویرایش
                </MDBBtn>
              )}
              <MDBBtn
                className={`btn-close ${!editClicked && "btn-close-white"}`}
                color="none"
                onClick={toggleShow}
              ></MDBBtn>
            </MDBModalHeader>
            <MDBModalBody>
              <MDBInput
                disabled={editClicked}
                label="نام آیتم"
                value={data.name}
                type="text"
                name="name"
                onChange={changeHandler}
                className="mb-3 py-2"
              />
              <MDBInput
                disabled={editClicked}
                label="content_id"
                value={data.content_id}
                type="number"
                name="content_id"
                onChange={changeHandler}
                className="mb-3 py-2"
              />
            </MDBModalBody>
            <MDBModalFooter>
              <MDBBtn
                className="ml-2"
                onClick={submitEdit}
                disabled={editClicked}
              >
                ذخیره کردن
              </MDBBtn>
              <MDBBtn
                color="secondary"
                onClick={toggleShow}
                disabled={editClicked}
              >
                انصراف
              </MDBBtn>
            </MDBModalFooter>
          </MDBModalContent>
        </MDBModalDialog>
      </MDBModal>
    </>
  );
};
export default EditCheckListItem;