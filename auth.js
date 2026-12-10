/* Convenience gate only. Public GitHub Pages is not private storage. */
(function(){
"use strict";
const KEY="wonder-lab-access-v1",OUT="wonder-lab-logout-v1",TOKEN="wonder-v1-20261210-4",HASH="4861c04969802429541f0956027697b21da9e7144e8681c5ddefe33689cdf638";
const base=new URL("./",document.currentScript.src);
const pages=new Set(["index.html","DD_harmony_lab.html","DD_Ableton_Quick_Reference.html","melody-lab.html","piano-homework.html"]);
const read=(store,key)=>{try{return window[store].getItem(key)}catch{return null}};
const put=(store,key,value)=>{try{window[store].setItem(key,value);return true}catch{return false}};
const remove=(store,key)=>{try{window[store].removeItem(key)}catch{}};
function valid(){const last=Number(read("localStorage",OUT)||0);return ["sessionStorage","localStorage"].some(store=>{try{const x=JSON.parse(read(store,KEY));return x&&x.token===TOKEN&&x.until>Date.now()&&x.at>last}catch{return false}})}
function target(raw){try{const u=new URL(raw||"index.html",base);if(u.origin===base.origin&&u.pathname.startsWith(base.pathname)&&pages.has(u.pathname.slice(base.pathname.length)))return u.href}catch{}return new URL("index.html",base).href}
function redirect(){const u=new URL("login.html",base);let next=location.href;try{if(window.top!==window)next=window.top.location.href}catch{}u.searchParams.set("next",target(next));try{window.top.location.replace(u.href)}catch{location.replace(u.href)}}
function guard(){if(valid()){document.documentElement.classList.add("wonder-unlocked");return true}document.documentElement.classList.remove("wonder-unlocked");redirect();return false}
async function login(password,remember){if(!globalThis.crypto?.subtle)throw new Error("请使用 HTTPS 网站访问。");const b=await crypto.subtle.digest("SHA-256",new TextEncoder().encode(password.trim()));const h=Array.from(new Uint8Array(b),n=>n.toString(16).padStart(2,"0")).join("");if(h!==HASH)return false;const at=Math.max(Date.now(),Number(read("localStorage",OUT)||0)+1);const item=JSON.stringify({token:TOKEN,at,until:at+(remember?30:1)*86400000});remove("localStorage",KEY);remove("sessionStorage",KEY);let ok=put(remember?"localStorage":"sessionStorage",KEY,item);if(!ok)throw new Error("浏览器禁止保存登录状态，请检查站点存储设置。");return true}
function logout(){remove("sessionStorage",KEY);remove("localStorage",KEY);put("localStorage",OUT,String(Date.now()));location.replace(new URL("login.html",base).href)}
window.WonderAuth={valid,login,logout,target};
if(!location.pathname.endsWith("/login.html")){guard();window.addEventListener("storage",e=>{if(e.key===KEY||e.key===OUT||e.key===null)guard()});window.addEventListener("pageshow",guard);document.addEventListener("visibilitychange",()=>{if(!document.hidden)guard()})}
})();
