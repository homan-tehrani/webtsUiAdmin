import {
  MDBBtn,
  MDBModal,
  MDBModalDialog,
  MDBModalContent,
  MDBModalHeader,
  MDBModalTitle,
  MDBModalBody,
  MDBModalFooter,
} from "mdb-react-ui-kit";
import { ApiSupervisor } from "../../../Api/Api";
import axios from "axios";
import { useState } from "react";
import { toast } from "react-toastify";
import { useCountState } from "../../../../providers/CountProvider";
const DeleteCheckListItem = ({ toggleShow, showModal, setShowModal, flow }) => {
  const { stateLoad } = useCountState();
  const [load, setLoad] = stateLoad;
  const token = localStorage.getItem("TOKEN");
  const [editClicked, setEditClicked] = useState(true);
  const [data, setData] = useState({
    id: flow._id,
  });
  const submitEdit = () => {
    var config = {
      method: "delete",
      url: `${ApiSupervisor}v1/checkList/checkListApi/deleteCheckListItem/`,
      data: {
        id: flow.id,
      },
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    };
    axios(config)
      .then((res) => {
        {
          toast.success(res.data.message);
        }
        setLoad(!load);
        toggleShow();
      })

      .catch((error) => {
        toast.error(error.response.data.message);
        console.log(error);
      });
  };

  return (
    <>
      <MDBModal show={showModal} setShow={setShowModal} tabIndex="-1">
        <MDBModalDialog centered>
          <MDBModalContent>
            <MDBModalHeader className={"bg-primary"}>
              <MDBModalTitle>حذف آیتم</MDBModalTitle>
              <MDBBtn
                className={`btn-close ${!editClicked && "btn-close-white"}`}
                color="none"
                onClick={toggleShow}
              ></MDBBtn>
            </MDBModalHeader>
            <MDBModalBody>
              <span>آیا میخواهید آیتم حذف شود ؟</span>
            </MDBModalBody>
            <MDBModalFooter>
              <MDBBtn className="ml-2" onClick={submitEdit}>
                حذف کردن
              </MDBBtn>
              <MDBBtn color="secondary" onClick={toggleShow}>
                انصراف
              </MDBBtn>
            </MDBModalFooter>
          </MDBModalContent>
        </MDBModalDialog>
      </MDBModal>
    </>
  );
};
export default DeleteCheckListItem;
