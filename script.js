const notices = [
  {title:"Semester preparation reminder",category:"Academic",date:"07 Dec 2026",body:"Students are encouraged to check their department communication channels for the latest academic instructions and schedules."},
  {title:"Campus activities and clubs",category:"Campus",date:"05 Dec 2026",body:"Keep an eye on official college announcements for upcoming club activities, workshops and student events."},
  {title:"Library and learning resources",category:"Reminder",date:"02 Dec 2026",body:"Please follow the library rules and check with library staff for current timings and resource availability."}
];
const schedule = [
  {time:"09:00 – 10:00",subject:"Programming",room:"Computer Lab"},
  {time:"10:00 – 11:00",subject:"Computer Networks",room:"Classroom"},
  {time:"11:15 – 12:15",subject:"Database Systems",room:"Classroom"},
  {time:"01:15 – 02:15",subject:"Web Technology",room:"Computer Lab"}
];
const subjects = [
  ["CT601","Programming","Theory","Department faculty"],
  ["CT602","Computer Networks","Theory","Department faculty"],
  ["CT603","Database Systems","Theory","Department faculty"],
  ["CT604","Web Technology","Practical","Department faculty"],
  ["CT605","Project Work","Practical","Project guide"],
  ["CT606","Professional Skills","Theory","Department faculty"]
];
const timetable = [
  ["Monday","Programming","Networks","Database","Web Tech","Project"],
  ["Tuesday","Networks","Web Tech","Programming","Project","Professional Skills"],
  ["Wednesday","Database","Programming","Networks","Web Tech","Project"],
  ["Thursday","Web Tech","Database","Project","Networks","Professional Skills"],
  ["Friday","Programming","Project","Web Tech","Database","Networks"]
];
const attendance = [
  ["Programming",88],["Computer Networks",84],["Database Systems",90],["Web Technology",82],["Project Work",91],["Professional Skills",81]
];
const events = [
  {day:"12",month:"DEC",title:"Student Club Meetup",desc:"A sample listing for student club discussions and activities."},
  {day:"18",month:"DEC",title:"Technology Workshop",desc:"A sample workshop listing. Confirm event details with the college."},
  {day:"05",month:"JAN",title:"Sports & Cultural Activities",desc:"A sample campus activity listing for the student community."}
];
const $ = s => document.querySelector(s);
const dashboardNotices = $("#dashboardNotices");
function noticeMarkup(n){return `<article class="notice-item"><div class="notice-symbol">♧</div><div><strong>${n.title}</strong><p>${n.body}</p><time>${n.date} · ${n.category}</time></div></article>`}
function eventMarkup(e, mini=false){return mini?`<div class="event-mini"><div class="event-date">${e.day}<small>${e.month}</small></div><div><strong>${e.title}</strong><small>Campus activity · Sample</small></div></div>`:`<article class="event-card"><div class="event-date">${e.day}<small>${e.month}</small></div><h3>${e.title}</h3><p>${e.desc}</p></article>`}
dashboardNotices.innerHTML=notices.map(noticeMarkup).join("");
$("#allNotices").innerHTML=notices.map(n=>`<article class="notice-card"><span class="category">${n.category}</span><h3>${n.title}</h3><p>${n.body}</p><time>${n.date}</time></article>`).join("");
$("#dashboardSchedule").innerHTML=schedule.map(s=>`<div class="schedule-item"><span class="schedule-time">${s.time}</span><div><strong>${s.subject}</strong><small>${s.room}</small></div></div>`).join("");
$("#dashboardEvents").innerHTML=events.map(e=>eventMarkup(e,true)).join("");
$("#allEvents").innerHTML=events.map(e=>eventMarkup(e)).join("");
$("#subjectRows").innerHTML=subjects.map(s=>`<tr>${s.map(v=>`<td>${v}</td>`).join("")}</tr>`).join("");
$("#timetableRows").innerHTML=timetable.map(row=>`<tr>${row.map(v=>`<td>${v}</td>`).join("")}</tr>`).join("");
$("#attendanceRows").innerHTML=attendance.map(([name,pct])=>`<div class="attendance-row"><div><strong>${name}</strong><small>${pct}%</small></div><span></span><div class="progress"><i style="width:${pct}%"></i></div></div>`).join("");
$("#todayLabel").textContent=new Intl.DateTimeFormat("en-IN",{weekday:"short",day:"numeric",month:"short",year:"numeric"}).format(new Date());
function showPage(id){const target=document.getElementById(id)||$("#dashboard");document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active",p===target));document.querySelectorAll(".nav-link").forEach(a=>a.classList.toggle("active",a.dataset.page===target.id));$("#pageCrumb").textContent=target.id.charAt(0).toUpperCase()+target.id.slice(1);$("#sidebar").classList.remove("open");window.scrollTo({top:0,behavior:"smooth"});}
document.querySelectorAll(".nav-link").forEach(a=>a.addEventListener("click",e=>{e.preventDefault();history.replaceState(null,"",a.getAttribute("href"));showPage(a.dataset.page)}));
window.addEventListener("hashchange",()=>showPage(location.hash.slice(1)||"dashboard"));
$("#menuToggle").addEventListener("click",()=>$("#sidebar").classList.toggle("open"));
$("#themeToggle").addEventListener("click",()=>{document.body.classList.toggle("dark");localStorage.setItem("pcpc-theme",document.body.classList.contains("dark")?"dark":"light")});
if(localStorage.getItem("pcpc-theme")==="dark")document.body.classList.add("dark");
$("#noticeSearch").addEventListener("input",e=>{const q=e.target.value.toLowerCase();$("#allNotices").innerHTML=notices.filter(n=>(n.title+" "+n.body+" "+n.category).toLowerCase().includes(q)).map(n=>`<article class="notice-card"><span class="category">${n.category}</span><h3>${n.title}</h3><p>${n.body}</p><time>${n.date}</time></article>`).join("")||"<p class='muted'>No matching notices found.</p>"});
const saved=JSON.parse(localStorage.getItem("pcpc-profile")||"{}");
if(saved.name){$("#nameInput").value=saved.name;$("#regInput").value=saved.reg||"DEMO-0000";$("#welcomeName").textContent=saved.name;$("#profileName").textContent=saved.name;$(".avatar").textContent=saved.name.charAt(0).toUpperCase();$(".profile-avatar").textContent=saved.name.charAt(0).toUpperCase()}
$("#profileForm").addEventListener("submit",e=>{e.preventDefault();const name=$("#nameInput").value.trim();const reg=$("#regInput").value.trim();if(!name)return;localStorage.setItem("pcpc-profile",JSON.stringify({name,reg}));$("#welcomeName").textContent=name;$("#profileName").textContent=name;$(".avatar").textContent=name.charAt(0).toUpperCase();$(".profile-avatar").textContent=name.charAt(0).toUpperCase();$("#profileMessage").textContent="Profile saved in this browser. It is not sent to the college.";});
showPage(location.hash.slice(1)||"dashboard");
