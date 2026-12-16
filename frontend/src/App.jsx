import { useEffect, useMemo, useState } from "react";
import { request } from "./api";
import { Activity, Plus, Search, Sparkles, LogOut, CheckCircle2, Circle, Clock3, Trash2, Pencil, X, ListTodo, AlertCircle } from "lucide-react";

const blank = { title: "", description: "", category: "General", priority: "Medium", status: "Todo", dueDate: "" };
function App() {
  const [user, setUser] = useState(null), [token, setToken] = useState(localStorage.getItem("taskflow_token"));
  const [authMode, setAuthMode] = useState("login"), [auth, setAuth] = useState({ name: "", email: "", password: "" });
  const [tasks, setTasks] = useState([]), [stats, setStats] = useState({ total: 0, todo: 0, inProgress: 0, completed: 0, overdue: 0, completionRate: 0 });
  const [formOpen, setFormOpen] = useState(false), [editing, setEditing] = useState(null), [form, setForm] = useState(blank);
  const [search, setSearch] = useState(""), [status, setStatus] = useState(""), [priority, setPriority] = useState(""), [sort, setSort] = useState("createdAt");
  const [busy, setBusy] = useState(false), [error, setError] = useState(""), [aiBusy, setAiBusy] = useState(false), [aiResult, setAiResult] = useState(null);

  async function load() {
    const params = new URLSearchParams({ sort });
    if (search) params.set("search", search);
    if (status) params.set("status", status);
    if (priority) params.set("priority", priority);
    const [t, s] = await Promise.all([request(`/tasks?${params}`), request("/tasks/stats")]);
    setTasks(t.tasks); setStats(s.stats);
  }
  useEffect(() => {
    if (!token) return;
    request("/auth/me").then(r => { setUser(r.user); return load(); }).catch(() => logout());
  }, [token]);
  useEffect(() => { if (token && user) load().catch(e => setError(e.message)); }, [search, status, priority, sort]);
  function logout() { localStorage.removeItem("taskflow_token"); setToken(null); setUser(null); setTasks([]); }
  async function submitAuth(e) {
    e.preventDefault(); setBusy(true); setError("");
    try {
      const data = await request(`/auth/${authMode}`, { method: "POST", body: JSON.stringify(auth) });
      localStorage.setItem("taskflow_token", data.token); setToken(data.token); setUser(data.user);
    } catch (e) { setError(e.message); } finally { setBusy(false); }
  }
  function openNew() { setEditing(null); setForm(blank); setFormOpen(true); setAiResult(null); }
  function openEdit(task) { setEditing(task._id); setForm({ ...task, dueDate: task.dueDate ? task.dueDate.slice(0, 10) : "" }); setFormOpen(true); setAiResult(null); }
  async function saveTask(e) {
    e.preventDefault(); setBusy(true); setError("");
    try {
      const payload = { ...form, dueDate: form.dueDate || null };
      await request(editing ? `/tasks/${editing}` : "/tasks", { method: editing ? "PATCH" : "POST", body: JSON.stringify(payload) });
      setFormOpen(false); await load();
    } catch (e) { setError(e.message); } finally { setBusy(false); }
  }
  async function removeTask(id) {
    if (!confirm("Delete this task?")) return;
    try { await request(`/tasks/${id}`, { method: "DELETE" }); await load(); } catch (e) { setError(e.message); }
  }
  async function assist(mode) {
    setAiBusy(true); setAiResult(null); setError("");
    try {
      const result = await request("/ai/assist", { method: "POST", body: JSON.stringify({ title: form.title, description: form.description, mode }) });
      setAiResult(result);
      if (mode === "description") setForm(f => ({ ...f, description: result.description }));
      else setForm(f => ({ ...f, steps: result.steps }));
    } catch (e) { setError(e.message); } finally { setAiBusy(false); }
  }
  if (!token || !user) return <main className="auth-page"><div className="auth-card"><div className="brand-mark"><Activity size={22}/></div><p className="eyebrow">TASKFLOW AI</p><h1>{authMode === "login" ? "Welcome back" : "Create your account"}</h1><p className="muted">Plan clearly. Focus deeply. Get things done.</p>
    <form onSubmit={submitAuth} className="stack">{authMode === "register" && <label>Full name<input required value={auth.name} onChange={e => setAuth({...auth, name:e.target.value})} placeholder="Your name"/></label>}<label>Email<input type="email" required value={auth.email} onChange={e => setAuth({...auth, email:e.target.value})} placeholder="you@example.com"/></label><label>Password<input type="password" minLength="8" required value={auth.password} onChange={e => setAuth({...auth, password:e.target.value})} placeholder="At least 8 characters"/></label>{error && <p className="error">{error}</p>}<button className="primary full" disabled={busy}>{busy ? "Please wait..." : authMode === "login" ? "Sign in" : "Create account"}</button></form>
    <p className="switch-auth">{authMode === "login" ? "New to TaskFlow? " : "Already have an account? "}<button className="link" onClick={() => {setAuthMode(authMode === "login" ? "register" : "login");setError("");}}> {authMode === "login" ? "Create an account" : "Sign in"}</button></p></div></main>;
  return <div className="app-shell"><aside className="sidebar"><div className="brand"><span className="brand-mark"><Activity size={20}/></span><b>TaskFlow<span> AI</span></b></div><div className="side-label">WORKSPACE</div><div className="nav-item active"><ListTodo size={18}/> My Tasks</div><div className="side-bottom"><div className="avatar">{user.name?.[0]?.toUpperCase()}</div><div className="user-meta"><b>{user.name}</b><small>{user.email}</small></div><button className="icon-btn" title="Sign out" onClick={logout}><LogOut size={17}/></button></div></aside>
  <main className="main"><header className="topbar"><div><p className="eyebrow">YOUR WORKSPACE</p><h1>Good day, {user.name?.split(" ")[0]} <span>✦</span></h1><p className="muted">Here’s what’s happening with your tasks today.</p></div><button className="primary" onClick={openNew}><Plus size={18}/> New task</button></header>
  {error && <div className="notice"><AlertCircle size={16}/>{error}<button onClick={()=>setError("")}><X size={15}/></button></div>}
  <section className="stats-grid"><Stat icon={<ListTodo/>} label="Total tasks" value={stats.total} tone="violet"/><Stat icon={<Clock3/>} label="In progress" value={stats.inProgress} tone="blue"/><Stat icon={<CheckCircle2/>} label="Completed" value={stats.completed} tone="green"/><Stat icon={<AlertCircle/>} label="Overdue" value={stats.overdue} tone="orange"/></section>
  <section className="progress-card"><div><div className="section-title">Your progress</div><p className="muted">Keep moving forward, one task at a time.</p></div><div className="progress-right"><b>{stats.completionRate}%</b><div className="progress-track"><div style={{width:`${stats.completionRate}%`}}/></div><small>{stats.completed} of {stats.total} completed</small></div></section>
  <section className="task-section"><div className="section-heading"><div><h2>My tasks</h2><p className="muted">Manage and prioritize your work.</p></div><span className="count-pill">{tasks.length} tasks</span></div>
  <div className="toolbar"><div className="searchbox"><Search size={17}/><input placeholder="Search tasks..." value={search} onChange={e=>setSearch(e.target.value)}/></div><select value={status} onChange={e=>setStatus(e.target.value)}><option value="">All statuses</option><option>Todo</option><option>In Progress</option><option>Completed</option></select><select value={priority} onChange={e=>setPriority(e.target.value)}><option value="">All priorities</option><option>High</option><option>Medium</option><option>Low</option></select><select value={sort} onChange={e=>setSort(e.target.value)}><option value="createdAt">Newest</option><option value="dueDate">Due date</option><option value="priority">Priority</option><option value="title">Title</option></select></div>
  {tasks.length === 0 ? <div className="empty"><div className="empty-icon"><ListTodo size={26}/></div><h3>No tasks found</h3><p className="muted">Create a task to get your day moving.</p><button className="primary" onClick={openNew}><Plus size={17}/> Create your first task</button></div> : <div className="task-list">{tasks.map(task=><article className="task-card" key={task._id}><button className={`check ${task.status==="Completed"?"checked":""}`} title="Toggle completed" onClick={async()=>{await request(`/tasks/${task._id}`,{method:"PATCH",body:JSON.stringify({status:task.status==="Completed"?"Todo":"Completed"})});load();}}>{task.status==="Completed"?<CheckCircle2 size={21}/>:<Circle size={21}/>}</button><div className="task-content"><div className="task-title-row"><h3 className={task.status==="Completed"?"done":""}>{task.title}</h3><span className={`priority ${task.priority.toLowerCase()}`}>{task.priority}</span></div><p>{task.description || "No description added."}</p><div className="task-meta"><span>{task.category}</span><span className="dot">·</span><span>{task.status}</span>{task.dueDate && <><span className="dot">·</span><span>Due {new Date(task.dueDate).toLocaleDateString()}</span></>}</div>{task.steps?.length>0 && <details><summary>AI action steps ({task.steps.length})</summary><ol>{task.steps.map((s,i)=><li key={i}>{s}</li>)}</ol></details>}</div><div className="task-actions"><button className="icon-btn" title="Edit" onClick={()=>openEdit(task)}><Pencil size={16}/></button><button className="icon-btn danger" title="Delete" onClick={()=>removeTask(task._id)}><Trash2 size={16}/></button></div></article>)}</div>}</section></main>
  {formOpen && <div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setFormOpen(false);}}><div className="modal"><div className="modal-head"><div><p className="eyebrow">{editing?"UPDATE TASK":"NEW TASK"}</p><h2>{editing?"Edit task":"Create a task"}</h2></div><button className="icon-btn" onClick={()=>setFormOpen(false)}><X/></button></div><form onSubmit={saveTask} className="stack"><label>Task title<input required maxLength="120" value={form.title} onChange={e=>setForm({...form,title:e.target.value})} placeholder="e.g. Prepare project presentation"/></label><label>Description<textarea rows="3" value={form.description} onChange={e=>setForm({...form,description:e.target.value})} placeholder="What needs to get done?"/></label><div className="ai-actions"><button type="button" className="ai-button" disabled={aiBusy||!form.title.trim()} onClick={()=>assist("description")}><Sparkles size={15}/> {aiBusy?"Thinking...":"Generate description"}</button><button type="button" className="ai-button" disabled={aiBusy||!form.title.trim()} onClick={()=>assist("breakdown")}><Sparkles size={15}/> Break into steps</button></div>{aiResult && <div className="ai-result"><b><Sparkles size={15}/> AI suggestion · {aiResult.provider}</b>{aiResult.steps && <ol>{aiResult.steps.map((s,i)=><li key={i}>{s}</li>)}</ol>}<small>AI output is a suggestion. Review it before saving.</small></div>}<div className="form-grid"><label>Category<input value={form.category} onChange={e=>setForm({...form,category:e.target.value})}/></label><label>Due date<input type="date" value={form.dueDate||""} onChange={e=>setForm({...form,dueDate:e.target.value})}/></label><label>Priority<select value={form.priority} onChange={e=>setForm({...form,priority:e.target.value})}><option>Low</option><option>Medium</option><option>High</option></select></label><label>Status<select value={form.status} onChange={e=>setForm({...form,status:e.target.value})}><option>Todo</option><option>In Progress</option><option>Completed</option></select></label></div><div className="modal-footer"><button type="button" className="secondary" onClick={()=>setFormOpen(false)}>Cancel</button><button className="primary" disabled={busy}>{busy?"Saving...":editing?"Save changes":"Create task"}</button></div></form></div></div>}
  </div>;
}
function Stat({icon,label,value,tone}) { return <div className="stat-card"><div className={`stat-icon ${tone}`}>{icon}</div><div><p>{label}</p><strong>{value}</strong></div></div>; }
export default App;