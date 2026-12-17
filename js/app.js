(() => {
  const $=id=>document.getElementById(id);
  let activeId=null,currentView="all",activeCollection=null,searchTerm="",toastTimer;
  const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const safeColor=value=>/^#[0-9a-f]{6}$/i.test(value)?value:"#173caa";
  const dateLabel=t=>{const d=new Date(t);return d.toLocaleDateString(undefined,{month:"short",day:"numeric"})};
  const noteById=id=>Store.notes().find(n=>n.id===id);
  function toast(msg){const el=$("toast");el.textContent=msg;el.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove("show"),2200)}
  function filteredNotes(){
    let arr=[...Store.notes()];
    if(currentView==="favorites")arr=arr.filter(n=>n.favorite);
    if(currentView==="collection")arr=arr.filter(n=>n.collection===activeCollection);
    if(searchTerm){const q=searchTerm.toLowerCase();arr=arr.filter(n=>(n.title+" "+n.body+" "+n.tags.join(" ")).toLowerCase().includes(q))}
    const sort=$("sortSelect").value;
    arr.sort((a,b)=>sort==="title"?a.title.localeCompare(b.title):sort==="created"?b.created-a.created:b.updated-a.updated);
    return arr;
  }
  function render(){
    const notes=Store.notes(),collections=Store.collections(),edges=Store.edges();
    $("allCount").textContent=notes.length;$("statNotes").textContent=notes.length;$("statLinks").textContent=edges.length;$("statCollections").textContent=collections.length;
    $("collectionsList").innerHTML=collections.map(c=>`<button class="collection-item ${currentView==="collection"&&activeCollection===c.id?"active":""}" data-collection="${esc(c.id)}"><i class="collection-dot" style="--dot:${safeColor(c.color)}"></i><span class="nav-text">${esc(c.name)}</span><span class="nav-count">${notes.filter(n=>n.collection===c.id).length}</span></button>`).join("");
    $("quickList").innerHTML=notes.filter(n=>n.favorite).slice(0,4).map(n=>`<button class="quick-item ${activeId===n.id?"active":""}" data-open="${esc(n.id)}"><span class="nav-icon">☆</span><span class="nav-text" style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(n.title)}</span></button>`).join("")||'<div class="muted" style="padding:0 10px">No favorites yet</div>';
    const list=filteredNotes(),title=currentView==="favorites"?"Favorites":currentView==="graph"?"All notes":currentView==="collection"?(collections.find(c=>c.id===activeCollection)?.name||"Collection"):"All notes";
    $("breadcrumbTitle").textContent=title;$("pageTitle").innerHTML=esc(title)+'<span class="heading-period">.</span>';$("listHeading").textContent=searchTerm?"Search results":"Recently updated";$("resultCount").textContent=`${list.length} notes`;
    $("notesList").innerHTML=list.map(n=>`<article class="note-card ${activeId===n.id?"selected":""}" data-open="${esc(n.id)}"><div class="note-card-top"><i class="note-bullet"></i><h3>${esc(n.title||"Untitled thought")}</h3><span class="note-date">${dateLabel(n.updated)}</span></div><p>${esc(n.body||"No content yet.")}</p><div class="tag-row">${n.tags.slice(0,4).map(t=>`<span class="tag">#${esc(t)}</span>`).join("")}</div><div class="note-meta"><span>◈ ${edges.filter(e=>e.includes(n.id)).length} connections</span>${n.favorite?"<span>☆ Favorite</span>":""}</div></article>`).join("");
    $("emptyState").classList.toggle("hidden",list.length!==0);$("notesList").classList.toggle("hidden",list.length===0);
    Graph.render(notes,edges,activeId);
    if(activeId&&!noteById(activeId))activeId=null;
  }
  function openEditor(id){
    activeId=id;const n=noteById(id);$("editorPanel").classList.add("open");
    if(!n){$("editorContent").innerHTML=`<div class="editor-empty"><div class="empty-orbit">✳</div><h3>Your canvas awaits.</h3><p>Select a note or create a new thought to start writing.</p><button class="primary-btn" id="editorNew">New note</button></div>`;$("editorNew").onclick=createNote;return}
    $("favoriteBtn").textContent=n.favorite?"★":"☆";
    const collectionOptions=Store.collections().map(c=>`<option value="${esc(c.id)}" ${c.id===n.collection?"selected":""}>${esc(c.name)}</option>`).join("");
    $("editorContent").innerHTML=`
      <div class="eyebrow">THOUGHT / ${esc(n.id.toUpperCase())}</div>
      <textarea class="editor-title" id="editTitle" rows="2" placeholder="Give this thought a title...">${esc(n.title)}</textarea>
      <div class="editor-meta"><span>◷</span><span class="editor-meta-label">COLLECTION</span><select id="editCollection">${collectionOptions}</select></div>
      <textarea class="editor-body" id="editBody" placeholder="Start writing. Capture the thought before it disappears...">${esc(n.body)}</textarea>
      <details class="link-section"><summary class="link-title">CONNECTED THOUGHTS <span class="disclosure-mark">＋</span></summary><div id="linkedNotes"></div><button class="link-add" id="connectNote">＋ Connect another note</button></details>
      <div class="editor-footer"><span>UPDATED ${dateLabel(n.updated).toUpperCase()}</span></div>`;
    const save=()=>{Store.updateNote(id,{title:$("editTitle").value.trim(),body:$("editBody").value,collection:$("editCollection").value});render();renderLinked(id)};
    $("editTitle").addEventListener("input",save);$("editBody").addEventListener("input",save);$("editCollection").addEventListener("change",save);
    $("connectNote").onclick=()=>connectNote(id);renderLinked(id);render();
  }
  function renderLinked(id){
    const target=$("linkedNotes");if(!target)return;
    const connected=Store.edges().filter(e=>e.includes(id)).map(e=>e[0]===id?e[1]:e[0]).map(noteById).filter(Boolean);
    target.innerHTML=connected.map(n=>`<div class="linked-note"><span>↗</span><span style="flex:1">${esc(n.title)}</span><button class="tiny-btn unlink" data-unlink="${esc(n.id)}" title="Remove connection">×</button></div>`).join("")||'<div class="muted">No connections yet. Link related thoughts.</div>';
    target.querySelectorAll("[data-unlink]").forEach(b=>b.onclick=()=>{Store.removeEdge(id,b.dataset.unlink);renderLinked(id);render();toast("Connection removed")});
  }
  function connectNote(id){
    const choices=Store.notes().filter(n=>n.id!==id&&!Store.edges().some(e=>(e[0]===id&&e[1]===n.id)||(e[1]===id&&e[0]===n.id)));
    if(!choices.length){toast("No other notes available");return}
    const name=prompt("Connect to which note?\n"+choices.map((n,i)=>`${i+1}. ${n.title}`).join("\n")+"\n\nEnter a number:");
    const index=Number(name)-1;if(Number.isInteger(index)&&choices[index]){Store.addEdge(id,choices[index].id);renderLinked(id);render();toast("Thoughts connected")}
  }
  function createNote(){
    const n={id:"n"+Date.now(),title:"Untitled thought",body:"",tags:[],collection:Store.collections()[0]?.id||"",favorite:false,created:Date.now(),updated:Date.now()};
    Store.addNote(n);currentView="all";activeCollection=null;render();openEditor(n.id);$("editTitle").focus();$("editTitle").select();toast("New thought created");
  }
  function deleteActive(){if(!activeId)return;const note=noteById(activeId);if(!confirm(`Delete "${note?.title||"Untitled thought"}" and its connections? This cannot be undone.`))return;Store.deleteNote(activeId);activeId=null;$("editorPanel").classList.remove("open");render();toast("Note deleted")}
  function exportData(){const blob=new Blob([Store.export()],{type:"application/json"}),url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download="mindlink-backup.json";a.click();URL.revokeObjectURL(url);toast("Backup exported")}
  function setView(view,collection){currentView=view;activeCollection=collection||null;document.querySelectorAll(".nav-item").forEach(b=>b.classList.toggle("active",b.dataset.view===view));render()}
  Graph.init($("cy"),id=>{if(id){openEditor(id);$("graphSelection").innerHTML=`<span class="selection-icon">◈</span><strong>${esc(noteById(id)?.title||"Selected thought")}</strong><span>· click a note to edit</span>`}else{$("graphSelection").innerHTML='<span class="selection-icon">◈</span><span>Select a node to preview a thought</span>'}});
  $("newNote").onclick=$("newNoteTop").onclick=$("emptyNew").onclick=createNote;$("editorNew").onclick=createNote;
  $("closeEditor").onclick=()=>$("editorPanel").classList.remove("open");$("deleteBtn").onclick=deleteActive;
  $("favoriteBtn").onclick=()=>{if(!activeId)return;const n=noteById(activeId);Store.updateNote(activeId,{favorite:!n.favorite});openEditor(activeId);render();toast(n.favorite?"Removed from favorites":"Added to favorites")};
  const workspaceNameKey="mindlink-workspace-name";
  $("workspaceName").textContent=localStorage.getItem(workspaceNameKey)||"My workspace";
  $("workspaceName").onclick=()=>{
    const name=prompt("Choose a workspace name:",$("workspaceName").textContent);
    if(name===null)return;
    const value=name.trim();
    if(!value){toast("Workspace name cannot be empty");return}
    $("workspaceName").textContent=value;
    localStorage.setItem(workspaceNameKey,value);
  };
  $("searchInput").addEventListener("input",e=>{searchTerm=e.target.value;render()});
  $("sortSelect").onchange=render;
  document.querySelectorAll(".nav-item").forEach(b=>b.onclick=()=>{
    setView(b.dataset.view);
    if(b.dataset.view==="graph")$("graphDetails").open=true;
  });
  $("collectionsList").addEventListener("click",e=>{const b=e.target.closest("[data-collection]");if(b)setView("collection",b.dataset.collection)});
  document.addEventListener("click",e=>{const b=e.target.closest("[data-open]");if(b)openEditor(b.dataset.open)});
  $("fitGraph").onclick=Graph.fit;$("resetGraph").onclick=Graph.reset;
  $("graphDetails").addEventListener("toggle",()=>{
    const collapsed=!$("graphDetails").open;
    $("graphPane").classList.toggle("collapsed",collapsed);
    $("contentGrid").classList.toggle("graph-collapsed",collapsed);
  });
  $("exportBtn").onclick=exportData;
  $("addCollection").onclick=()=>$("modalBackdrop").classList.remove("hidden");$("cancelModal").onclick=()=>$("modalBackdrop").classList.add("hidden");
  $("saveCollection").onclick=()=>{const name=$("collectionName").value.trim();if(!name){$("collectionName").focus();return}Store.addCollection(name);$("collectionName").value="";$("modalBackdrop").classList.add("hidden");render();toast("Collection created")};
  $("openSidebar").onclick=()=>$("sidebar").classList.add("open");$("closeSidebar").onclick=()=>$("sidebar").classList.remove("open");
  $("collapseSidebar").onclick=()=>{
    const app=document.querySelector(".app-shell");
    const collapsed=app.classList.toggle("sidebar-collapsed");
    $("collapseSidebar").setAttribute("aria-label",collapsed?"Expand sidebar":"Collapse sidebar");
    $("collapseSidebar").title=collapsed?"Expand sidebar":"Collapse sidebar";
    $("collapseSidebar").textContent=collapsed?"›":"‹";
    localStorage.setItem("mindlink-sidebar",collapsed?"collapsed":"expanded");
  };
  if(localStorage.getItem("mindlink-sidebar")==="collapsed"){
    document.querySelector(".app-shell").classList.add("sidebar-collapsed");
    $("collapseSidebar").setAttribute("aria-label","Expand sidebar");
    $("collapseSidebar").title="Expand sidebar";
    $("collapseSidebar").textContent="›";
  }
  document.addEventListener("keydown",e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="n"){e.preventDefault();createNote()}if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){e.preventDefault();$("searchInput").focus()}if(e.key==="Escape"){$("sidebar").classList.remove("open");$("editorPanel").classList.remove("open")}});
  render();
})();