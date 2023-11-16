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
import { ApiWorkFlow } from "../../Api/Api";
import axios from "axios";
import { useState } from "react";

const EditFlowModal = ({
  toggleShow,
  showModal,
  setShowModal,
  flow,
  setEdited,
}) => {
  const token = localStorage.getItem("TOKEN");
  const [editClicked, setEditClicked] = useState(true);
  const [data, setData] = useState({
    name: flow.name,
    weight: flow.weight,
    logo: flow.logo,
    status: flow.status,
  });
  const changeHandler = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };
  const submitEdit = () => {
    var config = {
      method: "put",
      url: `${ApiWorkFlow}/v1/WorkFlow/workFlow/WorkFlowApi/editWorkFlow/`,
      data: {
        id: flow.id,
        name: data.name,
        weight: parseInt(data.weight),
        logo: data.logo,
        status: data.status,
      },
      headers: {
        "Content-Type": "application/json",

        Authorization: `Bearer ${token}`,
      },
    };

    axios(config).then((res) => {
      console.log(config.body);
      setEdited(true);
      toggleShow();
    });
  };

  return (
    <>
      <MDBModal show={showModal} setShow={setShowModal} tabIndex="-1">
        <MDBModalDialog centered>
          <MDBModalContent>
            <MDBModalHeader className={editClicked ? "bg-white" : "bg-primary"}>
              <MDBModalTitle className={editClicked && "text-secondary"}>
                مشاهده اطلاعات تیم{" "}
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
                disabled
                label="نام گروه جریان"
                value={data.name}
                type="text"
                name="name"
                onChange={changeHandler}
                className="mb-3"
              />
              <MDBRow className="mb-3">
                <MDBCol>
                  <MDBInput
                    disabled={editClicked}
                    label="وزن"
                    value={data.weight}
                    type="number"
                    name="weight"
                    onChange={changeHandler}
                    className="mt-2 mb-2"
                  />
                </MDBCol>
                <MDBCol className="my-auto">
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
                </MDBCol>
              </MDBRow>
              <MDBRow>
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
              </MDBRow>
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

export default EditFlowModal;
