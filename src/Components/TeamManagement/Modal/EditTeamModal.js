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
  MDBTextArea,
} from "mdb-react-ui-kit";
import { useState, useEffect } from "react";
import { ApiWorkFlow } from "../../Api/Api";
import axios from "axios";
import { toast } from "react-toastify";

const EditTeamModal = ({ toggleShow, showModal, setShowModal, team }) => {
  console.log(team);
  const token = localStorage.getItem("TOKEN");
  const [editClicked, setEditClicked] = useState(true);
  const [flowOptions, setFlowOptions] = useState("");
  const [data, setData] = useState({
    name: team.name,
    status: team.status,
    description: team.description,
  });

  useEffect(() => {
    var config = {
      method: "get",
      url: `${ApiWorkFlow}v1/WorkFlow/workFlow/WorkFlowApi/WorkFlows/?isStart=0`,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
    axios(config)
      .then(function (res) {
        setFlowOptions(res.data.data);
      })
      .catch((error) => toast.error(error.response.data));
  }, []);

  const changeHandler = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const submitEdit = () => {
    var config = {
      method: "put",
      url: `${ApiWorkFlow}v1/team/teamAdminApi/editTeamAdmin/`,
      data: {
        id: team.id,
        name: data.name,
        status: parseInt(data.status),
        description: data.description,
        workFlow_id: parseInt(data.workFlow_id),
      },
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };

    axios(config)
      .then((res) => {
        {
          res.data.code == 200
            ? toast.success(res.data.message)
            : toast.error(res.data.message);
        }
      })
      .catch((error) => toast.error(error.response.data));
    toggleShow();
  };

  return (
    <>
      <MDBModal show={showModal} setShow={setShowModal} tabIndex="-1">
        <MDBModalDialog>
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
                label="نام تیم"
                value={data.name}
                type="text"
                name="name"
                onChange={changeHandler}
                className="mb-3"
                disabled={editClicked}
              />
              <div className="d-flex mb-3">
                <label className="text-sm my-auto me-3">وضعیت:</label>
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
              </div>

              <select
                onChange={changeHandler}
                className="form-select mb-2"
                name="workFlow_id"
                disabled={editClicked}
              >
                <option value="" disabled selected hidden>
                  جریان
                </option>
                {flowOptions &&
                  flowOptions?.map((item, index) => (
                    <>
                      <option
                        key={index}
                        value={item.id}
                        disabled
                        className="bg-secondary"
                      >
                        {item.name}
                      </option>

                      {item.items.map((innerItem, innerIndex) => (
                        <>
                          <option
                            onClick={changeHandler}
                            key={innerIndex}
                            value={innerItem.id}
                          >
                            {innerItem.name}
                          </option>
                        </>
                      ))}
                    </>
                  ))}
              </select>

              <MDBTextArea
                value={data.description}
                onChange={changeHandler}
                label="توضیحات"
                name="description"
                rows={4}
                disabled={editClicked}
              />
            </MDBModalBody>

            <MDBModalFooter>
              {!editClicked && (
                <>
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
                </>
              )}
            </MDBModalFooter>
          </MDBModalContent>
        </MDBModalDialog>
      </MDBModal>
    </>
  );
};

export default EditTeamModal;
