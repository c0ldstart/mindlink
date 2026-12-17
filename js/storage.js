const Store = (() => {
  const KEY = "mindlink-v1";
  const LEGACY_KEY = "thoughtgraph-v1";
  // One-time migration keeps existing ThoughtGraph notes available after rebranding.
  if (!localStorage.getItem(KEY) && localStorage.getItem(LEGACY_KEY)) {
    localStorage.setItem(KEY, localStorage.getItem(LEGACY_KEY));
  }
  const seed = {
    collections: [
      {id:"c1",name:"Engineering",color:"#a78bfa"},
      {id:"c2",name:"Cinema & stories",color:"#e6a66c"},
      {id:"c3",name:"Creative thinking",color:"#78b8a0"}
    ],
    notes: [
      {id:"n1",title:"Systems thinking",body:"A system is more than the sum of its parts. The interesting behavior often emerges from the relationships between components.\n\nLook for feedback loops, constraints, and unintended consequences.",tags:["systems","thinking"],collection:"c1",favorite:true,created:Date.now()-86400000*5,updated:Date.now()-86400000},
      {id:"n2",title:"The architecture of good software",body:"Good architecture makes the important decisions easy to change and the accidental complexity difficult to introduce.\n\nKeep boundaries clear. Make dependencies explicit.",tags:["software","architecture"],collection:"c1",favorite:false,created:Date.now()-86400000*4,updated:Date.now()-86400000*2},
      {id:"n3",title:"Stories are systems too",body:"A compelling story has interacting forces: character, desire, conflict, setting, and consequence.\n\nA small change in one relationship can reshape the entire narrative.",tags:["storytelling","cinema"],collection:"c2",favorite:true,created:Date.now()-86400000*3,updated:Date.now()-3600000*8},
      {id:"n4",title:"Christopher Nolan & time",body:"Time is not just a plot device. It can become a structural element that changes how the audience experiences cause and effect.\n\nThink about memory, perspective, and nonlinear structure.",tags:["nolan","cinema"],collection:"c2",favorite:false,created:Date.now()-86400000*2,updated:Date.now()-3600000*5},
      {id:"n5",title:"Ideas need friction",body:"An idea gets more interesting when it meets a different discipline. Design can challenge engineering. Cinema can teach pacing. Philosophy can expose assumptions.",tags:["creativity","ideas"],collection:"c3",favorite:false,created:Date.now()-86400000,updated:Date.now()-3600000*2}
    ],
    edges:[["n1","n2"],["n1","n5"],["n2","n5"],["n3","n4"],["n3","n5"],["n4","n1"]]
  };
  function load(){try{const raw=localStorage.getItem(KEY);return raw?JSON.parse(raw):structuredClone(seed)}catch(e){return structuredClone(seed)}}
  let data=load();
  function save(){localStorage.setItem(KEY,JSON.stringify(data))}
  return {
    all:()=>data,
    notes:()=>data.notes,
    collections:()=>data.collections,
    edges:()=>data.edges,
    save,
    addNote(note){data.notes.unshift(note);save();return note},
    updateNote(id,patch){const n=data.notes.find(x=>x.id===id);if(n){Object.assign(n,patch,{updated:Date.now()});save()}return n},
    deleteNote(id){data.notes=data.notes.filter(n=>n.id!==id);data.edges=data.edges.filter(e=>e[0]!==id&&e[1]!==id);save()},
    addEdge(a,b){if(a!==b&&!data.edges.some(e=>(e[0]===a&&e[1]===b)||(e[0]===b&&e[1]===a))){data.edges.push([a,b]);save()}},
    removeEdge(a,b){data.edges=data.edges.filter(e=>!((e[0]===a&&e[1]===b)||(e[0]===b&&e[1]===a)));save()},
    addCollection(name){const c={id:"c"+Date.now(),name,color:["#a78bfa","#e6a66c","#78b8a0","#83a9d9"][data.collections.length%4]};data.collections.push(c);save();return c},
    export(){return JSON.stringify(data,null,2)},
    import(obj){if(obj&&Array.isArray(obj.notes)&&Array.isArray(obj.edges)){data=obj;save();return true}return false}
  };
})();