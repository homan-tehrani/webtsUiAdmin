import axios from "axios";
import {
  MDBBtn,
  MDBModal,
  MDBModalBody,
  MDBModalContent,
  MDBModalDialog,
  MDBModalFooter,
} from "mdb-react-ui-kit";
import { useState } from "react";
import { toast } from "react-toastify";
import { postAddCategorySkillAPI } from "../../Api/Api";

const AddCategoryModal = ({
  openModal,
  setOpenModal,
  refreshData,
  mainSkill,
}) => {
  const token = "Bearer " + localStorage.getItem("TOKEN");
  const [data, setDate] = useState({ name: "" });
  const changeHandler = (e) => {
    setDate({ ...data, [e.target.name]: e.target.value });
  };

  const submitHandler = () => {
    const config = {
      method: "post",
      url: postAddCategorySkillAPI,
      data: {
        mainSkill_id: mainSkill?.id,
        name: data?.name,
        weight: parseInt(data?.weight),
      },
      headers: { Authorization: token },
    };

    axios(config)
      .then(function (res) {
        toast.success(res?.data?.message);
        refreshData(mainSkill?.id);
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
        <MDBModalDialog centered size="sm">
          <MDBModalContent style={{ borderRadius: "20px", textAlign: "right" }}>
            <div
              style={{ margin: "15px", fontWeight: "600", direction: "rtl" }}
            >
              افزودن دسته بندی به {mainSkill?.name}
            </div>
            <MDBModalBody>
              <div>
                <label style={{ marginRight: "5px" }}>نام</label>
                <input
                  name="name"
                  onChange={changeHandler}
                  value={data?.name}
                  style={{
                    border: "2px solid #F5F5F5",
                    width: "100%",
                    direction: "rtl",
                    borderRadius: "12px",
                    padding: "5px 10px",
                  }}
                />
              </div>
              <div>
                <label style={{ marginRight: "5px" }}>وزن</label>
                <input
                  name="weight"
                  onChange={changeHandler}
                  value={data?.weight}
                  type="number"
                  style={{
                    border: "2px solid #F5F5F5",
                    width: "100%",
                    direction: "rtl",
                    borderRadius: "12px",
                    padding: "5px 10px",
                  }}
                />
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
                  افزودن
                </MDBBtn>
              </div>
            </MDBModalFooter>
          </MDBModalContent>
        </MDBModalDialog>
      </MDBModal>
    </>
  );
};

export default AddCategoryModal;
