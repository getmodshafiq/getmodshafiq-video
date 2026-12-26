import { db } from "./firebase.js";
import { doc,getDoc,updateDoc,increment,collection,addDoc,getDocs,query,orderBy,serverTimestamp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";
document.querySelector("#year").textContent=new Date().getFullYear();
const root=document.querySelector("#watchContent"),id=new URLSearchParams(location.search).get("id");
const safeText=s=>String(s||"").replace(/[<>]/g,"");
function driveId(url){try{const u=new URL(url);if(u.hostname==="drive.google.com"){const m=u.pathname.match(/\/file\/d\/([^/]+)/);if(m)return m[1];return u.searchParams.get("id")} }catch{}return null}
function el(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n}
if(!id){root.textContent="Video not found.";throw new Error("Missing video id")}
try{
const ref=doc(db,"videos",id),snap=await getDoc(ref);if(!snap.exists()||snap.data().status!=="published"){root.textContent="This video is unavailable.";throw new Error("Unavailable")}
const v=snap.data(),fid=driveId(v.driveUrl);if(!fid)throw new Error("This video has an invalid Google Drive link.");
const frame=el("div","player");const iframe=document.createElement("iframe");iframe.src=`https://drive.google.com/file/d/${encodeURIComponent(fid)}/preview`;iframe.allow="autoplay; encrypted-media; picture-in-picture";iframe.allowFullscreen=true;iframe.referrerPolicy="strict-origin-when-cross-origin";iframe.title=v.title||"Video player";frame.append(iframe);
const title=el("h1","watch-title",v.title),meta=el("div","meta",`${Number(v.views||0).toLocaleString()} views`),desc=el("p","watch-description",v.description||"");
const actions=el("div","actions");const like=el("button","btn","♡ Like");like.type="button";const likes=el("span","muted",`${Number(v.likes||0)} likes`);actions.append(like,likes);
const commentSection=el("section","comments");commentSection.append(el("h2","","Comments"));const form=el("form","comment-form");const name=document.createElement("input");name.placeholder="Your display name";name.maxLength=40;name.required=true;const message=document.createElement("input");message.placeholder="Write a comment…";message.maxLength=500;message.required=true;const send=el("button","btn primary","Post");send.type="submit";form.append(name,message,send);const list=el("div","comment-list");commentSection.append(form,list);root.replaceChildren(frame,title,meta,desc,actions,commentSection);
let liked=localStorage.getItem(`gms-liked-${id}`)==="1";if(liked)like.textContent="♥ Liked";
like.addEventListener("click",async()=>{if(liked)return;like.disabled=true;try{await updateDoc(ref,{likes:increment(1)});liked=true;localStorage.setItem(`gms-liked-${id}`,"1");like.textContent="♥ Liked";likes.textContent=`${Number(v.likes||0)+1} likes`}catch{like.disabled=false;likes.textContent="Like could not be saved."}});
form.addEventListener("submit",async e=>{e.preventDefault();send.disabled=true;try{await addDoc(collection(db,"videos",id,"comments"),{name:name.value.trim(),text:message.value.trim(),createdAt:serverTimestamp()});message.value="";await loadComments()}catch(err){alert("Comment could not be posted: "+err.message)}finally{send.disabled=false}});
async function loadComments(){list.replaceChildren();const q=query(collection(db,"videos",id,"comments"),orderBy("createdAt","desc"));const s=await getDocs(q);if(s.empty){list.append(el("p","muted","No comments yet."));return}s.forEach(d=>{const c=d.data(),box=el("div","comment");box.append(el("strong","",safeText(c.name)),el("p","",safeText(c.text)));list.append(box)})}
await loadComments();
// Basic client-side view count. Public counters can be manipulated; do not treat as verified analytics.
const viewed=sessionStorage.getItem(`gms-viewed-${id}`);if(!viewed){try{await updateDoc(ref,{views:increment(1)});sessionStorage.setItem(`gms-viewed-${id}`,"1")}catch{}}
}catch(e){if(root.childElementCount===0)root.textContent="Unable to load this video. "+safeText(e.message)}
