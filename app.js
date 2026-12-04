"use strict";
const start = "2026-12-05";
const end = "2027-02-28";
const dayMs = 86400000;
const technician = "Installation technician";
const tracks = ["Linux","CCNA","Python","AI & automation","Ansible",technician];
const dateAt = offset => new Date(Date.parse(start) + offset * dayMs).toISOString().slice(0,10);
const dateText = (date, weekday = false) => new Intl.DateTimeFormat("en-US",{timeZone:"UTC",month:"short",day:"numeric",...(weekday?{weekday:"short"}:{})}).format(new Date(date));
const localToday = () => new Intl.DateTimeFormat("en-CA",{timeZone:"America/New_York",year:"numeric",month:"2-digit",day:"2-digit"}).format(new Date());
const plan = weeks.map(([title,evidence,linux,ccna,automation],week) => ({
  title,evidence,start:dateAt(week*7),end:dateAt(week*7+6),
  days:[0,2,3,4,5,6].map((offset,index) => {
    const date = dateAt(week*7+offset);
    const [track,extra] = automation[index].split("|");
    return {date,tasks:[["Linux",linux[index],120],["CCNA",ccna[index],120],[track,extra,75]].map(([track,text,min],i)=>({id:date+"-"+i,date,track,text,min}))};
  })
}));
const weekOne = [
  ["Structured cabling, Cat6 and patch panels","Linux fundamentals","Draw a path from a wall jack through a Cat6 patch panel to a switch. Label both ends and explain what a wire-map test checks."],
  ["Fiber optics, connectors and testing","Linux file management","Compare single-mode and multimode fiber and identify LC and SC connectors. Interpret sample optical power and loss readings. Keep practice to diagrams or disconnected equipment."],
  ["Servers, switches, routers, racks and UPS","CCNA network devices","Sketch a rack elevation with a server, patch panel, switch, router and UPS. Label the data and power paths and explain the role of each device."],
  ["Ethernet, IP, DHCP, DNS and PoE","CCNA networking labs","Use Packet Tracer to verify a DHCP lease, gateway reachability and DNS resolution. Draw a PoE connection and compare power requirements to a sample switch budget."],
  ["Cable pathways, labeling and safety","Python and Bash","Draw a cable route with labels at both ends. Identify clearance and trip hazards and write a short pre-installation checklist."],
  ["Troubleshooting and service documentation","AI and Ansible introduction","Diagnose a simulated link issue. Document symptoms, checks, resolution and customer handoff in a service ticket."]
];
const firstWeek = plan[0];
firstWeek.title = "Installation technician foundations";
firstWeek.evidence = "Save a Cat6 path diagram, a fiber test interpretation, a rack sketch and a verified service ticket.";
const sunday = dateAt(1);
firstWeek.days.splice(1,0,{date:sunday,tasks:[
  {id:sunday+"-files",date:sunday,track:"Linux",min:120,text:"Practice mkdir, cp, mv and find in a disposable directory. Verify the resulting tree with ls."},
  {id:sunday+"-notes",date:sunday,track:"Linux",min:90,text:"Repeat the file exercise without notes, then log commands, expected output and what you observed."}
]});
firstWeek.days.slice(0,6).forEach((day,index)=>{
  const [focus,roadmap,lab] = weekOne[index];
  day.focus = focus;
  day.roadmap = roadmap;
  if(index!==1) day.tasks.forEach((task,i)=>{task.min=[90,75,45][i];});
  day.tasks.unshift({id:day.date+"-installation",date:day.date,track:technician,min:120,text:lab});
  if(index===4)day.tasks.find(task=>task.track==="Python").text += " Write a short Bash loop to check that your expected lab files exist, using test and printf.";
  if(index===5){
    const ai = day.tasks.find(task=>task.track==="AI & automation");
    ai.min=20;
    ai.text += " Review a sanitized service ticket with AI and verify its suggested checks.";
    day.tasks.push({id:day.date+"-ansible",date:day.date,track:"Ansible",min:25,text:"Follow the Ansible getting-started guide to install ansible-core in a Python virtual environment. Try ansible.builtin.ping with a localhost inventory and ansible_connection=local."});
  }
});
const friday = firstWeek.days[6];
friday.focus = "Optional interview preparation and review";
friday.roadmap = "Rest and catch-up";
friday.tasks.forEach(task=>{task.optional=true;task.min=0;});
friday.tasks.unshift({id:friday.date+"-installation",date:friday.date,track:technician,min:0,optional:true,text:"Practice explaining how you would troubleshoot a dead network jack. Rehearse a short example of documenting a service call and revisit any unfinished labs."});
plan.push({title:"Closeout & exam weekend",evidence:"Record your exam outcome or confirmed appointment and carry forward any open objectives.",start:"2027-02-27",end:end,days:[{date:"2027-02-27",tasks:[
  {id:"close-linux",date:"2027-02-27",track:"Linux",min:60,text:"Review the capstone evidence, restore runbook and remaining Linux skills."},
  {id:"close-ccna",date:"2027-02-27",track:"CCNA",min:120,text:"Use this optional alternate exam slot if booked, or recheck weak objectives and confirm your next appointment."},
  {id:"close-notes",date:"2027-02-27",track:"AI & automation",min:30,text:"Record your outcome, remaining work and next steps in the notebook."}
]}]});
const milestones = [
["VM and Packet Tracer baseline",0,"Save the Ubuntu architecture check and a successful two-host ping."],
["Linux fundamentals and VLANs",2,"Show a permissions test and VLAN trunk verification."],
["Storage, routing and OSPF",5,"Restore a file with matching contents and verify OSPFv2/v3 neighbors."],
["Server security and repeatable setup",7,"Show a tested restore and Ansible rerun with zero changes."],
["Integrated capstone",9,"Save reproducible Linux and simulated branch network evidence."],
["Exam readiness and closeout",12,"Log two fresh timed results, practical evidence and your CCNA outcome or booking."],
["Installation technician lab evidence",0,firstWeek.evidence]
];
const tasks = plan.flatMap(week=>week.days.flatMap(day=>day.tasks));
const requiredTasks = tasks.filter(task=>!task.optional);
const byId = Object.fromEntries(tasks.map(task=>[task.id,task]));
const key = "linux-ccna-study-desk-v1";
let state;
try {state=JSON.parse(localStorage.getItem(key)) ?? {};} catch {state={};}
for (const section of ["done","minutes","dates","milestones","notes","scores"]) state[section] ??= {};
let page="Dashboard", weekIndex=Math.max(0,Math.min(12,Math.floor((Date.parse(localToday())-Date.parse(start))/(7*dayMs)))), track="All tracks", onlyOpen=false, noteDate="", openDays=new Set(), labFilter="All tracks";
const view=document.querySelector("#view");
const escapeHtml=value=>String(value??"").replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
const minutes=task=>state.minutes[task.id]??task.min;
const due=task=>state.dates[task.date]??task.date;
const sum=list=>list.reduce((total,task)=>total+minutes(task),0);
const hm=value=>Math.floor(value/60)+"h "+String(value%60).padStart(2,"0")+"m";
const pending=()=>requiredTasks.filter(task=>!state.done[task.id]);
const filtered=(list,filter)=>list.filter(task=>filter==="All tracks"||task.track===filter);
const progress=(done,total)=>`<progress value="${done}" max="${total}" aria-label="${done} of ${total} tasks complete"></progress>`;
const pill=label=>`<span class="pill" data-track="${label}">${label}</span>`;
const button=(action,value,label,primary=false)=>`<button type="button" data-action="${action}" data-value="${value}"${primary?' class="primary"':""}>${label}</button>`;
const title=(heading,desc)=>`<h1>${heading}</h1><p class="muted">${desc}</p>`;
const options=(list,selected)=>list.map(label=>`<option${label===selected?" selected":""}>${label}</option>`).join("");
function save() {
  try {localStorage.setItem(key,JSON.stringify(state)); return true;}
  catch {alert("Browser storage is unavailable. Your changes are available until you close or reload this page."); return false;}
}
function dashboard() {
  const left=pending(), complete=requiredTasks.length-left.length;
  const today=localToday();
  const days=Math.max(0,Math.round((Date.parse(end)-Date.parse(today))/dayMs));
  const next=left.sort((a,b)=>due(a).localeCompare(due(b)))[0];
  const upcoming=next?left.filter(task=>due(task)===due(next)):[];
  const late=left.filter(task=>due(task)<today).length;
  return `<section class="hero"><div><div class="eyebrow">DECEMBER 2026 – FEBRUARY 2027</div><h1>Linux &amp; CCNA<br>Study Desk</h1><p>Build Linux administration skills and prepare for the CCNA 200‑301 v2.0 exam. Study six days each full week. Week 1 adds installation technician labs, with Friday reserved for optional review.</p>${button("page","Schedule","Open study schedule",true)}</div><div class="terminal" aria-label="Lab platforms"><div>$ uname -m</div><div>aarch64</div><div>Ubuntu 26.04 LTS in UTM<br>Packet Tracer on macOS</div></div></section>
  <section class="stats" aria-label="Roadmap progress">${[["Tasks complete",complete+" / "+requiredTasks.length,Math.round(complete/requiredTasks.length*100)+"% of roadmap"],["Study time left",hm(sum(left)),late+" tasks past their planned date"],["Target countdown",days+" days","February 28, 2027"],["Milestones",milestones.filter((_,i)=>state.milestones[i]).length+" / "+milestones.length,"Evidence checkpoints"]].map(([label,value,hint])=>`<div class="stat"><div class="sublabel">${label}</div><strong>${value}</strong><small>${hint}</small></div>`).join("")}</section>
  <section class="card"><div class="row wrap"><div><h2>Week 1 · Installation technician foundations</h2><p>Dec 5–11 · 33 hours by default · Friday optional</p></div>${button("open-week","0","View Week 1",true)}</div><p class="muted">Build cabling, fiber, rack, Ethernet and service documentation skills alongside the Linux and CCNA roadmap.</p></section>
  <div class="split"><div class="stack"><section class="card"><div class="row wrap"><h2>Next unfinished day</h2>${next?button("open-day",next.date,"Open study day"):""}</div>${next?`<p class="muted">${dateText(due(next),true)} · ${hm(sum(upcoming))} remaining</p>${upcoming.map(task=>`<div class="item">${pill(task.track)}<p>${task.text}</p>${studyLinks(task).map(([,name,,url])=>`<a class="study-link" href="${url}" target="_blank" rel="noopener">${name}</a>`).join(" ")}</div>`).join("")}`:"<p>Every scheduled task is complete.</p>"}</section><section class="card"><h2>Milestone checklist</h2>${milestones.map(([label,week,evidence],i)=>`<div class="item"><label><input type="checkbox" data-milestone="${i}" ${state.milestones[i]?"checked":""}><span><b>${label}</b> <small>· ${dateText(plan[week].end)}</small><br><small>${evidence}</small></span></label></div>`).join("")}</section></div>
  <div class="stack"><section class="card"><h2>Progress by track</h2>${tracks.map(name=>{const all=filtered(requiredTasks,name),done=all.filter(task=>state.done[task.id]).length;return `<div class="item"><div class="row">${pill(name)}<small>${done}/${all.length}</small></div>${progress(done,all.length)}</div>`;}).join("")}</section><section class="card"><h2>Exam appointment</h2><p class="muted">Target February 26–28. Cisco starts v2.0 testing February 3. Study materials are free. The exam has a separate fee.</p><label class="field">Booked date<input type="date" id="exam-date" value="${escapeHtml(state.exam??"")}"></label><p style="margin-top:10px"><a href="${resources[6][3]}" target="_blank" rel="noopener">Cisco scheduling</a></p></section></div></div>`;
}
function schedule() {
  const week=plan[weekIndex];
  const calendar=plan.flatMap(entry=>entry.days).filter(day=>due(day.tasks[0])>=week.start&&due(day.tasks[0])<=week.end).sort((a,b)=>due(a.tasks[0]).localeCompare(due(b.tasks[0])));
  const all=calendar.flatMap(day=>day.tasks).filter(task=>!task.optional);
  const open=all.filter(task=>!state.done[task.id]);
  const shown=[...calendar,...week.days.filter(day=>!calendar.includes(day))];
  return title("Study schedule","Adjust task minutes, move a study day within the roadmap, and check off work as you finish.")+`
  <div class="row wrap weekbar"><div class="actions"><button type="button" data-action="week" data-value="-1" ${weekIndex===0?"disabled":""}>Previous</button><select id="week" aria-label="Study week">${plan.map((entry,i)=>`<option value="${i}" ${weekIndex===i?"selected":""}>${i===12?"Closeout":"Week "+(i+1)} · ${dateText(entry.start)}–${dateText(entry.end)}</option>`).join("")}</select><button type="button" data-action="week" data-value="1" ${weekIndex===12?"disabled":""}>Next</button></div><div class="actions"><select id="track" aria-label="Filter by track">${options(["All tracks",...tracks],track)}</select><label><input id="only-open" type="checkbox" ${onlyOpen?"checked":""}> Unfinished only</label></div></div>
  <section class="card"><h2>${week.title}</h2><p>${week.evidence}</p><p class="muted">${hm(sum(all))} scheduled · ${hm(sum(open))} remaining · ${all.length-open.length}/${all.length} complete${weekIndex===12?" · Partial closing weekend":weekIndex===0?" · Friday optional":" · Sunday rest by default"}</p>${all.length?progress(all.length-open.length,all.length):""}<p class="sublabel">${weekIndex===0?"Week 1 defaults to six 5h 30m days. Optional tasks are tracked separately from scheduled totals.":"Weeks 2–12 default to 31h 30m."} Within each block, use the linked resources, do the lab, verify your result, and log evidence.</p></section>
  <div class="stack section-title">${shown.map(day=>{
    const matching=filtered(day.tasks,track).filter(task=>!onlyOpen||!state.done[task.id]);
    if(!matching.length)return "";
    const date=due(day.tasks[0]), shifted=date!==day.date;
    return `<details class="card day" data-day="${day.date}" ${openDays.has(day.date)?"open":""}><summary>${dateText(date,true)} · ${hm(sum(day.tasks))} · ${day.tasks.filter(task=>state.done[task.id]).length}/${day.tasks.length} complete${day.tasks.every(task=>task.optional)?" · Optional":""}${shifted?" · moved from "+dateText(day.date):""}</summary>
    ${day.focus?`<div class="item"><h3>${day.focus}</h3><p class="muted">Roadmap focus · ${day.roadmap}</p></div>`:""}
    <div class="row wrap item"><label class="field">Study date<input type="date" data-move="${day.date}" min="${start}" max="${end}" value="${date}"></label>${button("note",date,"Open notebook")}</div>
    ${matching.map(task=>`<div class="item task ${state.done[task.id]?"done":""}"><input type="checkbox" data-done="${task.id}" aria-label="Complete ${escapeHtml(task.text)}" ${state.done[task.id]?"checked":""}><div class="task-text">${pill(task.track)}<p>${task.text}</p>${studyLinks(task).map(([,name,,url])=>`<a class="study-link" href="${url}" target="_blank" rel="noopener">${name}</a>`).join(" ")}</div><label class="field sublabel">Minutes<input type="number" data-minutes="${task.id}" aria-label="Minutes for ${task.track}" min="0" max="720" step="1" value="${minutes(task)}"></label></div>`).join("")}</details>`;
  }).join("") || '<div class="card">No study blocks match this filter.</div>'}</div>`;
}
function practice() {
  const mock=[["mock1","Timed mock 1 · Week 11"],["mock2","Timed mock 2 · Week 12"]];
  return title("Practice tests","Use the short quizzes to check recall. Use fresh questions and timed labs to judge readiness.")+
  `<div class="split"><div class="stack">${quizzes.map(([name,questions],i)=>`<details class="card quiz"><summary>${name} · ${questions.length} questions${state.scores[i]!==undefined?" · last score "+state.scores[i]+"/"+questions.length:""}</summary><form data-quiz="${i}">${questions.map(([question,answers],j)=>`<fieldset><legend>${j+1}. ${question}</legend>${answers.map((answer,k)=>`<label><input type="radio" required name="q${j}" value="${k}"> ${answer}</label>`).join("")}</fieldset>`).join("")}<button class="primary">Grade quiz</button><div data-result aria-live="polite"></div></form></details>`).join("")}</div>
  <div class="stack"><section class="card"><h2>Timed mock checklist</h2><p>Use 120 minutes. Combine Cisco-blueprint questions with fresh topology fixes. Use the five domain weights of 25%, 25%, 20%, 20% and 10% in blueprint order.</p><p>For each miss, log the objective, your reasoning, the correct verification and a retest date.</p>${mock.map(([id,label])=>`<div class="item"><label class="field">${label}<span>Score (%)</span><input type="number" min="0" max="100" data-score="${id}" value="${escapeHtml(state.scores[id]??"")}"></label></div>`).join("")}<p class="notice">Personal readiness target: at least 80% on two fresh mocks, plus successful labs across the five domains. This is an internal study benchmark.</p><a href="${resources[3][3]}" target="_blank" rel="noopener">Cisco v2.0 exam topics</a></section>
  <section class="card"><h2>Timed practical drills</h2><p><b>Linux · 45 min.</b> Repair a lab file permission, diagnose a failing user service, and restore a folder into a clean path. Save the log and hashes.</p><p><b>CCNA · 45 min.</b> Fix three faults across a trunk, an OSPF adjacency and an ACL. Save before/after show output and reachability tests.</p>${button("page","Notebook","Record practical results")}</section></div></div>`;
}
function notebook() {
  const date=noteDate||(localToday()<start?start:localToday()>end?end:localToday());
  const entry=state.notes[date]??{};
  const entries=Object.keys(state.notes).sort().reverse();
  return title("Lab notebook","Record commands, evidence, weak areas and your next study actions. Entries save as you type.")+`
  <div class="split"><section class="card"><label class="field">Entry date<input type="date" id="note-date" min="${start}" max="${end}" value="${date}"></label><div class="formgrid section-title">${[["commands","Commands","Commands you ran and what they do"],["results","Lab results","Expected and actual output, errors and fixes"],["weak","Weak areas","Objectives to revisit and why"],["next","Next steps","What you will retest or build next"]].map(([field,label,hint])=>`<label class="field">${label}<textarea data-note="${field}" data-date="${date}" placeholder="${hint}">${escapeHtml(entry[field])}</textarea></label>`).join("")}</div><small id="saved" aria-live="polite">Saved in this browser</small></section>
  <div class="stack"><section class="card"><h2>Saved entries</h2><div id="note-entries" class="actions">${entries.map(item=>button("note",item,dateText(item,true))).join("")||"<p class='muted'>Your dated entries will appear here.</p>"}</div></section><section class="card"><h2>Back up your work</h2><p>Export notes, progress, practice scores and schedule changes as a JSON file. Import a backup to restore that state in another browser.</p><div class="actions">${button("export","","Export backup")}<label class="field">Import backup<input type="file" id="import" accept=".json,application/json"></label></div></section></div></div>`;
}
function resourcePage() {
  return title("Free learning resources","Use the official documentation alongside free videos and lab practice.")+
  `<section class="card"><h2>Lab setup for your MacBook</h2><p>Use your existing Ubuntu 26.04 LTS ARM64 VM in UTM. Run <code>uname -m</code> and <code>cat /etc/os-release</code> to verify the environment. On an 8 GB Mac, start with about 2 CPU cores and 2–3 GB RAM if your current VM needs tuning. Shut down the VM before changing its allocation.</p><p>Run Packet Tracer on macOS, keep topology files separate from the VM, and use a single local Ansible target. Take a snapshot if your VM type supports it, or back up the VM while powered off before system changes. For unsupported IOS features, practice interpreting documented output and identify which checks you could run on a supported device.</p></section>
  <div class="filters"><label class="field">Track<select id="resource-track">${options(["All tracks",...tracks],labFilter)}</select></label></div><div class="resources">${resources.filter(([group])=>labFilter==="All tracks"||group===labFilter).map(([group,name,description,url])=>`<article class="card">${pill(group)}<h3 style="margin-top:9px"><a href="${url}" target="_blank" rel="noopener">${name}</a></h3><p class="muted">${description}</p></article>`).join("")}</div>`;
}
const pages={Dashboard:dashboard,Schedule:schedule,Practice:practice,Notebook:notebook,Resources:resourcePage};
function render() {
  document.querySelectorAll("[data-page]").forEach(item=>item.setAttribute("aria-current",item.dataset.page===page?"page":"false"));
  view.innerHTML=pages[page]();
}
function go(nextPage){page=nextPage;render();window.scrollTo(0,0);}
view.addEventListener("toggle",event=>{
  const date=event.target.dataset.day;
  if(date)event.target.open?openDays.add(date):openDays.delete(date);
},true);
document.addEventListener("click",event=>{
  const item=event.target.closest("button");
  if(!item)return;
  const {action,value}=item.dataset;
  if(item.dataset.page)return go(item.dataset.page);
  if(action==="page")go(value);
  if(action==="open-week"){weekIndex=Number(value);track="All tracks";onlyOpen=false;openDays.add(plan[weekIndex].days[0].date);go("Schedule");}
  if(action==="week"){weekIndex+=Number(value);render();}
  if(action==="open-day"){
    const task=tasks.find(task=>task.date===value);
    weekIndex=plan.findIndex(week=>due(task)>=week.start&&due(task)<=week.end);
    openDays.add(value);track="All tracks";onlyOpen=false;go("Schedule");
    view.querySelector(`[data-day="${value}"]`)?.scrollIntoView({block:"nearest"});
  }
  if(action==="note"){noteDate=value;go("Notebook");}
  if(action==="export"){
    const url=URL.createObjectURL(new Blob([JSON.stringify(state,null,2)],{type:"application/json"}));
    const a=document.createElement("a");a.href=url;a.download="study-desk-backup.json";a.click();
    setTimeout(()=>URL.revokeObjectURL(url),1000);
  }
});
view.addEventListener("change",async event=>{
  const item=event.target,{done,minutes:minutesId,move,milestone,score}=item.dataset;
  if(done){state.done[done]=item.checked;save();}
  if(minutesId){
    if(!item.value || !item.checkValidity()){item.value=minutes(byId[minutesId]);return;}
    state.minutes[minutesId]=Number(item.value);save();
  }
  if(move){
    if(!item.value||!item.checkValidity()){item.value=state.dates[move]??move;return;}
    state.dates[move]=item.value;openDays.add(move);save();
  }
  if(milestone!==undefined){state.milestones[milestone]=item.checked;save();}
  if(score){
    if(!item.checkValidity())return;
    if(item.value==="")delete state.scores[score];else state.scores[score]=Number(item.value);
    save();return;
  }
  if(item.id==="exam-date"){state.exam=item.value;save();return;}
  if(item.id==="week")weekIndex=Number(item.value);
  if(item.id==="track")track=item.value;
  if(item.id==="only-open")onlyOpen=item.checked;
  if(item.id==="note-date"){
    if(!item.value||!item.checkValidity())return;
    noteDate=item.value;
  }
  if(item.id==="resource-track")labFilter=item.value;
  if(item.id==="import"){
    const file=item.files[0];
    if(!file)return;
    try {
      const backup=JSON.parse(await file.text());
      const map=(candidate,valid)=>candidate&&typeof candidate==="object"&&!Array.isArray(candidate)&&Object.entries(candidate).every(valid);
      const validDate=value=>typeof value==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(value)&&value>=start&&value<=end&& !isNaN(Date.parse(value)) && new Date(value).toISOString().slice(0,10)===value;
      const integer=(value,max)=>Number.isInteger(value)&&value>=0&&value<=max;
      if(!backup||!map(backup.done,([id,v])=>Object.hasOwn(byId,id)&&typeof v==="boolean")||
        !map(backup.minutes,([id,v])=>Object.hasOwn(byId,id)&&integer(v,720))||
        !map(backup.dates,([date,v])=>validDate(date)&&validDate(v))||
        !map(backup.milestones,([id,v])=>/^\d+$/.test(id)&&Number(id)<milestones.length&&typeof v==="boolean")||
        !map(backup.notes,([date,entry])=>validDate(date)&&map(entry,([field,v])=>["commands","results","weak","next"].includes(field)&&typeof v==="string"))||
        !map(backup.scores,([id,v])=>/^(mock[12]|[0-5])$/.test(id)&&integer(v,id.startsWith("mock")?100:5))||
        (backup.exam!==undefined&&backup.exam!==""&&!/^\d{4}-\d{2}-\d{2}$/.test(backup.exam)))throw new Error("Invalid backup");
      if(!confirm("Replace the schedule changes, progress and notebook in this browser with this backup?")){item.value="";return;}
      state=backup;save();
    }catch{alert("This file is not a valid Study Desk backup.");item.value="";return;}
  }
  if(done||minutesId||move||milestone!==undefined||["week","track","only-open","note-date","resource-track","import"].includes(item.id))render();
});
view.addEventListener("input",event=>{
  const {note,date}=event.target.dataset;
  if(!note)return;
  const entry=state.notes[date]??={};
  entry[note]=event.target.value;
  if(Object.values(entry).every(value=>value===""))delete state.notes[date];
  if(save())document.querySelector("#saved").textContent="Saved in this browser";
  document.querySelector("#note-entries").innerHTML=Object.keys(state.notes).sort().reverse().map(item=>button("note",item,dateText(item,true))).join("")||"<p class='muted'>Your dated entries will appear here.</p>";
});
view.addEventListener("submit",event=>{
  event.preventDefault();
  const form=event.target,index=Number(form.dataset.quiz),questions=quizzes[index][1],data=new FormData(form);
  const results=questions.map((question,j)=>Number(data.get("q"+j))===question[2]);
  const score=results.filter(Boolean).length;
  state.scores[index]=score;save();
  form.parentElement.querySelector("summary").textContent=`${quizzes[index][0]} · ${questions.length} questions · last score ${score}/${questions.length}`;
  form.querySelector("[data-result]").innerHTML=`<div class="notice"><b>${score}/${questions.length} correct</b><ol>${questions.map((question,j)=>`<li>${results[j]?"Correct.":"Review."} ${question[3]}</li>`).join("")}</ol></div>`;
});
if(weekIndex<plan.length)openDays.add(plan[weekIndex].days[0].date);
render();
