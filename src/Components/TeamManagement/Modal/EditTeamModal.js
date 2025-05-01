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
  MDBTextArea,
} from "mdb-react-ui-kit";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { ApiProject, ApiWorkFlow } from "../../Api/Api";

const EditTeamModal = ({ toggleShow, showModal, setShowModal, team }) => {
  console.log(team);
  const token = localStorage.getItem("TOKEN");
  const [editClicked, setEditClicked] = useState(true);

  const [data, setData] = useState({
    name: team.name,
    status: team.status,
    description: team.description,
    groupProject_id:team?.groupProject_id
  });

  // const [groupProjects, setGroupProjects] = useState("");

  // useEffect(() => {
  //   const token = localStorage.getItem("TOKEN");

  //   var config = {
  //     method: "get",
  //     url: `${ApiProject}v1/projectGroup/projectGroupApi/projectGroups/`,
  //     headers: {
  //       Authorization: `Bearer ${token}`,
  //     },
  //   };
  //   axios(config)
  //     .then(function (res) {
  //       setGroupProjects(res.data.data);
  //     })
  //     .catch(function (error) {
  //       console.log(error);
  //     });
  // }, []);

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
        groupProject_id: parseInt(data.groupProject_id),
      },
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };

    axios(config)
      .then((res) => {
        toast.success(res.data.message);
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

              {/* <select
                onChange={changeHandler}
                className="form-select mb-2"
                name="groupProject_id"
                disabled={editClicked}
              >
                <option value="" disabled selected hidden>
                  گروه پروژه
                </option>
                {groupProjects &&
                  groupProjects?.map((item, index) => (
                    <>
                      <option key={index} value={item.id}>
                        {item.name}
                      </option>
                    </>
                  ))}
              </select> */}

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
