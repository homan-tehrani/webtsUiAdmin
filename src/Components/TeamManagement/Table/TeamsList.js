import axios from "axios";
import {
  MDBBtn,
  MDBSpinner,
  MDBTable,
  MDBTableBody,
  MDBTableHead,
} from "mdb-react-ui-kit";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import EditTeamModal from "../Modal/EditTeamModal";
import MemberModal from "../Modal/MemberModal";

const sectionLeads = {
  1: "backend",
  2: "mobile",
  3: "analyse",
  4: "web",
  5: "scrum",
  6: "cto",
  7: "productOwner",
};
const TeamsList = ({ updateCounter, setUpdateCounter }) => {
  const token = localStorage.getItem("TOKEN");
  const [teamList, setTeamList] = useState("");
  const [team, setTeam] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();

  const [showMemberModal, setShowMemberModal] = useState(false);
  const [showEditTeamModal, setShowEditTeamModal] = useState(false);
  const memberToggleShow = () => setShowMemberModal(!showMemberModal);

  const editTeamToggleShow = () => {
    setShowEditTeamModal(!showEditTeamModal);
  };

  useEffect(() => {
    var config = {
      method: "get",
      url: `https://workflow.basynergy.ir/v1/team/teamAdminApi/getTeamsAdmin/`,
      params: {
        sectionLead: searchParams.get("sectionLead") || undefined,
        groupProject_id: searchParams.get("groupProject_id") || undefined,
      },
      headers: {
        Authorization: `Bearer ${token}`,
      },
    };

    axios(config).then((res) => setTeamList(res.data.data));
  }, [updateCounter, searchParams, token]);

  if (!teamList) {
    return (
      <MDBBtn disabled className="d-flex mt-4 bg-info text-black">
        <MDBSpinner size="sm" role="status" tag="span" className="me-2" />
        در حال بارگذاری لیست تیم ها
      </MDBBtn>
    );
  }

  return (
    <div className="wrapper__table-operation mt-4 ">
      <div className="d-flex justify-content-center flex-column">
        <MDBTable responsive align="middle ">
          <MDBTableHead className="wrapper__thead">
            <tr>
              <th>#</th>
              <th>نام</th>
              <th>تاریخ ایجاد</th>
              <th>وضعیت</th>
              <th>گروه پروژه</th>
              <th>section lead</th>
              <th>توضیحات</th>
              <th>عملیات</th>
            </tr>
          </MDBTableHead>
          <MDBTableBody className="wrapper__tbody-body">
            {teamList ? (
              teamList.map((item, index) => {
                return (
                  <tr key={item.id} className="border-bottom">
                    <th scope="row">{index + 1}</th>
                    <td>{item.name}</td>
                    <td>{item.createAt}</td>
                    <td>
                      {item.status == 0 ? (
                        <div className="badge badge-danger rounded-pill p-2">
                          غیرفعال
                        </div>
                      ) : item.status == 1 ? (
                        <div className="badge badge-success rounded-pill p-2">
                          فعال
                        </div>
                      ) : (
                        <div className="badge badge-secondary  rounded-pill p-2">
                          نامشخص
                        </div>
                      )}
                    </td>
                    <td>{item?.groupProject?.name}</td>
                    <td>{sectionLeads?.[item?.sectionLead]}</td>
                    <td>{item.description}</td>
                    <td>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 5,
                        }}
                      >
                        <MDBBtn
                          onClick={function (e) {
                            setTeam(item);
                            memberToggleShow();
                          }}
                          size="sm"
                        >
                          اعضا
                        </MDBBtn>
                        <MDBBtn
                          onClick={function (e) {
                            setTeam(item);
                            editTeamToggleShow();
                          }}
                          size="sm"
                        >
                          مشاهده
                        </MDBBtn>
                      </div>
                    </td>
                  </tr>
                );
              })
            ) : (
              <tr>
                <td colSpan={5}>تیمی یافت نشد</td>
              </tr>
            )}
          </MDBTableBody>
        </MDBTable>
      </div>

      {showMemberModal && (
        <MemberModal
          showModal={showMemberModal}
          setShowModal={setShowMemberModal}
          toggleShow={memberToggleShow}
          team={team}
        />
      )}
      {showEditTeamModal && (
        <EditTeamModal
          showModal={showEditTeamModal}
          setShowModal={setShowEditTeamModal}
          toggleShow={editTeamToggleShow}
          team={team}
          refresher={()=>setUpdateCounter(updateCounter + 1)}
        />
      )}
    </div>
  );
};

export default TeamsList;
