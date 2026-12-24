"use strict";
const preview = new URLSearchParams(location.search).get("preview")==="1";
const data = preview?getDraft():baseline();
const byId=id=>document.getElementById(id);
const text=(id,value)=>byId(id).textContent=value;
document.title=data.studio.name+" | Games & Support";
for(let id of ["studio-name","footer-name"])text(id,data.studio.name);
text("monogram",initials(data.studio.name));text("tagline",data.studio.tagline);text("studio-description",data.studio.description);
byId("preview-banner").hidden=!preview;
byId("email").textContent=data.studio.email;
byId("email").href=byId("support-link").href="mailto:"+data.studio.email;
const featured=data.games.find(g=>g.featured)||data.games[0];
if(featured){text("feature-title",featured.title);if(featured.image){byId("hero-image").src=featured.image;byId("hero-image").alt=featured.title+" artwork";}else byId("hero-image").hidden=true;byId("spotlight").href="#game-"+featured.id;}else byId("spotlight").hidden=true;
const category=byId("category");
[...new Set(data.games.map(g=>g.category))].sort().forEach(c=>{let o=element("option","",c);o.value=c;category.append(o);});
function render(){let query=byId("search").value.trim().toLowerCase(),cat=category.value;
 let games=data.games.filter(g=>(!cat||g.category===cat)&&(!query||(g.title+" "+g.category+" "+g.description).toLowerCase().includes(query)));
 const container=byId("game-grid");container.replaceChildren();text("count",games.length+" "+(games.length===1?"game":"games"));byId("empty").hidden=!!games.length;
 for(let g of games){let card=element("article","game-card");card.id="game-"+g.id;let art=element("div","game-art");
 if(g.image){let img=element("img");img.src=g.image;img.alt=g.title+" artwork";img.loading="lazy";img.onerror=()=>{art.replaceChildren(element("span","placeholder",initials(g.title)));};art.append(img);}else art.append(element("span","placeholder",initials(g.title)));
 let body=element("div","card-content");body.append(element("span","category",g.category),element("h3","",g.title),element("p","",g.description));let links=element("div","card-links");
 for(let [k,label] of [["googlePlay","Google Play"],["appStore","App Store"],["website","Game website"]])if(g[k]){let a=element("a","button primary small",label);a.href=g[k];a.target="_blank";a.rel="noopener noreferrer";links.append(a);}
 if(g.privacy){let a=element("a","privacy-link","Privacy policy");a.href=g.privacy;links.append(a);}
 if(!g.googlePlay&&!g.appStore&&!g.website)links.append(element("span","muted","Store link pending"));
 body.append(links);card.append(art,body);container.append(card);}
}
byId("search").addEventListener("input",render);category.addEventListener("change",render);render();
