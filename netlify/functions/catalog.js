// Public GTA Atlas data. GTA Atlas CC BY-SA 4.0: https://atlasgta.com/data/
const ALLOWED=new Set(["missions","collectibles","completion","trophies","weapons","vehicles","properties","animals","locations","interiors","cheats","characters"]);
const GANG=new Set(["vehicles","weapons","radio","stores","animals"]);
exports.handler=async(event)=>{
 const which=String(event.queryStringParameters?.set||"").toLowerCase();
 if(!ALLOWED.has(which)&&!GANG.has(which))return {statusCode:400,headers:{"Content-Type":"application/json"},body:JSON.stringify({error:"Dataset not allowed"})};
 const provider=event.queryStringParameters?.provider==="gang"?"gang":"atlas";
 if(provider==="gang"&&!GANG.has(which))return {statusCode:400,body:JSON.stringify({error:"Dataset not allowed"})};
 const endpoint=provider==="gang"?"https://gta6gang.com/data/"+which+".json":"https://atlasgta.com/data/"+which+".json";
 const controller=new AbortController();
 const timeout=setTimeout(()=>controller.abort(),12500);
 try{
  const response=await fetch(endpoint,{signal:controller.signal,headers:{"Accept":"application/json","User-Agent":"GTA-VI-Companion/1.14 (unofficial fan tracker; source attribution)"}});
  if(!response.ok)throw Error("Atlas HTTP "+response.status);
  const bytes=await response.arrayBuffer();
  if(bytes.byteLength>3500000)throw Error("Atlas response too large");
  const parsed=JSON.parse(new TextDecoder().decode(bytes));
  return {statusCode:200,headers:{"Content-Type":"application/json; charset=utf-8","Cache-Control":"public, max-age=600, s-maxage=3600, stale-while-revalidate=86400","X-Data-Source":provider==="gang"?"GTA6Gang; CC BY 4.0":"GTA Atlas; CC BY-SA 4.0"},body:JSON.stringify({source:provider==="gang"?"GTA6Gang":"GTA Atlas",source_url:endpoint,license:provider==="gang"?"CC BY 4.0":"CC BY-SA 4.0",payload:parsed})};
 }catch(err){
  return {statusCode:502,headers:{"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store"},body:JSON.stringify({error:"External source unavailable",detail:String(err.message||err).slice(0,200),source_url:endpoint})};
 }finally{clearTimeout(timeout)}
};
