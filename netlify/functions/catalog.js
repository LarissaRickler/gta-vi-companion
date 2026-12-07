// Public GTA Atlas data. GTA Atlas CC BY-SA 4.0: https://atlasgta.com/data/
const ALLOWED=new Set(["missions","collectibles","completion","trophies","weapons","vehicles","properties","animals"]);
exports.handler=async(event)=>{
 const which=String(event.queryStringParameters?.set||"").toLowerCase();
 if(!ALLOWED.has(which))return {statusCode:400,headers:{"Content-Type":"application/json"},body:JSON.stringify({error:"Dataset not allowed"})};
 const endpoint="https://atlasgta.com/data/"+which+".json";
 const controller=new AbortController();
 const timeout=setTimeout(()=>controller.abort(),12500);
 try{
  const response=await fetch(endpoint,{signal:controller.signal,headers:{"Accept":"application/json","User-Agent":"GTA-VI-Companion/1.14 (unofficial fan tracker; source attribution)"}});
  if(!response.ok)throw Error("Atlas HTTP "+response.status);
  const bytes=await response.arrayBuffer();
  if(bytes.byteLength>3500000)throw Error("Atlas response too large");
  const parsed=JSON.parse(new TextDecoder().decode(bytes));
  return {statusCode:200,headers:{"Content-Type":"application/json; charset=utf-8","Cache-Control":"public, max-age=600, s-maxage=3600, stale-while-revalidate=86400","X-Data-Source":"GTA Atlas; CC BY-SA 4.0"},body:JSON.stringify({source:"GTA Atlas",source_url:endpoint,license:"CC BY-SA 4.0",payload:parsed})};
 }catch(err){
  return {statusCode:502,headers:{"Content-Type":"application/json; charset=utf-8","Cache-Control":"no-store"},body:JSON.stringify({error:"External source unavailable",detail:String(err.message||err).slice(0,200),source_url:endpoint})};
 }finally{clearTimeout(timeout)}
};
