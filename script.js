fetch('registry_LATEST.json')
.then(res => res.json())
.then(data => renderAll(data));

function renderAll(rows){
renderTable(rows);
renderTimeline(rows);
runKARE(rows);
renderGraph(rows);
}

function renderTable(rows){
let html="<tr><th>ID</th><th>Folder</th><th>Chat</th><th>Status</th></tr>";
rows.forEach(r=>{
html+=<tr>
<td></td>
<td></td>
<td></td>
<td></td>
</tr>;
});
document.getElementById("table").innerHTML=html;
}

function filterTable(){
let val=document.getElementById("search").value.toLowerCase();
let trs=document.querySelectorAll("#table tr");
trs.forEach(tr=>{
tr.style.display=tr.innerText.toLowerCase().includes(val)?"":"none";
});
}

function renderTimeline(rows){
let t=document.getElementById("timeline");
t.innerHTML="";
rows.forEach(r=>{
t.innerHTML+=<div> → </div>;
});
}

function runKARE(rows){
let html="";
rows.forEach(r=>{
let score=(r.kci||50)-(r.sync_status==="OFFLINE"?20:0);
html+=<div> → </div>;
});
document.getElementById("anomalies").innerHTML=html;
}
