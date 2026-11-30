/* DAMSAM TREATS admin prototype.
   Uses browser localStorage for UI testing only. It is not secure multi-user storage.
   Replace the storage adapter with your Supabase client when your database is ready. */
const STORE_KEY = "damsam_admin_prototype_v1";
const $ = id => document.getElementById(id);
const money = n => "₦" + Number(n || 0).toLocaleString("en-NG", {maximumFractionDigits:2});
const dateKey = d => { const x = d || new Date(); return [x.getFullYear(),String(x.getMonth()+1).padStart(2,"0"),String(x.getDate()).padStart(2,"0")].join("-"); };
const timeText = value => value ? new Date(value).toLocaleTimeString("en-NG",{hour:"2-digit",minute:"2-digit"}) : "—";
const stamp = value => new Date(value).toLocaleString("en-NG",{dateStyle:"medium",timeStyle:"short"});
const safe = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
let state = loadState();
let scanner = null;
let currentQrStaff = null;

// Demo-only sign-in gate. Real authentication must be enforced by Supabase/server rules.
const ADMIN_USERNAME="admin";
const ADMIN_PASSWORD="admin";
function showAdminApp(){ $("loginScreen").hidden=true; $("adminApp").hidden=false; }
if(sessionStorage.getItem("damsam_admin_logged_in")==="yes") showAdminApp();
$("adminLoginForm").addEventListener("submit",e=>{
  e.preventDefault();
  const username=$("adminUsername").value.trim();
  const password=$("adminPassword").value;
  if(username===ADMIN_USERNAME && password===ADMIN_PASSWORD){
    sessionStorage.setItem("damsam_admin_logged_in","yes");
    $("loginError").textContent="";
    showAdminApp();
  }else{
    $("loginError").textContent="Incorrect username or password. Please try again.";
    $("adminPassword").value="";
    $("adminPassword").focus();
  }
});
$("adminLogout").addEventListener("click",()=>{
  sessionStorage.removeItem("damsam_admin_logged_in");
  $("adminApp").hidden=true;
  $("loginScreen").hidden=false;
  $("adminLoginForm").reset();
});

function loadState(){
  try {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY));
    if(saved) return {...saved,products:saved.products||[],staff:saved.staff||[],movements:saved.movements||[],attendance:saved.attendance||[]};
  } catch(e){ console.warn("Could not read saved prototype data",e); }
  return {products:[
    {id:"p1",name:"Chicken breast",category:"Meat",unit:"kg",cost:6500,price:8500,qty:12,min:5},
    {id:"p2",name:"Shawarma wraps",category:"Packaging",unit:"pack",cost:1800,price:0,qty:3,min:5},
    {id:"p3",name:"Cooking oil",category:"Groceries",unit:"litre",cost:3200,price:0,qty:8,min:3},
    {id:"p4",name:"Soft drinks",category:"Drinks",unit:"bottle",cost:450,price:700,qty:0,min:12}
  ],staff:[],movements:[],attendance:[]};
}
function save(){ localStorage.setItem(STORE_KEY,JSON.stringify(state)); renderAll(); }
function toast(message){ const el=$("toast"); el.textContent=message; el.classList.add("show"); clearTimeout(toast.timer); toast.timer=setTimeout(()=>el.classList.remove("show"),2400); }
function statusOf(p){ return Number(p.qty)<=0?"out":Number(p.qty)<=Number(p.min)?"low":"good"; }
function statusLabel(s){ return s==="out"?"Out of stock":s==="low"?"Low stock":"In stock"; }
function go(view){ document.querySelectorAll(".view").forEach(v=>v.classList.toggle("active",v.id==="view-"+view)); document.querySelectorAll(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.view===view)); const labels={dashboard:"Dashboard",inventory:"Inventory",movements:"Stock movements",staff:"Staff management",attendance:"QR attendance",reports:"Reports"}; $("pageTitle").textContent=labels[view]||"Dashboard"; $("sidebar").classList.remove("open"); if(view==="attendance") renderAttendance(); }
function openModal(id){ $("modalBackdrop").classList.add("show"); document.querySelectorAll(".modal").forEach(m=>m.classList.toggle("active",m.id===id)); }
function closeModal(){ $("modalBackdrop").classList.remove("show"); document.querySelectorAll(".modal").forEach(m=>m.classList.remove("active")); }
function renderDashboard(){
  const low=state.products.filter(p=>statusOf(p)!=="good");
  $("statProducts").textContent=state.products.length;
  $("statValue").textContent=money(state.products.reduce((s,p)=>s+Number(p.qty)*Number(p.cost),0));
  $("statLow").textContent=low.length;
  $("statStaff").textContent=state.staff.filter(s=>s.active!==false).length;
  const total=state.products.length||1, counts={good:0,low:0,out:0}; state.products.forEach(p=>counts[statusOf(p)]++);
  $("stockHealth").innerHTML=[["In stock",counts.good,"good"],["Low stock",counts.low,"low"],["Out of stock",counts.out,"out"]].map(([label,n,cls])=>'<div class="health-line '+cls+'"><span>'+label+'</span><div class="health-track"><i style="width:'+(n/total*100)+'%"></i></div><b>'+n+'</b></div>').join("");
  const today=state.attendance.filter(a=>a.date===dateKey());
  const present=today.filter(a=>!a.clockOut).length, completed=today.filter(a=>a.clockOut).length;
  $("presentToday").textContent=present; $("completedToday").textContent=completed; $("notInToday").textContent=Math.max(0,state.staff.filter(s=>s.active!==false).length-today.length);
  $("recentAttendance").innerHTML=today.slice(-4).reverse().map(a=>{const s=state.staff.find(x=>x.id===a.staffId);return '<div class="mini-row"><b>'+safe(s?.name||"Former staff")+'</b><span>'+timeText(a.clockIn)+(a.clockOut?" · Done":" · On shift")+'</span></div>';}).join("")||'<div class="mini-row"><span>No attendance recorded today.</span></div>';
  $("recentMovements").innerHTML=state.movements.slice(0,5).map(m=>'<tr><td><strong>'+safe(m.productName)+'</strong></td><td><span class="pill '+(m.type==="in"?"in":m.type==="out"?"stockout":"low")+'">'+safe(m.typeLabel)+'</span></td><td>'+safe(m.quantityLabel)+'</td><td>'+stamp(m.createdAt)+'</td></tr>').join("")||'<tr><td colspan="4" class="table-empty">No stock activity yet.</td></tr>';
}
function renderInventory(){
  const q=($("productSearch")?.value||"").toLowerCase(), filter=$("stockFilter")?.value||"all";
  const rows=state.products.filter(p=>(p.name+" "+p.category).toLowerCase().includes(q)&&(filter==="all"||statusOf(p)===filter));
  $("inventoryRows").innerHTML=rows.map(p=>{const s=statusOf(p);return '<tr><td><strong>'+safe(p.name)+'</strong><br><small>'+safe(p.unit)+'</small></td><td>'+safe(p.category)+'</td><td>'+money(p.cost)+'</td><td>'+money(p.price)+'</td><td><strong>'+Number(p.qty)+'</strong> '+safe(p.unit)+'</td><td><span class="pill '+s+'">'+statusLabel(s)+'</span></td><td><div class="row-actions"><button class="mini-action" data-edit-product="'+p.id+'">Edit</button><button class="mini-action" data-add-stock="'+p.id+'">Stock</button><button class="mini-action danger" data-delete-product="'+p.id+'">Delete</button></div></td></tr>';}).join("");
  $("inventoryEmpty").classList.toggle("hidden",rows.length>0);
}
function renderMovements(){
  const q=($("movementSearch")?.value||"").toLowerCase(), f=$("movementFilter")?.value||"all";
  const rows=state.movements.filter(m=>m.productName.toLowerCase().includes(q)&&(f==="all"||m.type===f));
  $("movementRows").innerHTML=rows.map(m=>'<tr><td>'+stamp(m.createdAt)+'</td><td><strong>'+safe(m.productName)+'</strong></td><td><span class="pill '+(m.type==="in"?"in":m.type==="out"?"stockout":"low")+'">'+safe(m.typeLabel)+'</span></td><td>'+safe(m.quantityLabel)+'</td><td>'+safe(m.note||"—")+'</td></tr>').join("")||'<tr><td colspan="5" class="table-empty">No matching stock movements.</td></tr>';
  $("movementEmpty").classList.toggle("hidden",rows.length>0);
}
function renderStaff(){
  const q=($("staffSearch")?.value||"").toLowerCase(), rows=state.staff.filter(s=>s.active!==false&&(s.name+" "+s.role).toLowerCase().includes(q));
  $("staffGrid").innerHTML=rows.map(s=>'<article class="staff-card"><div class="staff-top"><div class="staff-avatar">'+safe(s.name.charAt(0).toUpperCase())+'</div><div><h3>'+safe(s.name)+'</h3><p>'+safe(s.role)+' · '+safe(s.phone||"No phone added")+'</p></div></div><div class="staff-meta"><span>Staff ID</span><b>'+safe(s.id)+'</b></div><div class="staff-card-actions"><button class="btn btn-outline" data-show-qr="'+s.id+'">▣ View QR</button><button class="btn btn-outline" data-edit-staff="'+s.id+'">Edit</button><button class="btn btn-outline" data-deactivate-staff="'+s.id+'">Deactivate</button></div></article>').join("");
  $("staffEmpty").classList.toggle("hidden",rows.length>0);
  $("manualStaff").innerHTML='<option value="">Choose staff…</option>'+state.staff.filter(s=>s.active!==false).map(s=>'<option value="'+s.id+'">'+safe(s.name)+' · '+safe(s.role)+'</option>').join("");
}
function renderAttendance(){
  const chosen=$("attendanceDate").value||dateKey();
  const rows=state.attendance.filter(a=>a.date===chosen).slice().reverse();
  $("attendanceRows").innerHTML=rows.map(a=>{const s=state.staff.find(x=>x.id===a.staffId);const hours=a.clockOut?((new Date(a.clockOut)-new Date(a.clockIn))/3600000).toFixed(2)+" hrs":"In progress";return '<tr><td><strong>'+safe(s?.name||"Former staff")+'</strong></td><td>'+a.date+'</td><td>'+timeText(a.clockIn)+'</td><td>'+timeText(a.clockOut)+'</td><td>'+hours+'</td><td><span class="pill '+(a.clockOut?"good":"low")+'">'+(a.clockOut?"Completed":"On shift")+'</span></td></tr>';}).join("")||'<tr><td colspan="6" class="table-empty">No attendance records for this date.</td></tr>';
  $("attendanceEmpty").classList.toggle("hidden",rows.length>0);
}
function renderReports(){
  const month=dateKey().slice(0,7), units=state.products.reduce((s,p)=>s+Number(p.qty),0);
  $("reportUnits").textContent=units.toLocaleString("en-NG"); $("reportValue").textContent=money(state.products.reduce((s,p)=>s+Number(p.qty)*Number(p.cost),0));
  $("reportMovements").textContent=state.movements.filter(m=>m.createdAt.startsWith(month)).length;
  $("reportShifts").textContent=state.attendance.filter(a=>a.date.startsWith(month)).length;
  const low=state.products.filter(p=>statusOf(p)!=="good");
  $("lowStockRows").innerHTML=low.map(p=>'<tr><td><strong>'+safe(p.name)+'</strong></td><td>'+p.qty+' '+safe(p.unit)+'</td><td>'+p.min+' '+safe(p.unit)+'</td><td><span class="pill '+statusOf(p)+'">'+statusLabel(statusOf(p))+'</span></td></tr>').join("")||'<tr><td colspan="4" class="table-empty">All products are above their reorder levels.</td></tr>';
}
function renderAll(){renderDashboard();renderInventory();renderMovements();renderStaff();renderAttendance();renderReports();populateProductSelect();}
function populateProductSelect(){const select=$("movementProduct"),current=select.value;select.innerHTML='<option value="">Choose product…</option>'+state.products.map(p=>'<option value="'+p.id+'">'+safe(p.name)+' ('+p.qty+' '+safe(p.unit)+')</option>').join("");if(state.products.some(p=>p.id===current))select.value=current;}
function resetProductForm(){ $("productForm").reset(); $("productId").value=""; $("productQty").value=0;$("productMin").value=5;$("productUnit").value="unit";$("productModalTitle").textContent="Add product"; }
function editProduct(id){const p=state.products.find(x=>x.id===id);if(!p)return; $("productId").value=p.id;$("productName").value=p.name;$("productCategory").value=p.category;$("productUnit").value=p.unit;$("productCost").value=p.cost;$("productPrice").value=p.price;$("productQty").value=p.qty;$("productMin").value=p.min;$("productModalTitle").textContent="Edit product";openModal("productModal");}
function recordMovement(product,type,qty,note){
  const p=state.products.find(x=>x.id===product);if(!p)throw Error("Choose a valid product.");
  const n=Number(qty);if(!Number.isFinite(n)||n<=0)throw Error("Enter a quantity greater than zero.");
  if(type==="out"&&n>Number(p.qty))throw Error("There is not enough stock available.");
  const before=Number(p.qty);
  if(type==="in")p.qty=before+n;else if(type==="out")p.qty=before-n;else p.qty=n;
  const labels={in:"Stock in",out:"Stock out",adjustment:"Adjustment"};
  state.movements.unshift({id:"mv_"+Date.now(),productId:p.id,productName:p.name,type,typeLabel:labels[type],quantity:n,quantityLabel:(type==="in"?"+":type==="out"?"−":"=")+n+" "+p.unit,note,createdAt:new Date().toISOString(),balanceBefore:before,balanceAfter:p.qty});
  save();
}
function openQr(id){const s=state.staff.find(x=>x.id===id);if(!s)return;currentQrStaff=s;$("qrStaffName").textContent=s.name;$("qrStaffMeta").textContent=s.role+" · "+s.id;$("staffQr").innerHTML="";if(window.QRCode)new QRCode($("staffQr"),{text:"DAMSAM-STAFF:"+s.id,width:180,height:180,colorDark:"#24160f",colorLight:"#ffffff",correctLevel:QRCode.CorrectLevel.H});else $("staffQr").textContent="QR library unavailable";openModal("qrModal");}
function attendanceAction(staffId){
  const s=state.staff.find(x=>x.id===staffId&&x.active!==false);if(!s)throw Error("Staff member not found or inactive.");
  const now=new Date(), today=dateKey(now), open=state.attendance.find(a=>a.staffId===staffId&&!a.clockOut);
  if(open){open.clockOut=now.toISOString();open.updatedAt=now.toISOString();save();return s.name+" clocked out at "+timeText(open.clockOut);}
  state.attendance.push({id:"at_"+Date.now(),staffId,date:today,clockIn:now.toISOString(),clockOut:null});save();return s.name+" clocked in at "+timeText(now);
}
async function startScanner(){
  if(!window.Html5Qrcode){toast("QR scanner library could not load.");return;}
  try{
    if(scanner){await stopScanner();}
    scanner=new Html5Qrcode("qrReader");
    $("scanFeedback").textContent="Starting camera…";
    $("startScanner").disabled=true;
    await scanner.start({facingMode:"environment"},{fps:10,qrbox:{width:230,height:230}},async text=>{
      const prefix="DAMSAM-STAFF:";
      if(!text.startsWith(prefix)){ $("scanFeedback").textContent="This QR code is not a DAMSAM staff code.";return; }
      const id=text.slice(prefix.length);
      try{$("scanFeedback").textContent=attendanceAction(id);}catch(e){$("scanFeedback").textContent=e.message;}
      await stopScanner();
    },()=>{});
    $("stopScanner").disabled=false;$("scanFeedback").textContent="Camera active. Hold a staff QR code in front of the camera.";
  }catch(e){$("scanFeedback").textContent="Could not start camera. Check camera permission and use the site over HTTPS."; $("startScanner").disabled=false;scanner=null;}
}
async function stopScanner(){if(scanner){try{if(scanner.isScanning)await scanner.stop();await scanner.clear();}catch(e){console.warn(e);}scanner=null;}$("startScanner").disabled=false;$("stopScanner").disabled=true;}
function exportCsv(){
  const rows=[["Product","Category","Unit","Quantity","Unit cost","Selling price","Reorder level"],...state.products.map(p=>[p.name,p.category,p.unit,p.qty,p.cost,p.price,p.min])];
  const csv=rows.map(row=>row.map(v=>'"'+String(v??"").replace(/"/g,'""')+'"').join(",")).join("\r\n");
  const blob=new Blob(["\ufeff"+csv],{type:"text/csv;charset=utf-8;"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="damsam-inventory-report.csv";a.click();URL.revokeObjectURL(url);
}

document.querySelectorAll(".nav-link").forEach(b=>b.addEventListener("click",()=>go(b.dataset.view)));
document.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>go(b.dataset.go)));
$("mobileMenu").addEventListener("click",()=>$("sidebar").classList.toggle("open"));
document.querySelectorAll("[data-open-modal]").forEach(b=>b.addEventListener("click",()=>{if(b.dataset.openModal==="productModal")resetProductForm();if(b.dataset.openModal==="movementModal")populateProductSelect();if(b.dataset.openModal==="staffModal"){$("staffForm").reset();$("staffId").value="";$("staffModalTitle").textContent="Add staff member";}openModal(b.dataset.openModal);}));
document.querySelectorAll("[data-close-modal]").forEach(b=>b.addEventListener("click",closeModal));
$("modalBackdrop").addEventListener("click",e=>{if(e.target===$("modalBackdrop"))closeModal();});
$("productForm").addEventListener("submit",e=>{e.preventDefault();const id=$("productId").value;const p={id:id||"p_"+Date.now(),name:$("productName").value.trim(),category:$("productCategory").value.trim(),unit:$("productUnit").value.trim(),cost:Number($("productCost").value),price:Number($("productPrice").value),qty:Number($("productQty").value),min:Number($("productMin").value)};if(!p.name||!p.category||!p.unit||[p.cost,p.price,p.qty,p.min].some(n=>!Number.isFinite(n)||n<0)){toast("Check the product details.");return;}if(id){const old=state.products.find(x=>x.id===id);if(old&&old.qty!==p.qty){const diff=p.qty-Number(old.qty);state.movements.unshift({id:"mv_"+Date.now(),productId:id,productName:p.name,type:"adjustment",typeLabel:"Edit adjustment",quantity:Math.abs(diff),quantityLabel:(diff>=0?"+":"−")+Math.abs(diff)+" "+p.unit,note:"Quantity changed while editing",createdAt:new Date().toISOString()});}state.products=state.products.map(x=>x.id===id?p:x);}else state.products.unshift(p);save();closeModal();toast("Product saved.");});
$("movementForm").addEventListener("submit",e=>{e.preventDefault();try{recordMovement($("movementProduct").value,$("movementType").value,$("movementQty").value,$("movementNote").value.trim());$("movementForm").reset();closeModal();toast("Stock movement recorded.");}catch(err){toast(err.message);}});
$("staffForm").addEventListener("submit",e=>{e.preventDefault();const id=$("staffId").value;const person={id:id||"STF-"+Math.random().toString(36).slice(2,8).toUpperCase(),name:$("staffName").value.trim(),phone:$("staffPhone").value.trim(),role:$("staffRole").value,active:true};if(!person.name){toast("Enter the staff name.");return;}if(id)state.staff=state.staff.map(s=>s.id===id?{...s,...person}:s);else state.staff.unshift(person);save();closeModal();toast("Staff profile saved. Generate their QR code.");if(!id)openQr(person.id);});
$("inventoryRows").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.editProduct)editProduct(b.dataset.editProduct);if(b.dataset.addStock){$("movementProduct").value=b.dataset.addStock;$("movementType").value="in";openModal("movementModal");}if(b.dataset.deleteProduct&&confirm("Delete this product? Its historical movement records will remain.")){state.products=state.products.filter(p=>p.id!==b.dataset.deleteProduct);save();toast("Product deleted.");}});
$("staffGrid").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;const s=state.staff.find(x=>x.id===b.dataset.editStaff);if(b.dataset.showQr)openQr(b.dataset.showQr);if(s){$("staffId").value=s.id;$("staffName").value=s.name;$("staffPhone").value=s.phone;$("staffRole").value=s.role;$("staffModalTitle").textContent="Edit staff member";openModal("staffModal");}if(b.dataset.deactivateStaff&&confirm("Deactivate this staff member? They will no longer be able to clock in.")){state.staff=state.staff.map(x=>x.id===b.dataset.deactivateStaff?{...x,active:false}:x);save();toast("Staff member deactivated.");}});
$("downloadQr").addEventListener("click",()=>{const canvas=$("staffQr").querySelector("canvas");const img=$("staffQr").querySelector("img");const url=canvas?canvas.toDataURL("image/png"):img?.src;if(!url){toast("QR code is not ready.");return;}const a=document.createElement("a");a.href=url;a.download=(currentQrStaff?.name||"staff").replace(/[^a-z0-9]+/gi,"-").toLowerCase()+"-attendance-qr.png";a.click();});
$("productSearch").addEventListener("input",renderInventory);$("stockFilter").addEventListener("change",renderInventory);$("movementSearch").addEventListener("input",renderMovements);$("movementFilter").addEventListener("change",renderMovements);$("staffSearch").addEventListener("input",renderStaff);
$("startScanner").addEventListener("click",startScanner);$("stopScanner").addEventListener("click",stopScanner);
$("manualClock").addEventListener("click",()=>{try{if(!$("manualStaff").value)throw Error("Select a staff member first.");$("scanFeedback").textContent=attendanceAction($("manualStaff").value);toast("Attendance saved.");}catch(e){toast(e.message);}});
$("attendanceDate").value=dateKey();$("attendanceDate").addEventListener("change",renderAttendance);$("exportReport").addEventListener("click",exportCsv);
$("todayLabel").textContent=new Date().toLocaleDateString("en-NG",{weekday:"short",day:"numeric",month:"short",year:"numeric"});
renderAll();go("dashboard");