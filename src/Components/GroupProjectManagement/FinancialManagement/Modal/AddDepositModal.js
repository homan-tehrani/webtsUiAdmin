import React, { useEffect, useState } from "react";

import {
  MDBBtn,
  MDBModal,
  MDBModalDialog,
  MDBModalContent,
  MDBModalHeader,
  MDBModalTitle,
  MDBModalBody,
  MDBModalFooter,
  MDBIcon,
  MDBInput,
  MDBTextArea,
} from "mdb-react-ui-kit";
import { useCountState } from "../../../../providers/CountProvider";
import { ApiFinancial } from "../../../Api/Api";
import { toast } from "react-toastify";
import axios from "axios";

const AddDepositModal = ({ addCounter, setAddCounter }) => {
  const token = localStorage.getItem("TOKEN");
  const { stateModalContent, stateItemLiset } = useCountState();
  const [toggleModalContent, setToggleModalContent] = stateModalContent;
  const [itemLiset, setItemLiset] = stateItemLiset;
  const [data, setData] = useState({});
  const changeHandler = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const submitHandler = () => {
    var config = {
      method: "post",
      url: `${ApiFinancial}v1/project/projectDeposit/projectDepositApi/addProjectDeposit/`,
      data: {
        price: parseInt(data.price),
        description: data.description,
        projectGroupId: itemLiset[1],
      },
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
    axios(config)
      .then((res) =>
        res.data.code == 200
          ? toast.success(res.data.message)
          : toast.error(res.data.message)
      )
      .catch((error) => toast.error("خطا در اتصال"));
    setToggleModalContent(!toggleModalContent);
    setAddCounter(addCounter + 1);
  };

  return (
    <>
      <MDBModal staticBackdrop tabIndex="-1" show={toggleModalContent}>
        <MDBModalDialog centered>
          <MDBModalContent>
            <MDBModalHeader className="bg-primary">
              <MDBModalTitle>
                {itemLiset[0] === "add-deposit" && " افزودن گروه پروژه"}
              </MDBModalTitle>
              <MDBBtn
                className="btn-close btn-close-white"
                color="none"
                onClick={() => setToggleModalContent(!toggleModalContent)}
              ></MDBBtn>
            </MDBModalHeader>
            <MDBModalBody>
              {itemLiset[0] === "add-deposit" && (
                <>
                  <MDBInput
                    onChange={changeHandler}
                    value={data.price}
                    label="مبلغ"
                    name="price"
                    type="number"
                    className="mb-2"
                  />
                  <MDBTextArea
                    onChange={changeHandler}
                    value={data.description}
                    label="توضیحات"
                    name="description"
                    type="textarea"
                    rows={3}
                  />
                </>
              )}
            </MDBModalBody>
            <MDBModalFooter>
              {itemLiset[0] === "add-deposit" && (
                <MDBBtn onClick={submitHandler}>ثبت</MDBBtn>
              )}

              <MDBBtn
                color="secondary"
                onClick={() => setToggleModalContent(!toggleModalContent)}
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

export default AddDepositModal;
