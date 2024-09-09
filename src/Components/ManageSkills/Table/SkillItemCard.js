import { MDBBadge, MDBBtn, MDBIcon } from "mdb-react-ui-kit";
import { useState } from "react";
import { FiEdit2, FiUser } from "react-icons/fi";
import AddLevelModal from "../Modal/AddLevelModal";
import EditCategoryModal from "../Modal/EditCategoryModal";
import AddSkillModal from "../Modal/AddSkillModal";
import EditLevelModal from "../Modal/EditLevelModal";
import EditSkillModal from "../Modal/EditSkillModal";
import AssignSkillModal from "../Modal/AssignSkillModal";

const SkillItemCard = ({ category, refreshData, mainSkillId }) => {
  const [addLevelModalOpen, setAddLevelModalOpen] = useState(false);
  const [addSkillModalOpen, setAddSkillModalOpen] = useState(false);
  const [editCategoryModalOpen, setEditCategoryModalOpen] = useState(false);
  const [editLevelModalOpen, setEditLevelModalOpen] = useState(false);
  const [editSkillModalOpen, setEditSkillModalOpen] = useState(false);
  const [assignSkillModalOpen, setAsignSkillModalOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(undefined);
  const [selectedLevel, setSelectedLevel] = useState(undefined);
  const [selectedSkill, setSelectedSkill] = useState(undefined);

  return (
    <>
      <div
        onClick={(e) => e.stopPropagation()}
        style={{
          borderRadius: "20px",
          display: "flex",
          flexDirection: "column",
          alignItems: "start",
          justifyContent: "center",
          gap: 5,
          backgroundColor: "#fff",
          padding: "20px",
          marginBottom: "20px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 40,
            width: "100%",
          }}
        >
          <div
            style={{
              fontWeight: "600",
              fontSize: "16px",
              color: "#111827",
            }}
          >
            {category?.name}
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div>
              <MDBBtn
                size="sm"
                floating
                className="shadow-0 errorBtn"
                onMouseOver={(e) => {
                  e.currentTarget.style.backgroundColor = "#E2EAF7";
                  e.currentTarget.querySelector("svg").style.color = "#2F5AA2";
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.backgroundColor = "transparent";
                  e.currentTarget.querySelector("svg").style.color = "#2F5AA2";
                }}
                style={{
                  color: "#2F5AA2",
                  backgroundColor: "transparent",
                }}
                onClick={(e) => {
                  setSelectedCategory(category);
                  setEditCategoryModalOpen(true);
                }}
              >
                <FiEdit2 style={{ color: "#2F5AA2" }} />
              </MDBBtn>
            </div>
            <div>
              <MDBIcon
                fas
                icon="plus"
                color="secondary"
                onClick={() => {
                  setSelectedCategory(category);
                  setAddLevelModalOpen(true);
                }}
                style={{ cursor: "pointer" }}
                className="plusBtn"
              />
            </div>
          </div>
        </div>
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: 5,
          }}
        >
          {category?.level?.map((level, index) => {
            return (
              <div
                style={{
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  flexDirection: "column",
                  borderBottom: `${
                    category?.level?.length !== index + 1 && "2px solid #F5F5F5"
                  }`,
                  padding: "8px",
                  gap: 5,
                }}
              >
                <div
                  style={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "8px",
                    gap: 5,
                  }}
                >
                  <div style={{ fontSize: "15px" }}> {level?.name}</div>
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                    }}
                  >
                    <div>
                      <MDBIcon
                        fas
                        icon="plus"
                        color="secondary"
                        onClick={() => {
                          setSelectedLevel(level);
                          setAddSkillModalOpen(true);
                        }}
                        style={{ cursor: "pointer", fontSize: "12px" }}
                        className="plusBtn"
                      />
                    </div>
                    <div>
                      <MDBBtn
                        size="sm"
                        floating
                        className="shadow-0 errorBtn"
                        onMouseOver={(e) => {
                          e.currentTarget.style.backgroundColor = "#E2EAF7";
                          e.currentTarget.querySelector("svg").style.color =
                            "#2F5AA2";
                        }}
                        onMouseOut={(e) => {
                          e.currentTarget.style.backgroundColor = "transparent";
                          e.currentTarget.querySelector("svg").style.color =
                            "#2F5AA2";
                        }}
                        style={{
                          color: "#2F5AA2",
                          backgroundColor: "transparent",
                        }}
                        onClick={(e) => {
                          setSelectedLevel(level);
                          setEditLevelModalOpen(true);
                        }}
                      >
                        <FiEdit2 style={{ color: "#2F5AA2" }} />
                      </MDBBtn>
                    </div>
                  </div>
                </div>
                <div
                  style={{
                    display: "flex",
                    gap: 5,
                    alignItems: "center",
                    flexWrap: "wrap",
                    justifyContent: "start",
                    width: "100%",
                  }}
                >
                  {level?.skill?.map((skill) => {
                    return (
                      <MDBBadge
                        light
                        style={{
                          display: "flex",
                          gap: 50,
                          alignItems: "center",
                          padding: "2px 2px 2px 10px",
                          borderRadius: "20px 50px 50px 20px",
                          backgroundColor: "#f2f2f2",
                          color: "#4f4f4f",
                        }}
                      >
                        <div>{skill?.name}</div>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                          }}
                        >
                          <MDBBtn
                            size="sm"
                            floating
                            className="shadow-0 errorBtn"
                            onMouseOver={(e) => {
                              e.currentTarget.style.backgroundColor = "#E2EAF7";
                              e.currentTarget.querySelector("svg").style.color =
                                "#2F5AA2";
                            }}
                            onMouseOut={(e) => {
                              e.currentTarget.style.backgroundColor =
                                "transparent";
                              e.currentTarget.querySelector("svg").style.color =
                                "#4f4f4f";
                            }}
                            style={{
                              backgroundColor: "transparent",
                            }}
                            onClick={(e) => {
                              setSelectedSkill(skill);
                              setEditSkillModalOpen(true);
                            }}
                          >
                            <FiEdit2 style={{ color: "#4f4f4f" }} />
                          </MDBBtn>
                          <MDBBtn
                            size="sm"
                            floating
                            className="shadow-0 errorBtn"
                            onMouseOver={(e) => {
                              e.currentTarget.style.backgroundColor = "#E2EAF7";
                              e.currentTarget.querySelector("svg").style.color =
                                "#2F5AA2";
                            }}
                            onMouseOut={(e) => {
                              e.currentTarget.style.backgroundColor =
                                "transparent";
                              e.currentTarget.querySelector("svg").style.color =
                                "#4f4f4f";
                            }}
                            style={{
                              backgroundColor: "transparent",
                            }}
                              onClick={(e) => {
                                setSelectedSkill(skill);
                                setAsignSkillModalOpen(true);
                              }}
                          >
                            <FiUser style={{ color: "#4f4f4f" }} />
                          </MDBBtn>
                        </div>
                      </MDBBadge>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {editCategoryModalOpen && (
        <EditCategoryModal
          openModal={editCategoryModalOpen}
          setOpenModal={setEditCategoryModalOpen}
          category={selectedCategory}
          refreshData={refreshData}
          mainSkillId={mainSkillId}
        />
      )}

      {addLevelModalOpen && (
        <AddLevelModal
          openModal={addLevelModalOpen}
          setOpenModal={setAddLevelModalOpen}
          category={selectedCategory}
          refreshData={refreshData}
          mainSkillId={mainSkillId}
        />
      )}
      {editLevelModalOpen && (
        <EditLevelModal
          openModal={editLevelModalOpen}
          setOpenModal={setEditLevelModalOpen}
          level={selectedLevel}
          refreshData={refreshData}
          mainSkillId={mainSkillId}
        />
      )}

      {addSkillModalOpen && (
        <AddSkillModal
          openModal={addSkillModalOpen}
          setOpenModal={setAddSkillModalOpen}
          level={selectedLevel}
          refreshData={refreshData}
          mainSkillId={mainSkillId}
        />
      )}
      {editSkillModalOpen && (
        <EditSkillModal
          openModal={editSkillModalOpen}
          setOpenModal={setEditSkillModalOpen}
          skill={selectedSkill}
          refreshData={refreshData}
          mainSkillId={mainSkillId}
        />
      )}

      {assignSkillModalOpen && (
        <AssignSkillModal
          openModal={assignSkillModalOpen}
          setOpenModal={setAsignSkillModalOpen}
          skill={selectedSkill}
          refreshData={refreshData}
          mainSkillId={mainSkillId}
        />
      )}
    </>
  );
};

export default SkillItemCard;
