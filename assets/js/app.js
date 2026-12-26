import { db } from "./firebase.js";
import { collection, getDocs, query, where, orderBy } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";
const grid=document.querySelector("#videoGrid"), search=document.querySelector("#searchInput"), count=document.querySelector("#videoCount");
document.querySelector("#year").textContent=new Date().getFullYear();
let videos=[];
function card(v){const a=document.createElement("a");a.className="video-card";a.href=`watch.html?id=${encodeURIComponent(v.id)}`;
const thumb=document.createElement("div");thumb.className="thumb";
if(v.thumbnailUrl){const img=document.createElement("img");img.src=v.thumbnailUrl;img.alt="";img.loading="lazy";img.onerror=()=>{thumb.innerHTML='<span class="play-mark">▶</span>'};thumb.append(img)}else thumb.innerHTML='<span class="play-mark">▶</span>';
const info=document.createElement("div");info.className="video-info";const h=document.createElement("h3");h.textContent=v.title||"Untitled video";const p=document.createElement("p");p.textContent=v.description||"Watch this video.";const m=document.createElement("div");m.className="meta";m.textContent=`▶ ${Number(v.views||0).toLocaleString()} views`;info.append(h,p,m);a.append(thumb,info);return a}
function render(){const term=search.value.trim().toLowerCase();const filtered=videos.filter(v=>(v.title||"").toLowerCase().includes(term)||(v.description||"").toLowerCase().includes(term));grid.replaceChildren();count.textContent=`${filtered.length} video${filtered.length===1?"":"s"}`;if(!filtered.length){const e=document.createElement("div");e.className="empty-state";e.textContent=videos.length?"No videos match your search.":"No videos published yet. Please check back later.";grid.append(e);return}filtered.forEach(v=>grid.append(card(v)))}
search.addEventListener("input",render);
try{const q=query(collection(db,"videos"),where("status","==","published"),orderBy("createdAt","desc"));const snap=await getDocs(q);videos=snap.docs.map(d=>({id:d.id,...d.data()}));render()}catch(e){grid.innerHTML='<div class="empty-state">Could not load videos. Check Firebase configuration and Firestore rules.<br><small> '+String(e.message||e).replace(/[<>]/g,"")+'</small></div>';count.textContent="Unavailable"}
