import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { MDBBtn, MDBIcon, MDBSpinner } from "mdb-react-ui-kit";
import Sidebar from "../../Sidebar/Sidebar";
import Breadcrumbs from "../../Temp/Breadcrump/Breadcrump";
import { ApiFinancial } from "../../Api/Api";

const route = "/admin/project-group-payment-report";
const endpoint = ApiFinancial + "v1/spend/spendRequest/spendRequestApi/getProjectGroupPaymentReport/";
const months = ["فروردین", "اردیبهشت", "خرداد", "تیر", "مرداد", "شهریور", "مهر", "آبان", "آذر", "دی", "بهمن", "اسفند"];
const emptyFilters = { projectGroupId: "", userId: "", year: "", month: "" };
const format = (value) => Number(value).toLocaleString("fa-IR");
const groupName = (group) => group.projectGroupName || (group.projectGroupId == null ? "بدون گروه پروژه" : "گروه پروژه " + format(group.projectGroupId));
const userName = (user) => user.name || "کاربر " + format(user.userId);
const normalizeDigits = (value) => value.trim().replace(/[۰-۹]/g, (digit) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit))).replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)));
const validTotals = (item) => item && ["totalCoin", "totalPrice", "paymentCount"].every((key) => Number.isSafeInteger(item[key]));
const validReport = (data) => Array.isArray(data) && data.every((group) =>
  validTotals(group) && Array.isArray(group.months) && group.months.every((month) =>
    validTotals(month) && Array.isArray(month.users) && month.users.every(validTotals)
  )
);
const sum = (items, key) => items.reduce((total, item) => total + item[key], 0);

const ProjectGroupPaymentReport = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("TOKEN");
  const [draft, setDraft] = useState(emptyFilters);
  const [query, setQuery] = useState({});
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filterError, setFilterError] = useState("");
  const [options, setOptions] = useState({ groups: [], users: [] });
  const [expanded, setExpanded] = useState({});
  const [openMonths, setOpenMonths] = useState({});
  const [search, setSearch] = useState("");

  useEffect(() => {
    document.title = "گزارش مالی گروه پروژه‌ها";
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    if (!token) {
      navigate("/Login");
      return () => controller.abort();
    }
    setLoading(true);
    setError("");
    setGroups([]);
    setExpanded({});
    setOpenMonths({});
    axios.get(endpoint, {
      params: query,
      headers: { Authorization: "Bearer " + token },
      signal: controller.signal,
    }).then(({ data }) => {
      if (controller.signal.aborted) return;
      if (Number(data?.code) !== 200 || !validReport(data?.data)) {
        throw new Error("Invalid report response");
      }
      setGroups(data.data);
      setOptions((previous) => {
        const groupMap = new Map(previous.groups.map((group) => [group.projectGroupId, group]));
        const userMap = new Map(previous.users.map((user) => [user.userId, user]));
        data.data.forEach((group) => {
          if (group.projectGroupId != null) groupMap.set(group.projectGroupId, { projectGroupId: group.projectGroupId, projectGroupName: group.projectGroupName });
          group.months.forEach((month) => month.users.forEach((user) => userMap.set(user.userId, { userId: user.userId, name: user.name })));
        });
        return { groups: [...groupMap.values()], users: [...userMap.values()] };
      });
    }).catch((err) => {
      if (controller.signal.aborted) return;
      const status = err.response?.status;
      if (status === 401) navigate("/Login");
      else if (status === 403) setError("حساب شما مجوز مشاهده گزارش مالی را ندارد.");
      else if (status === 404) setError("سرویس گزارش مالی در سرور در دسترس نیست. نسخه Backend را بررسی کنید.");
      else if (status === 400) setError("فیلترهای ارسالی معتبر نیستند.");
      else setError("دریافت گزارش ناموفق بود. اتصال به سرویس مالی را بررسی کنید.");
    }).finally(() => {
      if (!controller.signal.aborted) setLoading(false);
    });
    return () => controller.abort();
  }, [query, token, navigate]);

  const summary = useMemo(() => ({
    price: sum(groups, "totalPrice"),
    coins: sum(groups, "totalCoin"),
    payments: sum(groups, "paymentCount"),
    users: new Set(groups.flatMap((group) => group.months.flatMap((month) => month.users.map((user) => user.userId)))).size,
  }), [groups]);

  const visible = useMemo(() => {
    const text = normalizeDigits(search).toLocaleLowerCase("fa");
    return groups.filter((group) => !text || groupName(group).toLocaleLowerCase("fa").includes(text) || String(group.projectGroupId ?? "").includes(text));
  }, [groups, search]);

  const applyFilters = (event) => {
    event.preventDefault();
    const params = {};
    for (const [key, raw] of Object.entries(draft)) {
      const value = normalizeDigits(raw);
      if (!value) continue;
      const number = Number(value);
      if (!/^-?\d+$/.test(value) || !Number.isSafeInteger(number) ||
        (key === "userId" && number < 1) ||
        (key === "year" && (number < 1 || number > 9000)) ||
        (key === "month" && (number < 1 || number > 12)) ||
        (key === "projectGroupId" && (number < -2147483648 || number > 2147483647))) {
        setFilterError("شناسه‌ها، سال و ماه را به صورت عدد معتبر وارد کنید.");
        return;
      }
      params[key] = number;
    }
    setFilterError("");
    setQuery(params);
  };

  const update = (key) => (event) => setDraft((previous) => ({ ...previous, [key]: event.target.value }));
  const toggle = (setter, key) => setter((previous) => ({ ...previous, [key]: !previous[key] }));

  return (
    <div className="row wrapper_page">
      <div className="col-xl-2 col-lg-3 col-md-12 col-sm-12 pr-0 pl-0"><Sidebar /></div>
      <div className="col-xl-10 col-lg-9 col-md-12 col-sm-12 py-2">
        <main className="bg-white rounded p-3" style={{ minHeight: "100%" }}>
          <Breadcrumbs Breadcrumb={[["گزارش مالی گروه پروژه‌ها", route]]} />
          <section dir="rtl" className="mt-3 pb-3">
            <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">
              <div>
                <h4 className="mb-1">گزارش مالی گروه پروژه‌ها</h4>
                <p className="text-muted small mb-0">پرداخت‌های ثبت‌شده به تفکیک گروه پروژه، ماه شمسی و دریافت‌کننده</p>
              </div>
              <MDBBtn outline size="sm" disabled={loading} onClick={() => setQuery({ ...query })}><MDBIcon icon="sync" className="ms-2" />بروزرسانی</MDBBtn>
            </div>
            <form className="border rounded p-3 mb-3" onSubmit={applyFilters}>
              <div className="row g-2">
                <div className="col-6 col-lg-3">
                  <label htmlFor="report-group" className="form-label">گروه پروژه (شناسه)</label>
                  <input id="report-group" className="form-control" list="report-group-options" value={draft.projectGroupId} onChange={update("projectGroupId")} placeholder="همه گروه‌ها" inputMode="numeric" />
                  <datalist id="report-group-options">{options.groups.map((group) => <option key={group.projectGroupId} value={group.projectGroupId}>{groupName(group)}</option>)}</datalist>
                </div>
                <div className="col-6 col-lg-3">
                  <label htmlFor="report-user" className="form-label">کاربر (شناسه)</label>
                  <input id="report-user" className="form-control" list="report-user-options" value={draft.userId} onChange={update("userId")} placeholder="همه کاربران" inputMode="numeric" />
                  <datalist id="report-user-options">{options.users.map((user) => <option key={user.userId} value={user.userId}>{userName(user)}</option>)}</datalist>
                </div>
                <div className="col-6 col-lg-3">
                  <label htmlFor="report-year" className="form-label">سال شمسی</label>
                  <input id="report-year" className="form-control" value={draft.year} onChange={update("year")} placeholder="همه سال‌ها" inputMode="numeric" />
                </div>
                <div className="col-6 col-lg-3">
                  <label htmlFor="report-month" className="form-label">ماه شمسی</label>
                  <select id="report-month" className="form-select" value={draft.month} onChange={update("month")}>
                    <option value="">همه ماه‌ها</option>
                    {months.map((name, index) => <option key={name} value={index + 1}>{name}</option>)}
                  </select>
                </div>
              </div>
              {filterError && <div role="alert" className="text-danger small mt-2">{filterError}</div>}
              <div className="d-flex flex-wrap gap-2 mt-3">
                <MDBBtn type="submit" size="sm" disabled={loading}>اعمال فیلترها</MDBBtn>
                <MDBBtn type="button" outline size="sm" disabled={loading} onClick={() => { setDraft(emptyFilters); setSearch(""); setFilterError(""); setQuery({}); }}>پاک کردن فیلترها</MDBBtn>
              </div>
            </form>
            <div className="alert alert-light border small mb-3" role="note">مبلغ‌ها بر اساس نرخ فعلی سکه و گروه فعلی پروژه محاسبه شده‌اند؛ این گزارش جایگزین تطبیق تراکنش بانکی نیست.</div>
            {loading ? <div className="text-center p-4" role="status"><MDBSpinner size="sm" /> در حال دریافت گزارش</div> : error ? (
              <div className="alert alert-danger" role="alert">{error}</div>
            ) : (
              <>
                <div className="row g-2 mb-3">
                  {[["مجموع مبلغ محاسباتی", summary.price, "wallet"], ["مجموع سکه", summary.coins, "coins"], ["تعداد پرداخت‌ها", summary.payments, "list"], ["دریافت‌کنندگان یکتا", summary.users, "users"]].map(([label, value, icon]) => (
                    <div className="col-6 col-lg-3" key={label}>
                      <div className="border rounded bg-light p-3 h-100">
                        <div className="text-muted small mb-2"><MDBIcon icon={icon} className="ms-2" />{label}</div>
                        <strong className="fs-5">{format(value)}</strong>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="d-flex flex-wrap align-items-center gap-2 mb-3">
                  <input className="form-control" style={{ maxWidth: 360 }} type="search" value={search} onChange={(event) => setSearch(event.target.value)} aria-label="جستجوی گروه پروژه در گزارش" placeholder="جستجو در گروه‌های گزارش" />
                  <span className="small text-muted">{format(visible.length)} از {format(groups.length)} گروه · جمع بالا مربوط به کل نتیجه فیلترهاست</span>
                </div>
                {!visible.length && <div className="border rounded p-4 text-center text-muted">{search ? "گروهی مطابق جستجو یافت نشد." : "در بازه و فیلتر انتخابی پرداختی ثبت نشده است."}</div>}
                {visible.map((group) => {
                  const key = String(group.projectGroupId ?? "ungrouped");
                  const open = Boolean(expanded[key]);
                  return (
                    <article key={key} className="border rounded mb-3 overflow-hidden">
                      <button type="button" className="btn btn-light shadow-0 w-100 text-end p-3" aria-expanded={open} onClick={() => toggle(setExpanded, key)}>
                        <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
                          <div><strong><MDBIcon icon="folder" className="ms-2" />{groupName(group)}</strong><div className="text-muted small">شناسه: {group.projectGroupId == null ? "—" : format(group.projectGroupId)} · {format(group.months.length)} ماه</div></div>
                          <div className="d-flex flex-wrap align-items-center gap-3">
                            <div><small className="text-muted d-block">سکه</small><strong>{format(group.totalCoin)}</strong></div>
                            <div><small className="text-muted d-block">مبلغ</small><strong>{format(group.totalPrice)}</strong></div>
                            <div><small className="text-muted d-block">پرداخت</small><strong>{format(group.paymentCount)}</strong></div>
                            <MDBIcon icon={open ? "chevron-up" : "chevron-down"} />
                          </div>
                        </div>
                      </button>
                      {open && <div className="p-3">
                        {group.months.map((month) => {
                          const monthKey = key + ":" + month.year + ":" + month.month;
                          const monthOpen = Boolean(openMonths[monthKey]);
                          return (
                            <section key={monthKey} className="border rounded mb-2 overflow-hidden">
                              <button type="button" className="btn btn-light shadow-0 w-100 text-end p-3" aria-expanded={monthOpen} onClick={() => toggle(setOpenMonths, monthKey)}>
                                <div className="d-flex flex-wrap align-items-center justify-content-between gap-3">
                                  <div><strong><MDBIcon icon="calendar-alt" className="ms-2" />{month.monthName} {format(month.year)}</strong><div className="text-muted small">{format(month.users.length)} کاربر · {format(month.paymentCount)} پرداخت</div></div>
                                  <div className="d-flex align-items-center gap-3"><span>{format(month.totalCoin)} سکه</span><strong>{format(month.totalPrice)}</strong><MDBIcon icon={monthOpen ? "chevron-up" : "chevron-down"} /></div>
                                </div>
                              </button>
                              {monthOpen && <div className="table-responsive">
                                <table className="table table-hover align-middle mb-0">
                                  <thead className="table-light"><tr><th>کاربر</th><th>شناسه</th><th>تعداد پرداخت</th><th>سکه</th><th>مبلغ محاسباتی</th></tr></thead>
                                  <tbody>{month.users.map((user) => <tr key={user.userId}><td>{userName(user)}</td><td>{format(user.userId)}</td><td>{format(user.paymentCount)}</td><td>{format(user.totalCoin)}</td><td className="fw-bold">{format(user.totalPrice)}</td></tr>)}</tbody>
                                  <tfoot className="table-light fw-bold"><tr><td colSpan={2}>جمع ماه</td><td>{format(month.paymentCount)}</td><td>{format(month.totalCoin)}</td><td>{format(month.totalPrice)}</td></tr></tfoot>
                                </table>
                              </div>}
                            </section>
                          );
                        })}
                      </div>}
                    </article>
                  );
                })}
              </>
            )}
          </section>
        </main>
      </div>
    </div>
  );
};

export default ProjectGroupPaymentReport;
