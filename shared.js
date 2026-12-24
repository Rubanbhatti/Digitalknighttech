"use strict";
const CATALOG_KEY = "game-studio-catalog-v1";
const cloneCatalog = c => JSON.parse(JSON.stringify(c));
const baseline = () => cloneCatalog(window.STUDIO_CATALOG);
function getDraft(){try {let raw=localStorage.getItem(CATALOG_KEY);return raw?validateCatalog(JSON.parse(raw)):baseline();}catch(e){return baseline();}}
function safeLink(str,relative=false,image=false){
 let v=String(str||"").trim(); if(!v)return "";
 if(image && /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/i.test(v))return v;
 try{let u=new URL(v);if(u.protocol==="https:"||u.protocol==="http:")return u.href;}catch(e){}
 if(relative && /^([A-Za-z0-9_./-]+)(#[A-Za-z0-9_-]+)?$/.test(v)&&!v.startsWith("//")&&!v.includes(".."))return v;
 return "";
}
function validateCatalog(raw){if(!raw||!raw.studio||!Array.isArray(raw.games))throw new Error("Invalid catalog file.");
 let studio={};for(let k of ["name","email","tagline","description"])studio[k]=String(raw.studio[k]||"").trim();
 if(!studio.name||!studio.tagline||!/^\S+@\S+\.\S+$/.test(studio.email))throw new Error("Studio name, headline and valid support email are required.");
 let used=new Set();let games=raw.games.map((g,i)=>{if(!g||!String(g.title||"").trim())throw new Error("Game title is required.");let id=String(g.id||"game-"+i).replace(/[^a-zA-Z0-9_-]/g,"-");if(used.has(id))id+="-"+i;used.add(id);let result={id,title:String(g.title).trim(),category:String(g.category||"Other"),description:String(g.description||""),featured:Boolean(g.featured),image:safeLink(g.image,true,true)};for(let k of ["googlePlay","appStore","website"])result[k]=safeLink(g[k]);result.privacy=safeLink(g.privacy,true);return result;});
 return {studio,games};
}
function element(tag,cls,text){let e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e;}
function download(name,data,type){let u=URL.createObjectURL(new Blob([data],{type}));let a=element("a");a.href=u;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1000);}
function initials(name){return name.split(/\s+/).slice(0,2).map(v=>v[0]||"").join("").toUpperCase();}
