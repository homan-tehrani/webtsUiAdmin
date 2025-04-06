import axios from "axios";
import {
  MDBBtn,
  MDBInput,
  MDBModal,
  MDBModalBody,
  MDBModalContent,
  MDBModalDialog,
  MDBModalFooter,
  MDBModalHeader,
  MDBModalTitle,
} from "mdb-react-ui-kit";
import { useState } from "react";
import { toast } from "react-toastify";
import { useCountState } from "../../../../providers/CountProvider";
import { ApiSupervisor } from "../../../Api/Api";

const EditTaskItem = ({ toggleShow, showModal, setShowModal, flow }) => {
  const { stateLoad } = useCountState();
  const [load, setLoad] = stateLoad;
  const token = localStorage.getItem("TOKEN");
  const [editClicked, setEditClicked] = useState(true);
  const [data, setData] = useState({
    name: flow.name,
    weight: flow.weight,
    dayDefault: flow.dayDefault,
    id: flow.id,
    description: flow.description,
  });
  const changeHandler = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };
  const submitEdit = () => {
    var config = {
      method: "put",
      url: `${ApiSupervisor}v1/task/taskApi/editTaskItem/`,
      data: {
        id: flow.id,
        name: data.name,
        weight: data.weight,
        day: data.dayDefault,
      },
      headers: {
        "Content-Type": "application/json",

        Authorization: `Bearer ${token}`,
      },
    };

    axios(config)
      .then((res) => {
        toast.success(res.data.message);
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
        <MDBModalDialog centered size="fullscreen" style={{backgroundColor:"rgba(0, 0, 0, 0.5)"}}>
          <MDBModalContent style={{display:"flex",alignItems:"center",justifyContent:"center"}}>
            <div style={{width:"40%",minWidth:"500px",maxWidth:"800px",
              boxShadow:"0px 10px 15px -3px rgba(0,0,0,0.3)" ,borderRadius:"18px"
            }}>
              <MDBModalHeader className={editClicked ? "bg-white" : "bg-primary"} style={{borderRadius:" 18px 18px 0 0"}}>
                <MDBModalTitle className={editClicked && "text-secondary"}>
                  مشاهده اطلاعات آیتم تسک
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
                  label="نام  آیتم"
                  value={data.name}
                  type="text"
                  name="name"
                  onChange={changeHandler}
                  className="mb-3"
                />
                <MDBInput
                  disabled={editClicked}
                  label="وزن"
                  value={data.weight}
                  type="text"
                  name="weight"
                  onChange={changeHandler}
                  className="mb-3"
                />
                <MDBInput
                  disabled={editClicked}
                  label="توضیحات"
                  value={data.description}
                  type="text"
                  name="description"
                  onChange={changeHandler}
                  className="mb-3"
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
            </div>
          </MDBModalContent>
        </MDBModalDialog>
      </MDBModal>
    </>
  );
};
export default EditTaskItem;
