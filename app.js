const defaults=[
 {id:"cv",icon:"📄",name:"CV / Resume তৈরি",desc:"চাকরির আবেদন উপযোগী সুন্দর ও গোছানো CV ডিজাইন।",price:"আলোচনা সাপেক্ষ"},
 {id:"logo",icon:"✦",name:"লোগো ডিজাইন",desc:"আপনার ব্যবসা বা ব্র্যান্ডের জন্য পরিচ্ছন্ন ও আকর্ষণীয় লোগো।",price:"আলোচনা সাপেক্ষ"},
 {id:"poster",icon:"🎨",name:"পোস্টার ডিজাইন",desc:"Facebook পোস্ট, অফার, ব্যানার ও প্রচারণার ডিজাইন।",price:"আলোচনা সাপেক্ষ"},
 {id:"website",icon:"💻",name:"ওয়েবসাইট তৈরি",desc:"ছোট ব্যবসা বা ব্যক্তিগত কাজের জন্য responsive ওয়েবসাইট।",price:"আলোচনা সাপেক্ষ"}
];
const grid=document.getElementById("service-grid");
function getServices(){try{return JSON.parse(localStorage.getItem("sd_services"))||defaults}catch(e){return defaults}}
function renderServices(){grid.innerHTML=getServices().map(s=>`<article class="service-card"><div class="service-icon">${escapeHtml(s.icon)}</div><h3>${escapeHtml(s.name)}</h3><p>${escapeHtml(s.desc)}</p><div class="service-bottom"><span class="price">${escapeHtml(s.price||"আলোচনা সাপেক্ষ")}</span><button class="order-btn" data-order="${escapeHtml(s.name)}">অর্ডার করুন ↗</button></div></article>`).join("");grid.querySelectorAll("[data-order]").forEach(b=>b.addEventListener("click",()=>openOrder(b.dataset.order)))}
function escapeHtml(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
const modal=document.getElementById("order-modal");
function openOrder(name){document.getElementById("service-name").value=name;document.getElementById("modal-title").textContent=name+" — অর্ডার";modal.classList.add("open");modal.setAttribute("aria-hidden","false")}
function closeOrder(){modal.classList.remove("open");modal.setAttribute("aria-hidden","true")}
document.getElementById("close-modal").addEventListener("click",closeOrder);
modal.addEventListener("click",e=>{if(e.target===modal)closeOrder()});
document.getElementById("order-form").addEventListener("submit",e=>{e.preventDefault();const cfg=window.SITE_CONFIG||{};const number=String(cfg.whatsappNumber||"").replace(/\D/g,"");if(!/^8801\d{9}$/.test(number)){alert("প্রথমে config.js ফাইলে আপনার WhatsApp নম্বরটি 8801XXXXXXXXX ফরম্যাটে বসান।");return}
const data={id:"SD-"+Date.now().toString().slice(-8),date:new Date().toLocaleString("bn-BD"),service:document.getElementById("service-name").value,name:document.getElementById("customer-name").value.trim(),phone:document.getElementById("customer-phone").value.trim(),details:document.getElementById("customer-details").value.trim(),budget:document.getElementById("customer-budget").value.trim(),status:"নতুন"};
// এই ডেমো-সাইটে অর্ডারটি কেবল এই ব্রাউজারে সংরক্ষিত হয়; WhatsApp-এ পাঠানোই মূল অর্ডার জমা দেওয়ার পদ্ধতি।
const orders=JSON.parse(localStorage.getItem("sd_orders")||"[]");orders.unshift(data);localStorage.setItem("sd_orders",JSON.stringify(orders));
const msg=`নতুন অর্ডার — ${cfg.siteName||"সহজ ডিজিটাল"}%0Aঅর্ডার: ${encodeURIComponent(data.service)}%0Aনাম: ${encodeURIComponent(data.name)}%0Aফোন: ${encodeURIComponent(data.phone)}%0Aবিবরণ: ${encodeURIComponent(data.details)}%0Aবাজেট: ${encodeURIComponent(data.budget||"উল্লেখ নেই")}`;
window.open(`https://wa.me/${number}?text=${msg}`,"_blank");closeOrder();e.target.reset()});
const contact=document.getElementById("contact-wa");const n=(window.SITE_CONFIG||{}).whatsappNumber||"";contact.href=/^8801\d{9}$/.test(n.replace(/\D/g,""))?`https://wa.me/${n.replace(/\D/g,"")}`:"#";contact.addEventListener("click",e=>{if(contact.getAttribute("href")==="#"){e.preventDefault();alert("config.js ফাইলে আপনার WhatsApp নম্বর বসান।")}});
document.getElementById("year").textContent=new Date().getFullYear();renderServices();