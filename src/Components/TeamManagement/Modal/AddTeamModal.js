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


const sectionLeads = [
  { name: "backend", id: 1 },
  { name: "mobile", id: 2 },
  { name: "analyse", id: 3 },
  { name: "web", id: 4 },
  { name: "scrum", id: 5 },
  { name: "cto", id: 6 },
  { name: "productOwner", id: 7 },
];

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
    groupProject_id: "",
  });

  const changeHandler = (e) => {
    console.log(e.target.value);
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const [groupProjects, setGroupProjects] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("TOKEN");

    var config = {
      method: "get",
      url: `${ApiProject}v1/projectGroup/projectGroupApi/projectGroups/`,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
    axios(config)
      .then(function (res) {
        setGroupProjects(res.data.data);
      })
      .catch(function (error) {
        console.log(error);
      });
  }, []);

  const submitHandler = () => {
    var config = {
      method: "post",
      url: `${ApiWorkFlow}v1/team/teamAdminApi/addTeamAdmin/`,
      data: {
        name: data.name,
        description: data.description,
        groupProject_id: parseInt(data.groupProject_id),
        sectionLead: data?.sectionLead,
      },
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };

    axios(config)
      .then((res) => {
        res.data.code === 200
          ? toast.success(res.data.message)
          : toast.error(res.data.message);
      })
      .catch((error) => toast.error(error.response.data));
    setUpdateCounter(updateCounter + 1);
    setData({
      name: "",
      groupProject_id: "",
      description: "",
      sectionLead: "",
    });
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
                name="groupProject_id"
                value={data?.groupProject_id}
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
              </select>
            </div>
            <div>
              <select
                onChange={changeHandler}
                className="form-select mb-2"
                name="sectionLead"
                value={data?.sectionLead}
              >
                <option value="" disabled selected hidden>
                  section lead
                </option>
                {sectionLeads?.map((item, index) => (
                  <>
                    <option key={index} value={item.id}>
                      {item.name}
                    </option>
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
            <MDBBtn
              color="secondary"
              onClick={() => {
                setData({
                  name: "",
                  groupProject_id: "",
                  description: "",
                  sectionLead: "",
                });
                toggleShow();
              }}
            >
              انصراف
            </MDBBtn>
          </MDBModalFooter>
        </MDBModalContent>
      </MDBModalDialog>
    </MDBModal>
  );
};

export default AddTeamModal;
