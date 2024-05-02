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
import { useCountState } from "../../../../providers/CountProvider";

const EditTask = ({ toggleShow, showModal, setShowModal, flow }) => {
  const { stateLoad } = useCountState();
  const [load, setLoad] = stateLoad;
  const token = localStorage.getItem("TOKEN");
  const [editClicked, setEditClicked] = useState(true);
  const [data, setData] = useState({
    name: flow.name,
    weight: flow.weight,
    description: flow.description,
    dayDefault: flow.dayDefault,
    functionName: flow.functionName,
  });
  const changeHandler = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };
  const submitEdit = () => {
    var config = {
      method: "put",
      url: `${ApiSupervisor}v1/task/taskApi/editTask/`,
      data: {
        id: flow._id,
        name: data.name,
        description: data.description,
        weight: data.weight,
        functionName: data.functionName,
        dayDefault: parseInt(data.dayDefault),
        workFlowName: flow.workFlow.name,
        workFlow_id: flow.workFlow.id,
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
            <MDBModalHeader className={editClicked ? "bg-white" : "bg-primary"}>
              <MDBModalTitle className={editClicked && "text-secondary"}>
                مشاهده اطلاعات تسک{" "}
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
                label="نام  تست"
                value={data.name}
                type="text"
                name="name"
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
              <MDBRow className="mb-3">
                <MDBCol>
                  <MDBInput
                    disabled={editClicked}
                    label="dayDefault"
                    value={data.dayDefault}
                    type="number"
                    name="dayDefault"
                    onChange={changeHandler}
                    className="mt-2 mb-2"
                  />
                </MDBCol>
                {/* <MDBCol className="my-auto">
                    <label className="text-sm">وضعیت:</label>
                    <MDBBtn
                      size="sm"
                      disabled={editClicked}
                      className={`mx-1 ${
                        data.status == 1 ? "bg-success" : "bg-secondary"
                      }`}
                      onClick={() =>
                        setData({
                          ...data,
                          status: 1,
                        })
                      }
                    >
                      فعال
                    </MDBBtn>
                    <MDBBtn
                      size="sm"
                      disabled={editClicked}
                      className={`${
                        data.status == 0 ? "bg-danger" : "bg-secondary"
                      }`}
                      onClick={() =>
                        setData({
                          ...data,
                          status: 0,
                        })
                      }
                    >
                      غیر فعال
                    </MDBBtn>
                  </MDBCol> */}
              </MDBRow>
              <MDBInput
                disabled={editClicked}
                label="functionName"
                value={data.functionName}
                type="text"
                name="functionName"
                onChange={changeHandler}
                className="mb-3"
              />
              <MDBInput
                disabled={editClicked}
                label="وزن"
                value={data.weight}
                type="number"
                name="weight"
                onChange={changeHandler}
                className="mb-3"
              />
              {/* <MDBRow>
                  <MDBCol className="col-1 my-auto">
                    <label className="text-sm">لوگو</label>
                  </MDBCol>
                  <MDBCol className="col-11">
                    <MDBFile
                      disabled={editClicked}
                      value={data.logo}
                      name="logo"
                      onChange={changeHandler}
                    />
                  </MDBCol>
                </MDBRow> */}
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
export default EditTask;
