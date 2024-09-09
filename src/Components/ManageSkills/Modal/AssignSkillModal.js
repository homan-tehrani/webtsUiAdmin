import axios from "axios";
import {
  MDBBtn,
  MDBModal,
  MDBModalBody,
  MDBModalContent,
  MDBModalDialog,
  MDBModalFooter,
} from "mdb-react-ui-kit";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import {
  getUsersAPI,
  postAddUserSkillAPI,
  putEditSkillAPI,
} from "../../Api/Api";

const AssignSkillModal = ({
  openModal,
  setOpenModal,
  refreshData,
  skill,
  mainSkillId,
}) => {
  const token = "Bearer " + localStorage.getItem("TOKEN");

  const [data, setDate] = useState({
    name: skill?.name,
    weight: skill?.weight,
  });

  const [users, setUsers] = useState(undefined);

  const changeHandler = (e) => {
    setDate({ ...data, [e.target.name]: e.target.value });
  };

  useEffect(() => {
    const config = {
      method: "get",
      url: getUsersAPI,
      headers: { Authorization: token },
    };

    axios(config)
      .then(function (res) {
        setUsers(res?.data?.data);
      })
      .catch(function (error) {
        toast.error(error.response?.data?.message);
      });
  }, [token]);

  const submitHandler = () => {
    const config = {
      method: "post",
      url: postAddUserSkillAPI,
      data: {
        skill_id: skill?.id,
        user_id: data?.user_id,
        type: data?.type,
      },
      headers: { Authorization: token },
    };

    axios(config)
      .then(function (res) {
        toast.success(res?.data?.message);
        refreshData(mainSkillId);
        setOpenModal(false);
      })
      .catch(function (error) {
        toast.error(error.response?.data?.message);
      });
  };

  return (
    <>
      <MDBModal
        show={openModal}
        onHide={() => setOpenModal(false)}
        tabIndex="-1"
        onClick={(e) => e.stopPropagation()}
      >
        <MDBModalDialog centered size="md">
          <MDBModalContent style={{ borderRadius: "20px", textAlign: "right" }}>
            <div
              style={{ margin: "15px", fontweight: "600", direction: "rtl" }}
            >
              اختصاص مهارت {skill?.name} به کاربر
            </div>
            <MDBModalBody>
              <div>
                <label style={{ marginRight: "5px" }}>کاربر</label>
                <select
                  name="user_id"
                  onChange={changeHandler}
                  value={data?.user_id}
                  style={{
                    border: "2px solid #F5F5F5",
                    width: "100%",
                    direction: "rtl",
                    borderRadius: "12px",
                    padding: "5px 10px",
                  }}
                >
                  <option disabled selected hidden>
                    انتخاب کنید
                  </option>
                  {users?.map((user) => {
                    return (
                      <option value={user?.id} style={{ width: "98%" }}>
                        {user?.name}
                      </option>
                    );
                  })}
                </select>
              </div>
              <div>
                <label style={{ marginRight: "5px" }}>نوع</label>
                <select
                  name="type"
                  onChange={changeHandler}
                  value={data?.type}
                  style={{
                    border: "2px solid #F5F5F5",
                    width: "100%",
                    direction: "rtl",
                    borderRadius: "12px",
                    padding: "5px 10px",
                  }}
                >
                  <option disabled selected hidden>
                    انتخاب کنید
                  </option>
                  <option value={0}>disable</option>
                  <option value={1}>learning</option>
                  <option value={2}>intern</option>
                  <option value={3}>expert</option>
                </select>
              </div>
            </MDBModalBody>
            <MDBModalFooter className="p-2">
              <div
                style={{
                  display: "flex",
                  width: "100%",
                  alignItems: "center",
                  gap: 5,
                  justifyContent: "center",
                }}
              >
                <MDBBtn
                  color="secondary"
                  size="sm"
                  style={{ borderRadius: "8px", width: "45%" }}
                  onClick={() => setOpenModal(false)}
                >
                  انصراف
                </MDBBtn>
                <MDBBtn
                  className="shadow-0"
                  size="sm"
                  style={{ borderRadius: "8px", width: "55%" }}
                  onClick={submitHandler}
                >
                  اختصاص
                </MDBBtn>
              </div>
            </MDBModalFooter>
          </MDBModalContent>
        </MDBModalDialog>
      </MDBModal>
    </>
  );
};

export default AssignSkillModal;
