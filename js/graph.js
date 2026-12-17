const Graph = (() => {
  let container=null,currentNotes=[],currentEdges=[],onSelect=()=>{};
  let positions=new Map(),baseWidth=520,baseHeight=360;
  let viewBox={x:0,y:0,width:520,height:360};
  let interaction=null;
  const escAttr=value=>String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

  function init(host,select){
    container=host;
    onSelect=select||(()=>{});
  }

  function pointFor(index,total,width,height,seed=0){
    if(total===1)return {x:width/2,y:height/2};
    const angle=(-Math.PI/2)+(index/total)*Math.PI*2+(seed%3)*0.18;
    const rx=width*0.36;
    const ry=height*0.34;
    return {x:width/2+Math.cos(angle)*rx,y:height/2+Math.sin(angle)*ry};
  }

  function setViewBox(){
    const svg=container?.querySelector("svg");
    if(svg)svg.setAttribute("viewBox",`${viewBox.x} ${viewBox.y} ${viewBox.width} ${viewBox.height}`);
  }

  function clientToSvg(event){
    const svg=container.querySelector("svg");
    if(!svg)return {x:event.clientX,y:event.clientY};
    const point=svg.createSVGPoint();
    point.x=event.clientX;
    point.y=event.clientY;
    const matrix=svg.getScreenCTM();
    return matrix?point.matrixTransform(matrix.inverse()):{x:event.clientX,y:event.clientY};
  }

  function render(notes,edges,selected,layoutFresh=false){
    currentNotes=notes;
    currentEdges=edges;
    if(!container)return;

    const width=Math.max(container.clientWidth||520,320);
    const height=Math.max(container.clientHeight||360,240);
    baseWidth=width;
    baseHeight=height;
    if(layoutFresh||positions.size===0)positions=new Map();
    const colors=["#173caa","#c43a2f","#24754a","#9d6b35","#6d4c84"];
    notes.forEach((n,i)=>{
      if(!positions.has(n.id))positions.set(n.id,pointFor(i,notes.length,width,height,i));
    });
    [...positions.keys()].filter(id=>!notes.some(n=>n.id===id)).forEach(id=>positions.delete(id));
    const valid=new Set(notes.map(n=>n.id));

    const edgeMarkup=edges.filter(e=>valid.has(e[0])&&valid.has(e[1])).map(e=>{
      const a=positions.get(e[0]),b=positions.get(e[1]);
      if(!a||!b)return "";
      return `<g class="graph-link" data-edge-a="${escAttr(e[0])}" data-edge-b="${escAttr(e[1])}">
        <line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" class="graph-edge-hit"/>
        <line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" class="graph-edge"/>
      </g>`;
    }).join("");

    const nodeMarkup=notes.map((n,i)=>{
      const p=positions.get(n.id);
      const label=n.title.length>18?n.title.slice(0,16)+"…":n.title;
      const selectedClass=n.id===selected?" selected":"";
      return `<g class="graph-node${selectedClass}" data-node="${escAttr(n.id)}" role="button" tabindex="0" aria-label="${escAttr(label)}">
        <circle cx="${p.x}" cy="${p.y}" r="${n.id===selected?12:9}" fill="${colors[i%colors.length]}" stroke="#171717" stroke-width="3"/>
        <text x="${p.x}" y="${p.y+24}" text-anchor="middle">${String(label).replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]))}</text>
      </g>`;
    }).join("");

    container.innerHTML=`<svg class="mindlink-graph" viewBox="0 0 ${width} ${height}" preserveAspectRatio="xMidYMid meet" aria-label="Knowledge graph">
      <g>${edgeMarkup}</g><g>${nodeMarkup}</g>
    </svg>`;
    viewBox={x:0,y:0,width,height};
    setViewBox();

    const svg=container.querySelector("svg");

    container.querySelectorAll("[data-node]").forEach(node=>{
      node.addEventListener("pointerdown",event=>{
        event.preventDefault();
        event.stopPropagation();
        const id=node.dataset.node;
        const start=clientToSvg(event);
        interaction={type:"node",id,start,moved:false,original:positions.get(id)};
        svg.setPointerCapture(event.pointerId);
        node.classList.add("dragging");
        onSelect(id);
      });
      node.addEventListener("click",event=>event.stopPropagation());
      node.addEventListener("keydown",event=>{
        if(event.key==="Enter"||event.key===" ")onSelect(node.dataset.node);
      });
    });

    svg.addEventListener("pointerdown",event=>{
      if(event.target.closest?.(".graph-node"))return;
      const start=clientToSvg(event);
      interaction={type:"pan",start,x:viewBox.x,y:viewBox.y};
      svg.setPointerCapture(event.pointerId);
      svg.classList.add("panning");
      onSelect(null);
    });

    svg.addEventListener("pointermove",event=>{
      if(!interaction)return;
      const point=clientToSvg(event);
      if(interaction.type==="node"){
        const dx=point.x-interaction.start.x;
        const dy=point.y-interaction.start.y;
        if(Math.abs(dx)+Math.abs(dy)>2)interaction.moved=true;
        const next={x:interaction.original.x+dx,y:interaction.original.y+dy};
        positions.set(interaction.id,next);
        const node=Array.from(svg.querySelectorAll("[data-node]")).find(element=>element.dataset.node===interaction.id);
        if(node){
          node.querySelector("circle").setAttribute("cx",next.x);
          node.querySelector("circle").setAttribute("cy",next.y);
          const text=node.querySelector("text");
          text.setAttribute("x",next.x);
          text.setAttribute("y",next.y+24);
        }
        svg.querySelectorAll(".graph-edge").forEach(edge=>{
          const link=edge.closest(".graph-link");
          if(!link)return;
          const lineX1=link.querySelector("line");
          const visibleLine=link.querySelector(".graph-edge");
          if(link.dataset.edgeA===interaction.id){
            lineX1.setAttribute("x1",next.x);lineX1.setAttribute("y1",next.y);
            visibleLine.setAttribute("x1",next.x);visibleLine.setAttribute("y1",next.y);
          }
          if(link.dataset.edgeB===interaction.id){
            lineX1.setAttribute("x2",next.x);lineX1.setAttribute("y2",next.y);
            visibleLine.setAttribute("x2",next.x);visibleLine.setAttribute("y2",next.y);
          }
        });
      }else{
        const dx=(point.x-interaction.start.x)*(viewBox.width/baseWidth);
        const dy=(point.y-interaction.start.y)*(viewBox.height/baseHeight);
        viewBox.x=interaction.x-dx;
        viewBox.y=interaction.y-dy;
        setViewBox();
      }
    });

    const endInteraction=event=>{
      if(!interaction)return;
      const id=interaction.type==="node"?interaction.id:null;
      interaction=null;
      svg.classList.remove("panning");
      svg.querySelectorAll(".dragging").forEach(node=>node.classList.remove("dragging"));
      if(id)onSelect(id);
      if(event.pointerId&&svg.hasPointerCapture(event.pointerId))svg.releasePointerCapture(event.pointerId);
    };
    svg.addEventListener("pointerup",endInteraction);
    svg.addEventListener("pointercancel",endInteraction);

    svg.addEventListener("wheel",event=>{
      if(!event.ctrlKey&&!event.metaKey)return;
      event.preventDefault();
      const point=clientToSvg(event);
      const factor=event.deltaY>0?1.12:.89;
      const nextWidth=Math.min(baseWidth*3,Math.max(baseWidth*.35,viewBox.width*factor));
      const nextHeight=nextWidth*(viewBox.height/viewBox.width);
      const rx=(point.x-viewBox.x)/viewBox.width;
      const ry=(point.y-viewBox.y)/viewBox.height;
      viewBox.x=point.x-nextWidth*rx;
      viewBox.y=point.y-nextHeight*ry;
      viewBox.width=nextWidth;
      viewBox.height=nextHeight;
      setViewBox();
    },{passive:false});

    svg.addEventListener("dblclick",()=>reset());
  }

  function select(id){
    if(!container)return;
    container.querySelectorAll(".graph-node").forEach(n=>n.classList.toggle("selected",n.dataset.node===id));
  }
  function fit(){
    viewBox={x:0,y:0,width:baseWidth,height:baseHeight};
    setViewBox();
  }
  function reset(){
    positions=new Map();
    render(currentNotes,currentEdges,null,true);
    fit();
  }
  return {init,render,select,fit,reset};
})();