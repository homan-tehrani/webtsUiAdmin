import axios from "axios";
import { MDBAccordion, MDBAccordionItem, MDBIcon } from "mdb-react-ui-kit";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { getMainSkillAPI, getMainSkillsAPI } from "../../Api/Api";
import Loading from "../../common/loading/Loading";
import AddCategoryModal from "../Modal/AddCategoryModal";
import SkillItemCard from "./SkillItemCard";
import "./style.css";

const Table = () => {
  const token = localStorage.getItem("TOKEN");
  const [mainSkills, setMainSkills] = useState(undefined);
  const [skillItems, setSkillItems] = useState(undefined);
  const [activeItem, setActiveItem] = useState(null);
  const [addCategoryModalOpen, setAddCategoryModalOpen] = useState(false);
  const [selectedMainSkill, setSelectedMainSkill] = useState(undefined);

  useEffect(() => {
    const config = {
      method: "get",
      url: getMainSkillsAPI,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
    axios(config)
      .then((res) => {
        setMainSkills(res.data.data);
      })
      .catch((error) => {
        toast.error(error?.response?.data?.message);
      });
  }, [token]);

  const getSkillItems = (id) => {
    setSkillItems(undefined);
    setActiveItem(id);
    const config = {
      method: "get",
      url: getMainSkillAPI + `?id=${id}`,
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };
    axios(config)
      .then((res) => {
        setSkillItems(res.data.data);
      })
      .catch((error) => {
        toast.error(error?.response?.data?.message);
      });
  };

  useEffect(() => {
    if (activeItem) {
      setTimeout(() => {
        window.dispatchEvent(new Event("resize"));
      }, 100);
    }
  }, [skillItems, activeItem]);

  if (!mainSkills) {
    return <Loading title={"در حال بارگذاری لیست مهارت‌ها"} />;
  }

  return (
    <>
      <div
        className="wrapper__table-operation"
        style={{ direction: "ltr", overflow: "auto", maxHeight: "82vh" }}
      >
        <div className="d-flex justify-content-center flex-column">
          <MDBAccordion borderless flush>
            {mainSkills.length !== 0 ? (
              mainSkills.map((mainSkill) => (
                <MDBAccordionItem
                  btnClassName="accBtn"
                  collapseId={mainSkill.id}
                  headerTitle={
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 5,
                        width: "100%",
                      }}
                    >
                      <span style={{ width: "97%", textAlign: "left" }}>
                        {mainSkill.name}
                      </span>
                      <div>
                        <MDBIcon
                          fas
                          icon="plus"
                          // color="secondary"
                          onClick={(e) => {
                            setAddCategoryModalOpen(true);
                            e.stopPropagation();
                            setSelectedMainSkill(mainSkill);
                          }}
                          style={{ cursor: "pointer", fontSize: "14px" }}
                          className="plusBtn"
                        />
                      </div>
                    </div>
                  }
                  key={mainSkill?.id}
                  onClick={() => {
                    getSkillItems(mainSkill?.id);
                  }}
                  show={activeItem === mainSkill?.id}
                  style={{
                    boxShadow: "0px 0px 15px -4px rgba(0,0,0,0.1)",
                    marginTop: "10px",
                    borderRadius: "18px",
                    backgroundColor: "#DFE7F6",
                    height: "auto",
                  }}
                >
                  {skillItems && activeItem === mainSkill.id ? (
                    skillItems.category.length !== 0 ? (
                      skillItems.category.map((category) => (
                        <SkillItemCard
                          category={category}
                          key={category.id}
                          refreshData={getSkillItems}
                          mainSkillId = {mainSkill.id}
                        />
                      ))
                    ) : (
                      <div>هیچ مهارتی در این بخش یافت نشد!</div>
                    )
                  ) : (
                    <Loading title={"در حال بارگذاری"} />
                  )}
                </MDBAccordionItem>
              ))
            ) : (
              <div
                style={{
                  display: "flex",
                  width: "100%",
                  justifyContent: "center",
                  alignItems: "center",
                }}
              >
                مهارتی یافت نشد!
              </div>
            )}
          </MDBAccordion>
          {addCategoryModalOpen && (
            <AddCategoryModal
              mainSkill={selectedMainSkill}
              openModal={addCategoryModalOpen}
              setOpenModal={setAddCategoryModalOpen}
              refreshData = {getSkillItems}
            />
          )}
        </div>
      </div>
    </>
  );
};

export default Table;
