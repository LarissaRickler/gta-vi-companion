// Official developer API proxy: the key stays on Netlify (never in browser or Git).
// https://vice-city.app/developers — obey rate limits and credit the original provider.
const ALLOWED=new Set(["vehicles","standout-vehicles","weapons","collectibles","outfits"]);
exports.handler=async(event)=>{
 const json=(status,obj,cache="no-store")=>({statusCode:status,headers:{"Content-Type":"application/json; charset=utf-8","Cache-Control":cache},body:JSON.stringify(obj)});
 const set=String(event.queryStringParameters?.set||"");
 if(!ALLOWED.has(set))return json(400,{error:"unsupported_collection"});
 const key=process.env.VICE_CITY_API_KEY;
 if(!key)return json(503,{error:"api_key_not_configured",message:"VICE_CITY_API_KEY missing in Netlify Functions environment. No demo data imported as complete catalog."});
 const cursor=String(event.queryStringParameters?.cursor||"");
 if(cursor.length>150||!/^[a-zA-Z0-9_=-]*$/.test(cursor))return json(400,{error:"invalid_cursor"});
 const limit=Number(process.env.VICE_CITY_PAGE_LIMIT)||25;
 const uri=new URL("https://vice-city.app/api/v1/"+set);
 uri.searchParams.set("lang","en");
 uri.searchParams.set("limit",String(Math.max(1,Math.min(200,limit))));
 if(cursor)uri.searchParams.set("cursor",cursor);
 const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),11000);
 try{
  const result=await fetch(uri,{headers:{"x-api-key":key,"Accept":"application/json"},signal:controller.signal});
  if(!result.ok)return json(result.status===429?429:502,{error:"provider_error",status:result.status});
  const body=await result.text();
  if(body.length>2200000)return json(502,{error:"response_too_large"});
  const parsed=JSON.parse(body);
  if(!Array.isArray(parsed.data))return json(502,{error:"unrecognized_schema"});
  // Do not return or log provider credentials. Use only a allowlisted projection.
  const entries=parsed.data.slice(0,200).map(x=>({
   id:x.id,name:x.name,summary:x.summary,attributes:x.attributes,
   relations:x.relations,verified_in_game:x.verified_in_game===true,
   reliability:x.reliability||null,spoiler:x.spoiler===true,
   sources:x.sources||[],url:x.url||null
  }));
  return json(200,{items:entries,meta:{total:parsed.meta?.total??null,next_cursor:parsed.links?.next_cursor||null,source:"vice-city.app",data_version:parsed.meta?.data_version||null}}, "public, max-age=3600, s-maxage=86400");
 }catch(err){return json(502,{error:"provider_unavailable",detail:String(err?.message||err).slice(0,150)})}
 finally{clearTimeout(timer)}
};
