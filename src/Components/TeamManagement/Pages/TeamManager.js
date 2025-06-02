import axios from "axios";
import { MDBBtn } from "mdb-react-ui-kit";
import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { ApiProject } from "../../Api/Api";
import Sidebar from "../../Sidebar/Sidebar";
import Breadcrumbs from "../../Temp/Breadcrump/Breadcrump";
import AddTeamModal from "../Modal/AddTeamModal";
import TeamsList from "../Table/TeamsList";

const sectionLeads = [
  { name: "backend", id: 1 },
  { name: "mobile", id: 2 },
  { name: "analyse", id: 3 },
  { name: "web", id: 4 },
  { name: "scrum", id: 5 },
  { name: "cto", id: 6 },
  { name: "productOwner", id: 7 },
];

const TeamManager = () => {
  document.title = "مدیریت تیم ها";
  const [updateCounter, setUpdateCounter] = useState(0);
  const [showAddTeamModal, setShowAddTeamModal] = useState(false);
  const addTeamToggleShow = () => setShowAddTeamModal(!showAddTeamModal);
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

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

  return (
    <div className="row wrapper_page">
      <div className="col-xl-2 col-lg-3 col-md-12 col-sm-12 pr-0 pl-0">
        <Sidebar />
      </div>

      <div className="col-xl-10 col-lg-9 col-md-12 col-sm-12 py-2">
        <div
          className=" bg-white h-full w-full rounded p-3"
          style={{ height: "100%" }}
        >
          <Breadcrumbs
            Breadcrumb={[["مدیریت تیم ها", "/admin/team-management"]]}
          />
          <div
            style={{
              width: "100%",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <MDBBtn
              className="border border-info border-2 text-info bg-white "
              onClick={addTeamToggleShow}
            >
              + افزودن تیم
            </MDBBtn>
            <div style={{display:"flex",alignItems:"center",gap:5}}>
              <select
                onChange={(e) => {
                  const value = e.target.value;
                  const updatedSearchParams = new URLSearchParams(searchParams);
                  if (value) {
                    updatedSearchParams.set("groupProject_id", value);
                  } else {
                    updatedSearchParams.delete("groupProject_id");
                  }
                  setSearchParams(updatedSearchParams);
                  navigate({
                    search: updatedSearchParams?.toString(),
                  });
                }}
                className="form-select"
                name="groupProject_id"
                value={searchParams.get("groupProject_id")}
              >
                <option value="" selected>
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
              <select
                onChange={(e) => {
                  const value = e.target.value;
                  const updatedSearchParams = new URLSearchParams(searchParams);
                  if (value) {
                    updatedSearchParams.set("sectionLead", value);
                  } else {
                    updatedSearchParams.delete("sectionLead");
                  }
                  setSearchParams(updatedSearchParams);
                  navigate({
                    search: updatedSearchParams?.toString(),
                  });
                }}
                className="form-select"
                name="sectionLead"
                value={searchParams.get("sectionLead")}
              >
                <option value="" selected>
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
          </div>
          <div className={"wrapper_table"}>
            <TeamsList
              updateCounter={updateCounter}
              setUpdateCounter={setUpdateCounter}
            />
          </div>
        </div>
      </div>
      <AddTeamModal
        showModal={showAddTeamModal}
        setShowModal={setShowAddTeamModal}
        toggleShow={addTeamToggleShow}
        updateCounter={updateCounter}
        setUpdateCounter={setUpdateCounter}
      />
    </div>
  );
};

export default TeamManager;
