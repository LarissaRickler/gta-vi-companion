// Live refresh of original CC BY 4.0 map data; no game screenshots are copied.
// Provider: https://github.com/fbritoferreira/gta6
const ENDPOINT="https://fbritoferreira.github.io/gta6/data/locations.json";
const collect=new Set(["card","package","flamingo","waink","magazine","underwater","meteorite","treasure","bottle","bookswap","mural","streetart","playlist"]);
const activity=new Set(["race","stunt","drone","hoop","range","meditation"]);
exports.handler=async(event)=>{
 const reply=(status,data,cache="no-store")=>({statusCode:status,headers:{"Content-Type":"application/json; charset=utf-8","Cache-Control":cache},body:JSON.stringify(data)});
 if(event.httpMethod!=="GET")return reply(405,{error:"method_not_allowed"});
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),12500);
 try{
  const response=await fetch(ENDPOINT,{signal:controller.signal,headers:{Accept:"application/json"}});
  if(!response.ok)throw Error("Source HTTP "+response.status);
  const bytes=await response.arrayBuffer();
  if(bytes.byteLength>4500000)throw Error("Source exceeds data size limit");
  const raw=JSON.parse(new TextDecoder().decode(bytes));
  if(!Array.isArray(raw))throw Error("Unexpected data format");
  const seen=new Set(),items=[];
  for(const x of raw){
   if(!x||typeof x.id!=="string"||typeof x.name!=="string"||!x.name.trim())continue;
   let cat=x.kind==="vehicle"&&/^standout-vehicle-/.test(x.id)&&/standout/i.test(x.type||"")?"Fahrzeuge":collect.has(x.kind)?"Sammelobjekte":activity.has(x.kind)?"Aktivitäten":null;
   if(!cat||seen.has(x.id))continue;seen.add(x.id);
   const item={id:"openmap-"+x.id,name:x.name.slice(0,200),cat,cls:String(x.type||"").slice(0,100),source_kind:"open_gta_map",
    source_url:"https://fbritoferreira.github.io/gta6/l/"+encodeURIComponent(x.id)+"/",data_source_url:"https://github.com/fbritoferreira/gta6",license:"CC BY 4.0 (original map data only)",
    verification_status:String(x.confidence||"community"),location:[x.area,x.region].filter(Boolean).join(" · ").slice(0,200),
    description:String(x.description||"").slice(0,2000),map_id:x.id,map_x:x.x,map_y:x.y,missable:null,reacquirable:null};
   if(cat==="Fahrzeuge"){
    item.vehicle_collection="Standouts";item.standout_group="Nicht zugeordnet";item.group_verified=false;
    const match=String(x.description||"").match(/(?:^|[\\s;])Set:\\s*([^;.,]+)\\s*(?:;|\\.|,|$)/i);
    if(match&&match[1].trim().length<=60){item.standout_group=match[1].trim();item.group_verified=true;item.group_source="Open GTA 6 Map, explicit Set field in source description";item.group_confidence="community"}
   }
   items.push(item);
  }
  return reply(200,{items,source:"Open GTA 6 Map (fbritoferreira)",source_url:"https://github.com/fbritoferreira/gta6",license:"CC BY 4.0",images_included:false,warning:"Third-party in-game screenshots excluded from source license."},"public, max-age=3600, s-maxage=86400");
 }catch(e){return reply(502,{error:"source_unavailable",message:String(e.message||e).slice(0,160)})}
 finally{clearTimeout(timer)}
};
