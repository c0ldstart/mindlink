const Graph = (() => {
  let cy=null, onSelect=()=>{};
  function init(container,select){
    onSelect=select||(()=>{});
    if(!window.cytoscape){container.innerHTML='<div class="graph-hint">Graph library unavailable. Check your internet connection.</div>';return}
    cy=cytoscape({container,elements:[],style:[
      {selector:"node",style:{"background-color":"data(color)","label":"data(label)","color":"#171717","font-size":9,"font-family":"Courier Prime","font-weight":"bold","text-valign":"bottom","text-margin-y":8,"width":18,"height":18,"border-width":2,"border-color":"#171717","overlay-opacity":0}},
      {selector:"node:selected",style:{"border-width":3,"border-color":"#c43a2f","width":22,"height":22}},
      {selector:"edge",style:{"width":1.5,"line-color":"#171717","curve-style":"bezier","opacity":.75}},
      {selector:".faded",style:{"opacity":.14}}
    ],layout:{name:"cose",animate:true,animationDuration:650,idealEdgeLength:100,nodeRepulsion:4200,gravity:.45},minZoom:.35,maxZoom:2.5,wheelSensitivity:.2});
    cy.on("tap","node",e=>{const n=e.target.data();onSelect(n.id)});
    cy.on("tap",e=>{if(e.target===cy)onSelect(null)});
  }
  function render(notes,edges,selected){
    if(!cy)return;
    const colors=["#a78bfa","#e6a66c","#78b8a0","#83a9d9","#d58bb6"];
    const nodes=notes.map((n,i)=>({data:{id:n.id,label:n.title.length>20?n.title.slice(0,18)+"…":n.title,color:colors[i%colors.length]}}));
    const valid=new Set(notes.map(n=>n.id));
    const links=edges.filter(e=>valid.has(e[0])&&valid.has(e[1])).map((e,i)=>({data:{id:"e"+i,source:e[0],target:e[1]}}));
    cy.elements().remove();cy.add([...nodes,...links]);
    cy.layout({name:"cose",animate:true,animationDuration:450,idealEdgeLength:105,nodeRepulsion:4300,gravity:.35,randomize:false}).run();
    if(selected&&cy.getElementById(selected).length)cy.getElementById(selected).select();
  }
  function select(id){if(!cy)return;cy.nodes().unselect();if(id&&cy.getElementById(id).length)cy.getElementById(id).select()}
  function fit(){if(cy)cy.fit(undefined,35)}
  function reset(){if(cy)cy.layout({name:"cose",animate:true,animationDuration:500,idealEdgeLength:105,nodeRepulsion:4300,gravity:.35,randomize:true}).run()}
  return {init,render,select,fit,reset};
})();