import { useState, useReducer, useEffect, useRef } from "react";
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from "recharts";

const SUBJECTS = ["Math", "Science", "English", "History", "Geography", "Computer", "Hindi", "Other"];
const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const PERIODS = ["8:00 AM", "9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM"];

const STUDENTS = [
  { name: "Aarav Singh", roll: "01", class: "10A", phone: "98100-00001", email: "aarav@school.edu" },
  { name: "Priya Sharma", roll: "02", class: "10A", phone: "98100-00002", email: "priya@school.edu" },
  { name: "Rohan Mehta", roll: "03", class: "10A", phone: "98100-00003", email: "rohan@school.edu" },
  { name: "Sneha Patel", roll: "04", class: "10A", phone: "98100-00004", email: "sneha@school.edu" },
];

const TIMETABLE = {
  Monday:    ["Math", "Science", "English", "Computer", "History", "—", "Math", "—"],
  Tuesday:   ["English", "Math", "Geography", "Science", "—", "Hindi", "Computer", "—"],
  Wednesday: ["Science", "Hindi", "Math", "History", "English", "—", "Geography", "—"],
  Thursday:  ["Computer", "English", "Science", "Math", "Hindi", "—", "Science", "—"],
  Friday:    ["History", "Math", "Hindi", "English", "Science", "—", "Math", "—"],
  Saturday:  ["Math", "Geography", "English", "—", "—", "—", "—", "—"],
};

const initialState = {
  role: null,
  myName: "Aarav Singh",
  activeTab: "homework",
  homework: [
    { id: 1, subject: "Math", title: "Chapter 5 Exercises", desc: "Complete Q1–Q20", deadline: "2026-06-25", status: "pending" },
    { id: 2, subject: "Science", title: "Lab Report", desc: "Write up experiment results", deadline: "2026-06-24", status: "pending" },
    { id: 3, subject: "English", title: "Essay Draft", desc: "500 words on climate", deadline: "2026-06-23", status: "done" },
  ],
  attendance: [
    { id: 1, date: "2026-06-23", student: "Aarav Singh", status: "present" },
    { id: 2, date: "2026-06-23", student: "Priya Sharma", status: "present" },
    { id: 3, date: "2026-06-23", student: "Rohan Mehta", status: "absent" },
    { id: 4, date: "2026-06-23", student: "Sneha Patel", status: "late" },
    { id: 5, date: "2026-06-22", student: "Aarav Singh", status: "present" },
    { id: 6, date: "2026-06-22", student: "Priya Sharma", status: "absent" },
    { id: 7, date: "2026-06-22", student: "Rohan Mehta", status: "present" },
    { id: 8, date: "2026-06-22", student: "Sneha Patel", status: "late" },
    { id: 9, date: "2026-06-21", student: "Aarav Singh", status: "late" },
    { id: 10, date: "2026-06-21", student: "Priya Sharma", status: "present" },
    { id: 11, date: "2026-06-21", student: "Rohan Mehta", status: "present" },
    { id: 12, date: "2026-06-21", student: "Sneha Patel", status: "absent" },
  ],
  grades: [
    { id: 1, student: "Aarav Singh", subject: "Math", test: "Mid-Term", marks: 87, total: 100 },
    { id: 2, student: "Priya Sharma", subject: "Math", test: "Mid-Term", marks: 92, total: 100 },
    { id: 3, student: "Rohan Mehta", subject: "Math", test: "Mid-Term", marks: 74, total: 100 },
    { id: 4, student: "Sneha Patel", subject: "Math", test: "Mid-Term", marks: 95, total: 100 },
    { id: 5, student: "Aarav Singh", subject: "Science", test: "Mid-Term", marks: 80, total: 100 },
    { id: 6, student: "Priya Sharma", subject: "Science", test: "Mid-Term", marks: 88, total: 100 },
  ],
  fees: [
    { id: 1, student: "Aarav Singh", type: "Tuition Fee", amount: 5000, due: "2026-06-30", paid: false },
    { id: 2, student: "Priya Sharma", type: "Tuition Fee", amount: 5000, due: "2026-06-30", paid: true },
    { id: 3, student: "Rohan Mehta", type: "Tuition Fee", amount: 5000, due: "2026-06-30", paid: false },
    { id: 4, student: "Sneha Patel", type: "Tuition Fee", amount: 5000, due: "2026-06-30", paid: true },
    { id: 5, student: "Aarav Singh", type: "Sports Fee", amount: 800, due: "2026-07-10", paid: false },
    { id: 6, student: "Priya Sharma", type: "Library Fee", amount: 300, due: "2026-07-10", paid: true },
  ],
  notices: [
    { id: 1, title: "Annual Sports Day", body: "Annual sports day will be held on 30th June. All students must participate.", date: "2026-06-20", author: "Principal" },
    { id: 2, title: "Mid-Term Result", body: "Mid-term results are out. Please collect report cards from your class teacher.", date: "2026-06-18", author: "Class Teacher" },
  ],
  exams: [
    { id: 1, name: "Final Exam", subject: "Math", date: "2026-07-15" },
    { id: 2, name: "Science Test", subject: "Science", date: "2026-07-05" },
    { id: 3, name: "English Quiz", subject: "English", date: "2026-06-28" },
  ],
  messages: [
    { id: 1, from: "Teacher", to: "Aarav Singh", text: "Please submit the Math assignment by tomorrow.", time: "10:30 AM" },
    { id: 2, from: "Aarav Singh", to: "Teacher", text: "Sure ma'am, I will submit it today.", time: "10:45 AM" },
  ],
};

function reducer(state, action) {
  switch (action.type) {
    case "SET_ROLE": return { ...state, role: action.role, activeTab: "homework" };
    case "SET_TAB": return { ...state, activeTab: action.tab };
    case "ADD_HOMEWORK": return { ...state, homework: [...state.homework, { ...action.hw, id: Date.now(), status: "pending" }] };
    case "TOGGLE_HW": return { ...state, homework: state.homework.map(h => h.id === action.id ? { ...h, status: h.status === "done" ? "pending" : "done" } : h) };
    case "DELETE_HW": return { ...state, homework: state.homework.filter(h => h.id !== action.id) };
    case "MARK_ATT": return { ...state, attendance: [...state.attendance.filter(a => !(a.date === action.date && a.student === action.student)), { id: Date.now(), date: action.date, student: action.student, status: action.status }] };
    case "ADD_GRADE": return { ...state, grades: [...state.grades, { ...action.grade, id: Date.now() }] };
    case "DELETE_GRADE": return { ...state, grades: state.grades.filter(g => g.id !== action.id) };
    case "TOGGLE_FEE": return { ...state, fees: state.fees.map(f => f.id === action.id ? { ...f, paid: !f.paid } : f) };
    case "ADD_FEE": return { ...state, fees: [...state.fees, { ...action.fee, id: Date.now(), paid: false }] };
    case "DELETE_FEE": return { ...state, fees: state.fees.filter(f => f.id !== action.id) };
    case "ADD_NOTICE": return { ...state, notices: [{ ...action.notice, id: Date.now(), date: new Date().toISOString().slice(0,10) }, ...state.notices] };
    case "DELETE_NOTICE": return { ...state, notices: state.notices.filter(n => n.id !== action.id) };
    case "ADD_EXAM": return { ...state, exams: [...state.exams, { ...action.exam, id: Date.now() }] };
    case "DELETE_EXAM": return { ...state, exams: state.exams.filter(e => e.id !== action.id) };
    case "SEND_MSG": return { ...state, messages: [...state.messages, { id: Date.now(), from: action.from, to: action.to, text: action.text, time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) }] };
    default: return state;
  }
}

const PIE_COLORS = { present: "#3B6D11", absent: "#A32D2D", late: "#854F0B" };

function Badge({ type }) {
  const map = { present: ["#eaf3de","#3B6D11"], absent: ["#FCEBEB","#A32D2D"], late: ["#FAEEDA","#854F0B"], pending: ["#E6F1FB","#185FA5"], done: ["#eaf3de","#3B6D11"], paid: ["#eaf3de","#3B6D11"], unpaid: ["#FCEBEB","#A32D2D"] };
  const [bg, color] = map[type] || ["#eee","#333"];
  return <span style={{ background: bg, color, fontSize: 12, padding: "2px 10px", borderRadius: 99, fontWeight: 500 }}>{type.charAt(0).toUpperCase()+type.slice(1)}</span>;
}

function Card({ children, style }) {
  return <div style={{ background: "var(--color-background-primary)", border: "0.5px solid var(--color-border-tertiary)", borderRadius: 12, padding: "1rem 1.25rem", marginBottom: 10, ...style }}>{children}</div>;
}

function Inp({ ...p }) {
  return <input {...p} style={{ width: "100%", boxSizing: "border-box", padding: "7px 10px", borderRadius: 8, border: "0.5px solid var(--color-border-secondary)", background: "var(--color-background-primary)", color: "var(--color-text-primary)", fontSize: 14, marginBottom: 8, ...p.style }} />;
}

function Sel({ children, ...p }) {
  return <select {...p} style={{ width: "100%", boxSizing: "border-box", padding: "7px 10px", borderRadius: 8, border: "0.5px solid var(--color-border-secondary)", background: "var(--color-background-primary)", color: "var(--color-text-primary)", fontSize: 14, marginBottom: 8, ...p.style }}>{children}</select>;
}

function Btn({ children, onClick, variant = "default", style }) {
  const s = { default: { background: "transparent", border: "0.5px solid var(--color-border-secondary)", color: "var(--color-text-primary)" }, primary: { background: "#185FA5", border: "none", color: "#fff" }, danger: { background: "#A32D2D", border: "none", color: "#fff" }, success: { background: "#3B6D11", border: "none", color: "#fff" }, amber: { background: "#854F0B", border: "none", color: "#fff" } };
  return <button onClick={onClick} style={{ padding: "7px 14px", borderRadius: 8, fontSize: 13, cursor: "pointer", fontWeight: 500, ...s[variant], ...style }}>{children}</button>;
}

function daysUntil(dateStr) {
  const diff = new Date(dateStr) - new Date(new Date().toDateString());
  return Math.ceil(diff / 86400000);
}

export default function App() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [hwForm, setHwForm] = useState({ subject: "Math", title: "", desc: "", deadline: "" });
  const [showHwForm, setShowHwForm] = useState(false);
  const [attDate, setAttDate] = useState("2026-06-23");
  const [gradeForm, setGradeForm] = useState({ student: "Aarav Singh", subject: "Math", test: "", marks: "", total: "100" });
  const [showGradeForm, setShowGradeForm] = useState(false);
  const [gradeFilter, setGradeFilter] = useState("All");
  const [feeForm, setFeeForm] = useState({ student: "Aarav Singh", type: "", amount: "", due: "" });
  const [showFeeForm, setShowFeeForm] = useState(false);
  const [noticeForm, setNoticeForm] = useState({ title: "", body: "", author: "" });
  const [showNoticeForm, setShowNoticeForm] = useState(false);
  const [examForm, setExamForm] = useState({ name: "", subject: "Math", date: "" });
  const [showExamForm, setShowExamForm] = useState(false);
  const [msgText, setMsgText] = useState("");
  const [profileStudent, setProfileStudent] = useState("Aarav Singh");
  const msgEnd = useRef(null);
  const { role, myName, activeTab, homework, attendance, grades, fees, notices, exams, messages } = state;

  useEffect(() => { msgEnd.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, activeTab]);

  if (!role) {
    return (
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: 380, gap: 24 }}>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: 36, marginBottom: 8 }}>🏫</div>
          <h2 style={{ margin: "0 0 4px", fontSize: 22, fontWeight: 500 }}>School Manager</h2>
          <p style={{ color: "var(--color-text-secondary)", fontSize: 14, margin: 0 }}>Select your role to continue</p>
        </div>
        <div style={{ display: "flex", gap: 16 }}>
          {[{ r: "teacher", icon: "👩‍🏫", label: "Teacher" }, { r: "student", icon: "🎒", label: "Student" }].map(({ r, icon, label }) => (
            <div key={r} onClick={() => dispatch({ type: "SET_ROLE", role: r })} style={{ cursor: "pointer", background: "var(--color-background-primary)", border: "0.5px solid var(--color-border-secondary)", borderRadius: 12, padding: "2rem 2.5rem", textAlign: "center" }}>
              <div style={{ fontSize: 36, marginBottom: 8 }}>{icon}</div>
              <div style={{ fontWeight: 500 }}>{label}</div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const tabs = ["homework","attendance","grades","fees","timetable","notices","exams","chat","profile"];
  const tabLabels = { homework:"Homework", attendance:"Attendance", grades:"Grades", fees:"Fees", timetable:"Timetable", notices:"Notices", exams:"Exams", chat:"Chat", profile:"Profile" };

  // Attendance pie data for a student
  const attPieData = (name) => {
    const recs = attendance.filter(a => a.student === name);
    const present = recs.filter(a => a.status === "present").length;
    const absent = recs.filter(a => a.status === "absent").length;
    const late = recs.filter(a => a.status === "late").length;
    return [{ name: "Present", value: present }, { name: "Absent", value: absent }, { name: "Late", value: late }].filter(d => d.value > 0);
  };

  const getAttStatus = (student) => attendance.find(a => a.date === attDate && a.student === student)?.status || null;

  const addHw = () => { if (!hwForm.title || !hwForm.deadline) return; dispatch({ type: "ADD_HOMEWORK", hw: hwForm }); setHwForm({ subject: "Math", title: "", desc: "", deadline: "" }); setShowHwForm(false); };
  const addGrade = () => { if (!gradeForm.test || !gradeForm.marks) return; dispatch({ type: "ADD_GRADE", grade: { ...gradeForm, marks: Number(gradeForm.marks), total: Number(gradeForm.total) } }); setGradeForm({ student: "Aarav Singh", subject: "Math", test: "", marks: "", total: "100" }); setShowGradeForm(false); };
  const addFee = () => { if (!feeForm.type || !feeForm.amount || !feeForm.due) return; dispatch({ type: "ADD_FEE", fee: feeForm }); setFeeForm({ student: "Aarav Singh", type: "", amount: "", due: "" }); setShowFeeForm(false); };
  const addNotice = () => { if (!noticeForm.title || !noticeForm.body) return; dispatch({ type: "ADD_NOTICE", notice: noticeForm }); setNoticeForm({ title: "", body: "", author: "" }); setShowNoticeForm(false); };
  const addExam = () => { if (!examForm.name || !examForm.date) return; dispatch({ type: "ADD_EXAM", exam: examForm }); setExamForm({ name: "", subject: "Math", date: "" }); setShowExamForm(false); };
  const sendMsg = () => { if (!msgText.trim()) return; dispatch({ type: "SEND_MSG", from: role === "teacher" ? "Teacher" : myName, to: role === "teacher" ? myName : "Teacher", text: msgText.trim() }); setMsgText(""); };

  const myFees = role === "student" ? fees.filter(f => f.student === myName) : fees;
  const filteredGrades = (role === "student" ? grades.filter(g => g.student === myName) : grades).filter(g => gradeFilter === "All" || g.subject === gradeFilter);
  const chatMsgs = messages;

  const today = new Date().toLocaleDateString("en-IN", { weekday: "long" }).split(",")[0];

  return (
    <div style={{ maxWidth: 680, margin: "0 auto", padding: "1rem 0" }}>
      {/* Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
        <div>
          <h2 style={{ margin: 0, fontSize: 20, fontWeight: 500 }}>School Manager</h2>
          <span style={{ fontSize: 13, color: "var(--color-text-secondary)" }}>{role === "teacher" ? "👩‍🏫 Teacher" : `🎒 ${myName}`}</span>
        </div>
        <Btn onClick={() => dispatch({ type: "SET_ROLE", role: null })}>Switch role</Btn>
      </div>

      {/* Tab Bar */}
      <div style={{ display: "flex", gap: 2, marginBottom: 18, overflowX: "auto", borderBottom: "0.5px solid var(--color-border-tertiary)", paddingBottom: 0 }}>
        {tabs.map(t => (
          <button key={t} onClick={() => dispatch({ type: "SET_TAB", tab: t })} style={{ padding: "7px 13px", border: "none", background: "transparent", cursor: "pointer", fontSize: 13, fontWeight: activeTab === t ? 500 : 400, color: activeTab === t ? "var(--color-text-primary)" : "var(--color-text-secondary)", borderBottom: activeTab === t ? "2px solid var(--color-text-primary)" : "2px solid transparent", whiteSpace: "nowrap", marginBottom: -1 }}>
            {tabLabels[t]}
          </button>
        ))}
      </div>

      {/* HOMEWORK */}
      {activeTab === "homework" && (
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <span style={{ fontSize: 14, color: "var(--color-text-secondary)" }}>{homework.filter(h => h.status === "pending").length} pending</span>
            {role === "teacher" && <Btn variant="primary" onClick={() => setShowHwForm(!showHwForm)}>+ Assign</Btn>}
          </div>
          {showHwForm && role === "teacher" && (
            <Card style={{ background: "var(--color-background-secondary)", marginBottom: 14 }}>
              <p style={{ margin: "0 0 8px", fontWeight: 500, fontSize: 14 }}>New homework</p>
              <Sel value={hwForm.subject} onChange={e => setHwForm({ ...hwForm, subject: e.target.value })}>{SUBJECTS.map(s => <option key={s}>{s}</option>)}</Sel>
              <Inp placeholder="Title" value={hwForm.title} onChange={e => setHwForm({ ...hwForm, title: e.target.value })} />
              <Inp placeholder="Description" value={hwForm.desc} onChange={e => setHwForm({ ...hwForm, desc: e.target.value })} />
              <Inp type="date" value={hwForm.deadline} onChange={e => setHwForm({ ...hwForm, deadline: e.target.value })} />
              <div style={{ display: "flex", gap: 8 }}><Btn variant="primary" onClick={addHw}>Assign</Btn><Btn onClick={() => setShowHwForm(false)}>Cancel</Btn></div>
            </Card>
          )}
          {homework.map(hw => (
            <Card key={hw.id}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: 10, alignItems: "flex-start" }}>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap", alignItems: "center", marginBottom: 4 }}>
                    <span style={{ fontWeight: 500 }}>{hw.title}</span>
                    <Badge type={hw.status} />
                    <span style={{ fontSize: 12, background: "#EEEDFE", color: "#3C3489", padding: "2px 10px", borderRadius: 99 }}>{hw.subject}</span>
                  </div>
                  {hw.desc && <p style={{ margin: "0 0 2px", fontSize: 13, color: "var(--color-text-secondary)" }}>{hw.desc}</p>}
                  <span style={{ fontSize: 12, color: "var(--color-text-tertiary)" }}>Due: {hw.deadline}</span>
                </div>
                <div style={{ display: "flex", gap: 6 }}>
                  <Btn variant={hw.status === "done" ? "default" : "success"} onClick={() => dispatch({ type: "TOGGLE_HW", id: hw.id })} style={{ fontSize: 12, padding: "5px 10px" }}>{hw.status === "done" ? "Undo" : "Done"}</Btn>
                  {role === "teacher" && <Btn variant="danger" onClick={() => dispatch({ type: "DELETE_HW", id: hw.id })} style={{ fontSize: 12, padding: "5px 10px" }}>Del</Btn>}
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* ATTENDANCE */}
      {activeTab === "attendance" && (
        <div>
          {role === "teacher" ? (
            <>
              <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
                <label style={{ fontSize: 14, color: "var(--color-text-secondary)" }}>Date:</label>
                <Inp type="date" value={attDate} onChange={e => setAttDate(e.target.value)} style={{ width: 160, marginBottom: 0 }} />
              </div>
              {STUDENTS.map(s => {
                const status = getAttStatus(s.name);
                return (
                  <Card key={s.name} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div><span style={{ fontWeight: 500 }}>{s.name}</span>{status && <span style={{ marginLeft: 8 }}><Badge type={status} /></span>}</div>
                    <div style={{ display: "flex", gap: 6 }}>
                      {["present","absent","late"].map(st => (
                        <Btn key={st} variant={status === st ? (st === "present" ? "success" : st === "absent" ? "danger" : "amber") : "default"} onClick={() => dispatch({ type: "MARK_ATT", date: attDate, student: s.name, status: st })} style={{ fontSize: 12, padding: "5px 10px" }}>{st.charAt(0).toUpperCase()+st.slice(1)}</Btn>
                      ))}
                    </div>
                  </Card>
                );
              })}
              {/* Pie chart per student */}
              <p style={{ fontWeight: 500, marginTop: 20, marginBottom: 10 }}>Attendance overview</p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                {STUDENTS.map(s => {
                  const data = attPieData(s.name);
                  const total = data.reduce((a,b) => a+b.value, 0);
                  return (
                    <Card key={s.name} style={{ padding: "0.75rem" }}>
                      <p style={{ margin: "0 0 6px", fontWeight: 500, fontSize: 14 }}>{s.name}</p>
                      <ResponsiveContainer width="100%" height={160}>
                        <PieChart>
                          <Pie data={data} cx="50%" cy="50%" innerRadius={40} outerRadius={60} dataKey="value">
                            {data.map((d, i) => <Cell key={i} fill={PIE_COLORS[d.name.toLowerCase()]} />)}
                          </Pie>
                          <Tooltip formatter={(v, n) => [`${v} days (${Math.round(v/total*100)}%)`, n]} />
                          <Legend iconType="circle" iconSize={10} wrapperStyle={{ fontSize: 12 }} />
                        </PieChart>
                      </ResponsiveContainer>
                    </Card>
                  );
                })}
              </div>
            </>
          ) : (
            <>
              {/* Student attendance pie */}
              {(() => {
                const data = attPieData(myName);
                const total = data.reduce((a,b) => a+b.value, 0);
                const pct = total > 0 ? Math.round((data.find(d=>d.name==="Present")?.value||0)/total*100) : 0;
                return (
                  <>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 10, marginBottom: 16 }}>
                      {[["Total Days", total], ["Present", data.find(d=>d.name==="Present")?.value||0], ["Attendance %", pct+"%"]].map(([l,v]) => (
                        <div key={l} style={{ background: "var(--color-background-secondary)", borderRadius: 8, padding: "1rem", textAlign: "center" }}>
                          <div style={{ fontSize: 12, color: "var(--color-text-secondary)", marginBottom: 4 }}>{l}</div>
                          <div style={{ fontSize: 22, fontWeight: 500 }}>{v}</div>
                        </div>
                      ))}
                    </div>
                    <Card>
                      <ResponsiveContainer width="100%" height={200}>
                        <PieChart>
                          <Pie data={data} cx="50%" cy="50%" innerRadius={50} outerRadius={75} dataKey="value" label={({ name, percent }) => `${name} ${Math.round(percent*100)}%`} labelLine={false}>
                            {data.map((d, i) => <Cell key={i} fill={PIE_COLORS[d.name.toLowerCase()]} />)}
                          </Pie>
                          <Tooltip formatter={(v, n) => [`${v} days`, n]} />
                          <Legend iconType="circle" iconSize={10} wrapperStyle={{ fontSize: 13 }} />
                        </PieChart>
                      </ResponsiveContainer>
                    </Card>
                    <p style={{ fontWeight: 500, margin: "14px 0 8px" }}>Daily record</p>
                    {[...new Set(attendance.filter(a=>a.student===myName).map(a=>a.date))].sort((a,b)=>b.localeCompare(a)).map(date => {
                      const rec = attendance.find(a=>a.date===date&&a.student===myName);
                      return <Card key={date} style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}><span style={{ fontSize:14 }}>{date}</span>{rec&&<Badge type={rec.status}/>}</Card>;
                    })}
                  </>
                );
              })()}
            </>
          )}
        </div>
      )}

      {/* GRADES */}
      {activeTab === "grades" && (
        <div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12, gap: 8, flexWrap: "wrap" }}>
            <Sel value={gradeFilter} onChange={e => setGradeFilter(e.target.value)} style={{ width: 140, marginBottom: 0 }}><option>All</option>{SUBJECTS.map(s=><option key={s}>{s}</option>)}</Sel>
            {role === "teacher" && <Btn variant="primary" onClick={() => setShowGradeForm(!showGradeForm)}>+ Add grade</Btn>}
          </div>
          {showGradeForm && (
            <Card style={{ background: "var(--color-background-secondary)", marginBottom: 14 }}>
              <Sel value={gradeForm.student} onChange={e => setGradeForm({...gradeForm,student:e.target.value})}>{STUDENTS.map(s=><option key={s.name}>{s.name}</option>)}</Sel>
              <Sel value={gradeForm.subject} onChange={e => setGradeForm({...gradeForm,subject:e.target.value})}>{SUBJECTS.map(s=><option key={s}>{s}</option>)}</Sel>
              <Inp placeholder="Test name" value={gradeForm.test} onChange={e => setGradeForm({...gradeForm,test:e.target.value})} />
              <div style={{ display:"flex", gap:8 }}>
                <Inp placeholder="Marks" type="number" value={gradeForm.marks} onChange={e => setGradeForm({...gradeForm,marks:e.target.value})} />
                <Inp placeholder="Total" type="number" value={gradeForm.total} onChange={e => setGradeForm({...gradeForm,total:e.target.value})} />
              </div>
              <div style={{ display:"flex", gap:8 }}><Btn variant="primary" onClick={addGrade}>Save</Btn><Btn onClick={()=>setShowGradeForm(false)}>Cancel</Btn></div>
            </Card>
          )}
          {filteredGrades.map(g => {
            const pct = Math.round((g.marks/g.total)*100);
            const [bg,color] = pct>=80?["#eaf3de","#3B6D11"]:pct>=60?["#FAEEDA","#854F0B"]:["#FCEBEB","#A32D2D"];
            return (
              <Card key={g.id} style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                <div>
                  <div style={{ display:"flex", gap:6, flexWrap:"wrap", marginBottom:2, alignItems:"center" }}>
                    <span style={{ fontWeight:500 }}>{g.test}</span>
                    <span style={{ fontSize:12, background:"#EEEDFE", color:"#3C3489", padding:"2px 10px", borderRadius:99 }}>{g.subject}</span>
                  </div>
                  {role==="teacher"&&<span style={{ fontSize:13, color:"var(--color-text-secondary)" }}>{g.student}</span>}
                </div>
                <div style={{ display:"flex", gap:8, alignItems:"center" }}>
                  <span style={{ fontWeight:500 }}>{g.marks}/{g.total}</span>
                  <span style={{ background:bg, color, fontSize:13, fontWeight:500, padding:"3px 10px", borderRadius:99 }}>{pct}%</span>
                  {role==="teacher"&&<Btn variant="danger" onClick={()=>dispatch({type:"DELETE_GRADE",id:g.id})} style={{ fontSize:12,padding:"5px 8px" }}>Del</Btn>}
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* FEES */}
      {activeTab === "fees" && (
        <div>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:12 }}>
            <span style={{ fontSize:14, color:"var(--color-text-secondary)" }}>{myFees.filter(f=>!f.paid).length} unpaid</span>
            {role==="teacher"&&<Btn variant="primary" onClick={()=>setShowFeeForm(!showFeeForm)}>+ Add fee</Btn>}
          </div>
          {showFeeForm && (
            <Card style={{ background:"var(--color-background-secondary)", marginBottom:14 }}>
              <Sel value={feeForm.student} onChange={e=>setFeeForm({...feeForm,student:e.target.value})}>{STUDENTS.map(s=><option key={s.name}>{s.name}</option>)}</Sel>
              <Inp placeholder="Fee type (e.g. Tuition Fee)" value={feeForm.type} onChange={e=>setFeeForm({...feeForm,type:e.target.value})} />
              <Inp placeholder="Amount (₹)" type="number" value={feeForm.amount} onChange={e=>setFeeForm({...feeForm,amount:e.target.value})} />
              <Inp type="date" value={feeForm.due} onChange={e=>setFeeForm({...feeForm,due:e.target.value})} />
              <div style={{ display:"flex",gap:8 }}><Btn variant="primary" onClick={addFee}>Save</Btn><Btn onClick={()=>setShowFeeForm(false)}>Cancel</Btn></div>
            </Card>
          )}
          {myFees.map(f => (
            <Card key={f.id} style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
              <div>
                <div style={{ display:"flex", gap:6, alignItems:"center", marginBottom:2 }}>
                  <span style={{ fontWeight:500 }}>{f.type}</span>
                  <Badge type={f.paid?"paid":"unpaid"} />
                </div>
                {role==="teacher"&&<span style={{ fontSize:13, color:"var(--color-text-secondary)" }}>{f.student} · </span>}
                <span style={{ fontSize:13, color:"var(--color-text-secondary)" }}>Due: {f.due}</span>
              </div>
              <div style={{ display:"flex", gap:8, alignItems:"center" }}>
                <span style={{ fontWeight:500, fontSize:16 }}>₹{Number(f.amount).toLocaleString()}</span>
                {role==="teacher"&&<Btn variant={f.paid?"default":"success"} onClick={()=>dispatch({type:"TOGGLE_FEE",id:f.id})} style={{ fontSize:12,padding:"5px 10px" }}>{f.paid?"Unmark":"Mark paid"}</Btn>}
                {role==="teacher"&&<Btn variant="danger" onClick={()=>dispatch({type:"DELETE_FEE",id:f.id})} style={{ fontSize:12,padding:"5px 8px" }}>Del</Btn>}
              </div>
            </Card>
          ))}
          {/* Summary */}
          {role==="teacher"&&(
            <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:10, marginTop:16 }}>
              {[["Total fees",fees.reduce((a,f)=>a+Number(f.amount),0)],["Collected",fees.filter(f=>f.paid).reduce((a,f)=>a+Number(f.amount),0)],["Pending",fees.filter(f=>!f.paid).reduce((a,f)=>a+Number(f.amount),0)]].map(([l,v])=>(
                <div key={l} style={{ background:"var(--color-background-secondary)", borderRadius:8, padding:"1rem", textAlign:"center" }}>
                  <div style={{ fontSize:12, color:"var(--color-text-secondary)", marginBottom:4 }}>{l}</div>
                  <div style={{ fontSize:18, fontWeight:500 }}>₹{v.toLocaleString()}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TIMETABLE */}
      {activeTab === "timetable" && (
        <div>
          <p style={{ fontSize:14, color:"var(--color-text-secondary)", marginBottom:14 }}>Class 10A weekly schedule</p>
          <div style={{ overflowX:"auto" }}>
            <table style={{ width:"100%", borderCollapse:"collapse", fontSize:13, tableLayout:"fixed" }}>
              <thead>
                <tr style={{ background:"var(--color-background-secondary)" }}>
                  <th style={{ padding:"8px 6px", textAlign:"left", border:"0.5px solid var(--color-border-tertiary)", width:80, fontWeight:500 }}>Day</th>
                  {PERIODS.map(p=><th key={p} style={{ padding:"8px 4px", textAlign:"center", border:"0.5px solid var(--color-border-tertiary)", fontWeight:500, color:"var(--color-text-secondary)", fontSize:11 }}>{p}</th>)}
                </tr>
              </thead>
              <tbody>
                {DAYS.map(day=>(
                  <tr key={day} style={{ background: day===today?"#E6F1FB":"var(--color-background-primary)" }}>
                    <td style={{ padding:"8px 6px", border:"0.5px solid var(--color-border-tertiary)", fontWeight: day===today?500:400, color: day===today?"#185FA5":"var(--color-text-primary)", fontSize:13 }}>{day.slice(0,3)}</td>
                    {TIMETABLE[day].map((sub,i)=>(
                      <td key={i} style={{ padding:"6px 4px", border:"0.5px solid var(--color-border-tertiary)", textAlign:"center", color: sub==="—"?"var(--color-text-tertiary)":"var(--color-text-primary)" }}>{sub}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {today && DAYS.includes(today) && (
            <div style={{ marginTop:14, padding:"10px 14px", background:"#E6F1FB", borderRadius:8, fontSize:13, color:"#185FA5" }}>
              Today is <b>{today}</b>. Highlighted in the table above.
            </div>
          )}
        </div>
      )}

      {/* NOTICES */}
      {activeTab === "notices" && (
        <div>
          {role==="teacher"&&(
            <div style={{ marginBottom:14 }}>
              <Btn variant="primary" onClick={()=>setShowNoticeForm(!showNoticeForm)}>+ Post notice</Btn>
              {showNoticeForm&&(
                <Card style={{ background:"var(--color-background-secondary)", marginTop:12 }}>
                  <Inp placeholder="Title" value={noticeForm.title} onChange={e=>setNoticeForm({...noticeForm,title:e.target.value})} />
                  <textarea value={noticeForm.body} onChange={e=>setNoticeForm({...noticeForm,body:e.target.value})} placeholder="Notice content..." rows={3} style={{ width:"100%", boxSizing:"border-box", padding:"7px 10px", borderRadius:8, border:"0.5px solid var(--color-border-secondary)", background:"var(--color-background-primary)", color:"var(--color-text-primary)", fontSize:14, marginBottom:8, resize:"vertical" }} />
                  <Inp placeholder="Author / From" value={noticeForm.author} onChange={e=>setNoticeForm({...noticeForm,author:e.target.value})} />
                  <div style={{ display:"flex",gap:8 }}><Btn variant="primary" onClick={addNotice}>Post</Btn><Btn onClick={()=>setShowNoticeForm(false)}>Cancel</Btn></div>
                </Card>
              )}
            </div>
          )}
          {notices.map(n=>(
            <Card key={n.id}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
                <div style={{ flex:1 }}>
                  <div style={{ fontWeight:500, marginBottom:4 }}>{n.title}</div>
                  <p style={{ margin:"0 0 6px", fontSize:14, color:"var(--color-text-secondary)" }}>{n.body}</p>
                  <span style={{ fontSize:12, color:"var(--color-text-tertiary)" }}>{n.date}{n.author&&` · ${n.author}`}</span>
                </div>
                {role==="teacher"&&<Btn variant="danger" onClick={()=>dispatch({type:"DELETE_NOTICE",id:n.id})} style={{ fontSize:12,padding:"5px 8px",marginLeft:8 }}>Del</Btn>}
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* EXAMS */}
      {activeTab === "exams" && (
        <div>
          {role==="teacher"&&(
            <div style={{ marginBottom:14 }}>
              <Btn variant="primary" onClick={()=>setShowExamForm(!showExamForm)}>+ Add exam</Btn>
              {showExamForm&&(
                <Card style={{ background:"var(--color-background-secondary)", marginTop:12 }}>
                  <Inp placeholder="Exam name" value={examForm.name} onChange={e=>setExamForm({...examForm,name:e.target.value})} />
                  <Sel value={examForm.subject} onChange={e=>setExamForm({...examForm,subject:e.target.value})}>{SUBJECTS.map(s=><option key={s}>{s}</option>)}</Sel>
                  <Inp type="date" value={examForm.date} onChange={e=>setExamForm({...examForm,date:e.target.value})} />
                  <div style={{ display:"flex",gap:8 }}><Btn variant="primary" onClick={addExam}>Save</Btn><Btn onClick={()=>setShowExamForm(false)}>Cancel</Btn></div>
                </Card>
              )}
            </div>
          )}
          {[...exams].sort((a,b)=>a.date.localeCompare(b.date)).map(ex=>{
            const d = daysUntil(ex.date);
            const [bg,color] = d<=3?["#FCEBEB","#A32D2D"]:d<=7?["#FAEEDA","#854F0B"]:["#E6F1FB","#185FA5"];
            return (
              <Card key={ex.id} style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                <div>
                  <div style={{ display:"flex", gap:6, alignItems:"center", marginBottom:2 }}>
                    <span style={{ fontWeight:500 }}>{ex.name}</span>
                    <span style={{ fontSize:12, background:"#EEEDFE", color:"#3C3489", padding:"2px 10px", borderRadius:99 }}>{ex.subject}</span>
                  </div>
                  <span style={{ fontSize:13, color:"var(--color-text-secondary)" }}>{ex.date}</span>
                </div>
                <div style={{ display:"flex", gap:8, alignItems:"center" }}>
                  <span style={{ background:bg, color, fontSize:13, fontWeight:500, padding:"4px 12px", borderRadius:99 }}>{d<0?"Done":d===0?"Today!":d===1?"Tomorrow":`${d} days`}</span>
                  {role==="teacher"&&<Btn variant="danger" onClick={()=>dispatch({type:"DELETE_EXAM",id:ex.id})} style={{ fontSize:12,padding:"5px 8px" }}>Del</Btn>}
                </div>
              </Card>
            );
          })}
        </div>
      )}

      {/* CHAT */}
      {activeTab === "chat" && (
        <div>
          <div style={{ background:"var(--color-background-secondary)", borderRadius:12, padding:"1rem", minHeight:300, maxHeight:380, overflowY:"auto", marginBottom:12, display:"flex", flexDirection:"column", gap:8 }}>
            {chatMsgs.map(m=>{
              const mine = (role==="teacher"&&m.from==="Teacher")||(role==="student"&&m.from===myName);
              return (
                <div key={m.id} style={{ display:"flex", justifyContent:mine?"flex-end":"flex-start" }}>
                  <div style={{ maxWidth:"72%", background:mine?"#185FA5":"var(--color-background-primary)", color:mine?"#fff":"var(--color-text-primary)", borderRadius:mine?"12px 12px 2px 12px":"12px 12px 12px 2px", padding:"8px 12px", fontSize:14, border:mine?"none":"0.5px solid var(--color-border-tertiary)" }}>
                    <div style={{ fontSize:11, opacity:0.7, marginBottom:2 }}>{m.from} · {m.time}</div>
                    {m.text}
                  </div>
                </div>
              );
            })}
            <div ref={msgEnd} />
          </div>
          <div style={{ display:"flex", gap:8 }}>
            <Inp placeholder="Type a message..." value={msgText} onChange={e=>setMsgText(e.target.value)} onKeyDown={e=>e.key==="Enter"&&sendMsg()} style={{ marginBottom:0 }} />
            <Btn variant="primary" onClick={sendMsg} style={{ flexShrink:0 }}>Send</Btn>
          </div>
        </div>
      )}

      {/* PROFILE */}
      {activeTab === "profile" && (
        <div>
          {role==="teacher"&&(
            <div style={{ marginBottom:14 }}>
              <Sel value={profileStudent} onChange={e=>setProfileStudent(e.target.value)} style={{ width:200 }}>{STUDENTS.map(s=><option key={s.name}>{s.name}</option>)}</Sel>
            </div>
          )}
          {(() => {
            const s = STUDENTS.find(s=>s.name===(role==="student"?myName:profileStudent));
            if(!s) return null;
            const sAtt = attendance.filter(a=>a.student===s.name);
            const total=sAtt.length, present=sAtt.filter(a=>a.status==="present").length;
            const attPct = total>0?Math.round(present/total*100):0;
            const sGrades = grades.filter(g=>g.student===s.name);
            const avgMark = sGrades.length>0?Math.round(sGrades.reduce((a,g)=>a+(g.marks/g.total)*100,0)/sGrades.length):null;
            const sFees = fees.filter(f=>f.student===s.name);
            const unpaidFees = sFees.filter(f=>!f.paid).length;
            const initials = s.name.split(" ").map(w=>w[0]).join("");
            return (
              <div>
                <Card style={{ display:"flex", gap:16, alignItems:"center" }}>
                  <div style={{ width:56,height:56,borderRadius:"50%",background:"#EEEDFE",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:500,fontSize:18,color:"#3C3489",flexShrink:0 }}>{initials}</div>
                  <div>
                    <div style={{ fontWeight:500, fontSize:18 }}>{s.name}</div>
                    <div style={{ fontSize:13, color:"var(--color-text-secondary)" }}>Roll No: {s.roll} · Class {s.class}</div>
                    <div style={{ fontSize:13, color:"var(--color-text-secondary)" }}>{s.email}</div>
                    <div style={{ fontSize:13, color:"var(--color-text-secondary)" }}>{s.phone}</div>
                  </div>
                </Card>
                <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:10, margin:"14px 0" }}>
                  {[["Attendance",attPct+"%"],["Avg marks",avgMark!==null?avgMark+"%":"—"],["Unpaid fees",unpaidFees]].map(([l,v])=>(
                    <div key={l} style={{ background:"var(--color-background-secondary)", borderRadius:8, padding:"1rem", textAlign:"center" }}>
                      <div style={{ fontSize:12, color:"var(--color-text-secondary)", marginBottom:4 }}>{l}</div>
                      <div style={{ fontSize:20, fontWeight:500 }}>{v}</div>
                    </div>
                  ))}
                </div>
                {/* Attendance pie in profile */}
                {(() => {
                  const data = attPieData(s.name);
                  return data.length>0?(
                    <Card>
                      <p style={{ margin:"0 0 8px", fontWeight:500, fontSize:14 }}>Attendance breakdown</p>
                      <ResponsiveContainer width="100%" height={180}>
                        <PieChart>
                          <Pie data={data} cx="50%" cy="50%" innerRadius={45} outerRadius={65} dataKey="value">
                            {data.map((d,i)=><Cell key={i} fill={PIE_COLORS[d.name.toLowerCase()]}/>)}
                          </Pie>
                          <Tooltip formatter={(v,n)=>[`${v} days`,n]}/>
                          <Legend iconType="circle" iconSize={10} wrapperStyle={{ fontSize:12 }}/>
                        </PieChart>
                      </ResponsiveContainer>
                    </Card>
                  ):null;
                })()}
                <p style={{ fontWeight:500, margin:"14px 0 8px" }}>Recent grades</p>
                {sGrades.slice(-4).reverse().map(g=>{
                  const pct=Math.round((g.marks/g.total)*100);
                  const [bg,col]=pct>=80?["#eaf3de","#3B6D11"]:pct>=60?["#FAEEDA","#854F0B"]:["#FCEBEB","#A32D2D"];
                  return (
                    <Card key={g.id} style={{ display:"flex", justifyContent:"space-between", alignItems:"center" }}>
                      <div><span style={{ fontWeight:500 }}>{g.test}</span><span style={{ fontSize:12,marginLeft:8,background:"#EEEDFE",color:"#3C3489",padding:"2px 8px",borderRadius:99 }}>{g.subject}</span></div>
                      <span style={{ background:bg,color:col,fontSize:13,fontWeight:500,padding:"3px 10px",borderRadius:99 }}>{g.marks}/{g.total} · {pct}%</span>
                    </Card>
                  );
                })}
              </div>
            );
          })()}
        </div>
      )}
    </div>
  );
}