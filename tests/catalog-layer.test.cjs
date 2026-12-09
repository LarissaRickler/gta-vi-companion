// Run from the repository root: node tests/catalog-layer.test.cjs
// No browser, API keys, Netlify deployment, npm packages or network needed.
const assert=require("node:assert/strict");
const fs=require("node:fs");
const vm=require("node:vm");
const html=fs.readFileSync("index.html","utf8");
const js=html.split("<script>")[1]?.split("</script>")[0];
assert.ok(js,"Inline client JavaScript not found");
new vm.Script(js);
function between(a,b){
 const start=js.indexOf(a),end=js.indexOf(b,start+a.length);
 assert.ok(start>=0&&end>start,"Missing function block: "+a);
 return js.slice(start,end);
}
const before={
 active:"A",slots:{
 A:{chapter:1,spoilers:false,items:[
  {id:"old-car",name:"Dinka DIY Chavos",cat:"Fahrzeuge",status:"Verkauft",photo:"data:image/png;base64,PERSONAL",notes:"Meine Notiz"},
  {id:"old-weapon",name:"Rifle",cat:"Waffen & Ausrüstung",status:"Entdeckt"},
  {id:"unmatched",name:"Unverified",cat:"Fahrzeuge",status:"Besessen"}]},
 B:{chapter:2,spoilers:false,items:[{id:"b-car",name:"DIY Chavos",cat:"Fahrzeuge",status:"Besessen"}]}
 }
};
const saved=new Map();
const scope={
 db:structuredClone(before),
 catalog:[{id:"diy1",name:"DIY Chavos",cat:"Fahrzeuge",maker:"Dinka",image_url:"data:image/webp;base64,REFERENCE",vehicle_collection:"Standouts"},
          {id:"rifle1",name:"Rifle",cat:"Waffen & Ausrüstung"}],
 saveCatalog:[],externalCatalog:[{id:"map1",name:"Dinka DIY Chavos",cat:"Fahrzeuge",vehicle_collection:"Standouts",source_kind:"open_gta_map"}],
 catalogError:"",notice:"",visibleCategories:["Fahrzeuge","Waffen & Ausrüstung"],
 localStorage:{getItem:k=>saved.get(k)||null,setItem:(k,v)=>saved.set(k,v)},
 foldName:s=>String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toUpperCase().replace(/[^A-Z0-9]+/g," ").trim().replace(/ +/g," "),
 collectionVisible:i=>["Fahrzeuge","Waffen & Ausrüstung"].includes(i.cat),safe:()=>true,
 imageFromCatalog:i=>i.image_url||"",rankedNameSearch:xs=>xs,
 searchScore:()=>1,options:()=>"",esc:x=>String(x),mutate:fn=>fn(),
 console
};
scope.slot=()=>scope.db.slots[scope.db.active];
vm.createContext(scope);
vm.runInContext([
 between("function progressOf(","function progressControls("),
 between("const KNOWN_VEHICLE_MAKERS","function mutate("),
 between("function allCollectionItems(","function verifiedMissable(")
].join("\n"),scope);
assert.equal(scope.catalogKey({name:"Dinka DIY Chavos",cat:"Fahrzeuge"}),scope.catalogKey({name:"DIY Chavos",cat:"Fahrzeuge"}));
const migrated=scope.migrateLegacyProgress();
assert.equal(migrated.changed,3);
assert.equal(scope.db.slots.A.items.length,3,"Legacy records not deleted");
assert.equal(scope.db.slots.B.items.length,1,"Other save slot not deleted");
assert.deepEqual(JSON.parse(saved.get("gta-vi-companion-v06-before-progress-v2")),before,"Backup precedes migration");
const list=scope.allCollectionItems();
const car=list.find(x=>x.catalog_id==="diy1"),gun=list.find(x=>x.catalog_id==="rifle1");
assert.ok(car&&gun,"Catalog entries present");
assert.equal(list.filter(x=>scope.catalogKey(x)===scope.catalogKey(car)).length,1,"Aliases deduplicated");
assert.equal(car.photo,"data:image/png;base64,PERSONAL","Personal photo retained");
assert.equal(car.image_url,"data:image/webp;base64,REFERENCE","Reference photo retained");
assert.equal(scope.progressOf(car).discovered,true,"Sold car still discovered");
assert.equal(scope.progressOf(car).owned,false,"Sold car not owned");
assert.equal(scope.progressOf(gun).completed,true,"Found weapon counts");
assert.ok(list.some(x=>x.name==="Unverified"),"Unmatched legacy item preserved");
scope.setProgressFlag(car,"owned",true);
const changed=scope.allCollectionItems().find(x=>x.catalog_id==="diy1");
assert.equal(scope.progressOf(changed).owned,true);
assert.equal(scope.progressOf(changed).sold,false);
assert.equal(scope.progressOf(changed).discovered,true);
assert.equal(scope.db.slots.B.progress.diy1.progress.owned,true,"Second save independent");
assert.equal(scope.db.slots.A.progress.diy1.progress.owned,true);

// Two different physical collectible spots may have identical display names.
// They must have separate catalog IDs and never share a progress checkbox.
const pins=[
 {id:"openmap-flamingo-001",name:"Cocaine Flamingo",cat:"Sammelobjekte",source_kind:"open_gta_map",cls:"Cocaine Flamingo"},
 {id:"openmap-flamingo-002",name:"Cocaine Flamingo",cat:"Sammelobjekte",source_kind:"open_gta_map",cls:"Cocaine Flamingo"}
];
scope.externalCatalog=pins;
const separate=scope.allCollectionItems().filter(x=>x.cat==="Sammelobjekte"&&x.name==="Cocaine Flamingo");
assert.equal(separate.length,2,"Same-named map pins must remain separate items");
assert.notEqual(scope.catalogKey(pins[0]),scope.catalogKey(pins[1]));
scope.setProgressFlag(separate[0],"completed",true);
const after=scope.allCollectionItems().filter(x=>x.cat==="Sammelobjekte"&&x.name==="Cocaine Flamingo");
assert.equal(after.filter(x=>scope.progressOf(x).completed).length,1,"Only one pin should be checked");
// The same model in the regular vehicle catalog and in Standouts has different identities.
const standardBanshee={name:"Bravado Banshee",cat:"Fahrzeuge",vehicle_collection:"Standardfahrzeuge"};
const standoutBanshee={name:"Bravado Banshee",cat:"Fahrzeuge",vehicle_collection:"Standouts"};
assert.notEqual(scope.catalogKey(standardBanshee),scope.catalogKey(standoutBanshee),
 "Base vehicle must not merge with a collectible standout variant");
const mapSnapshot=JSON.parse(fs.readFileSync("open-map-catalog.json","utf8"));
assert.ok(mapSnapshot.items.length>=2000,"Map snapshot must have real catalog rows");
const verifiedSets=mapSnapshot.items.filter(x=>x.cat==="Fahrzeuge"&&x.group_verified===true);
assert.equal(verifiedSets.length,151,"Imported Set: metadata must match reviewed community rows");
assert.equal(new Set(verifiedSets.map(x=>x.standout_group)).size,25,"All 25 explicit group labels retained");
assert.ok(mapSnapshot.items.filter(x=>x.cat==="Fahrzeuge").every(x=>x.map_id.startsWith("standout-vehicle-")),
 "Generic vehicle spawns cannot be described as unique standout vehicles");

console.log("PASS: syntax, manufacturer aliases, separate images, safe migration, independent save slots, category progress");
