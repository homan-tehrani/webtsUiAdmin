import {
  MDBBtn,
  MDBModal,
  MDBModalDialog,
  MDBModalContent,
  MDBModalHeader,
  MDBModalTitle,
  MDBModalBody,
  MDBModalFooter,
  MDBTextArea,
  MDBInput,
} from "mdb-react-ui-kit";
import { useState, useEffect } from "react";
import { ApiWorkFlow } from "../../Api/Api";
import axios from "axios";
import { toast } from "react-toastify";

const AddTeamModal = ({
  toggleShow,
  showModal,
  setShowModal,
  updateCounter,
  setUpdateCounter,
}) => {
  const token = localStorage.getItem("TOKEN");
  const [data, setData] = useState({
    name: "",
    description: "",
    workFlow_id: "",
  });
  const [flowOptions, setFlowOptions] = useState("");

  const changeHandler = (e) => {
    console.log(e.target.value);
    setData({ ...data, [e.target.name]: e.target.value });
  };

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
      .catch(function (error) {
        console.log(error);
      });
  }, []);

  const submitHandler = () => {
    setData({ name: "", workflow_id: "", description: "" });
    var config = {
      method: "post",
      url: `${ApiWorkFlow}v1/team/teamAdminApi/addTeamAdmin/`,
      data: {
        name: data.name,
        description: data.description,
        workFlow_id: parseInt(data.workFlow_id),
      },
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };

    axios(config)
      .then((res) => {
        res.data.code == 200
          ? toast.success(res.data.message)
          : toast.error(res.data.message);
      })
      .catch((error) => toast.error(error.response.data));
    setUpdateCounter(updateCounter + 1);
    toggleShow();
  };

  return (
    <MDBModal tabIndex="-1" show={showModal} setShow={setShowModal}>
      <MDBModalDialog centered>
        <MDBModalContent>
          <MDBModalHeader className="bg-primary">
            <MDBModalTitle>افزودن تیم</MDBModalTitle>
            <MDBBtn
              className="btn-close btn-close-white"
              color="none"
              onClick={toggleShow}
            ></MDBBtn>
          </MDBModalHeader>
          <MDBModalBody>
            <MDBInput
              className="mb-2"
              value={data.name}
              onChange={changeHandler}
              label="نام"
              name="name"
              type="text"
            />

            <div>
              <select
                onChange={changeHandler}
                className="form-select mb-2"
                name="workFlow_id"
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
            </div>
            <MDBTextArea
              value={data.description}
              onChange={changeHandler}
              label="توضیحات"
              name="description"
              rows={4}
            />
          </MDBModalBody>
          <MDBModalFooter>
            <MDBBtn onClick={submitHandler}>ثبت</MDBBtn>
            <MDBBtn color="secondary" onClick={toggleShow}>
              انصراف
            </MDBBtn>
          </MDBModalFooter>
        </MDBModalContent>
      </MDBModalDialog>
    </MDBModal>
  );
};

export default AddTeamModal;
