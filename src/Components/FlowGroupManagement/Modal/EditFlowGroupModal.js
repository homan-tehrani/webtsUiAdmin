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

const EditFlowGroupModal = ({
  toggleShow,
  showModal,
  setShowModal,
  flowGroup,
  setEdited,
}) => {
  const token = localStorage.getItem("TOKEN");
  const [editClicked, setEditClicked] = useState(true);
  const [data, setData] = useState({ ...flowGroup });
  const changeHandler = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const submitEdit = () => {
    var form_data = new FormData();

    for (var key in data) {
      form_data.append(key, data[key]);
    }

    var config = {
      method: "put",
      url: `${ApiWorkFlow}/v1/WorkFlow/workFlow/WorkFlowApi/editWorkFlow/`,
      data: form_data,
      headers: {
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
                {editClicked ? " مشاهده گروه جریان" : "ویرایش گروه جریان"}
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
                value={data.name ? data.name : ""}
                type="text"
                name="name"
                onChange={changeHandler}
                className="mb-3"
              />
              <MDBInput
                disabled={editClicked}
                label="نام ارجاع"
                value={data.refrenceFlow ? data.refrenceFlow : ""}
                type="number"
                name="refrenceFlow"
                onChange={changeHandler}
                className="mb-3"
              />
              <MDBRow className="mb-3">
                <MDBCol>
                  <MDBInput
                    disabled={editClicked}
                    label="نوع"
                    value={data.type ? data.type : ""}
                    type="number"
                    name="type"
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
                    // value={data.image}
                    name="image"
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

export default EditFlowGroupModal;
