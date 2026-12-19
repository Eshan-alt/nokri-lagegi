// Public postings only. Never forward visitor headers or accept arbitrary upstream URLs.
let publicFeedCache
export async function publicJobs(){
 if(publicFeedCache?.expires>Date.now())return publicFeedCache.data
 try{
 const response=await fetch('https://api.lever.co/v0/postings/meesho?mode=json&limit=40',{signal:AbortSignal.timeout(6000),headers:{Accept:'application/json'}})
 if(!response.ok)throw Error()
 const rows=await response.json()
 const jobs=rows.filter(r=>typeof r.text==='string'&&/^https:\/\/jobs\.lever\.co\/meesho\/[a-f0-9-]+\/?$/i.test(r.hostedUrl)).slice(0,40).map(r=>({c:'Meesho',r:r.text.slice(0,140),location:String(r.categories?.location||'Check location').slice(0,140),url:r.hostedUrl,date:''}))
 publicFeedCache={expires:Date.now()+600000,data:{jobs,asOf:Date.now()}}
 return publicFeedCache.data
 }catch{return {jobs:[],unavailable:true}}
}
