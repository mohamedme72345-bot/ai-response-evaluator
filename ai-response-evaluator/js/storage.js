const Store=(()=>{
const KEY='are.v1';
const DEF=[{id:'acc',name:'Accuracy'},{id:'cla',name:'Clarity'},{id:'ins',name:'Instruction Following'}];
const demo=()=>({id:'demo',title:'Array vs Linked List Comparison',date:new Date().toISOString().slice(0,10),category:'Coding',sample:true,
prompt:'Explain the difference between Array and Linked List to a beginner in programming. Mention the advantages and disadvantages of each, and provide a simple real-life example.',
criteria:DEF.map(c=>({...c})),justification:'',models:{
A:{name:'Model A (sample)',response:'Both store a collection of data.\n\nArray: contiguous memory, fast index access, inserting in the middle shifts elements. Example: numbered seats.\n\nLinked List: nodes with references, not necessarily adjacent. Easier insertion and deletion when the node is known, but access requires traversal.',ratings:{},comments:{}},
B:{name:'Model B (sample)',response:'Imagine a library.\n\nArray: books on numbered shelves, so you go straight to book 5. Fast access; fixed arrays have set capacity, dynamic ones grow; middle insertion is costly.\n\nLinked List: each book has a note saying where the next one is. Grows dynamically, efficient insertion at a known node, needs traversal and extra memory.\n\nExample: a playlist. The choice depends on your operations.',ratings:{},comments:{}}}});
const str=v=>typeof v==='string';
const valid=e=>e&&['id','title','date','prompt'].every(k=>str(e[k]))&&/^[\w-]+$/.test(e.id)&&Array.isArray(e.criteria)&&e.criteria.length>0&&e.criteria.every(c=>c&&/^[\w-]+$/.test(c.id)&&str(c.name))&&['A','B'].every(s=>{const m=e.models&&e.models[s];return m&&str(m.name)&&str(m.response)&&m.ratings&&Object.values(m.ratings).every(v=>[1,2,3,4,5].includes(v))});
let data={evaluations:[demo()],criteria:DEF.map(c=>({...c})),theme:'dark'},warning='';
let raw=null;
try{raw=localStorage.getItem(KEY);
if(raw){const d=JSON.parse(raw);if(!Array.isArray(d.evaluations)||!Array.isArray(d.criteria))throw 0;d.evaluations=d.evaluations.filter(valid);data=d}
}catch(e){warning='Saved data was unreadable. A backup copy was kept.';try{if(raw)localStorage.setItem(KEY+'.backup',raw)}catch(_){}}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(data));return true}catch(e){return false}};
save();
return{data,save,valid,DEF,warning}})();
