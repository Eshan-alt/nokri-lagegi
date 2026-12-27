const careerScreens={'My plan':myPlan,'College & first jobs':campusHub,'Daily news':newsPage,'Exam prep':examPrep,'Practice sets':practiceView,'Switch planner':switchPlanner}
Object.assign(icons,{'My plan':'✓','College & first jobs':'▥','Daily news':'▤','Exam prep':'▥','Practice sets':'◴','Switch planner':'▣'})
sections.unshift(['YOUR GOAL',Object.keys(careerScreens)])
const beforeGoals=render
render=function(){
 if(Object.hasOwn(careerScreens,page)){
  if(feed||feedLoading)stopFeed()
  $('#app').innerHTML=shell(careerScreens[page]())+modalHTML()
  const avatar=$('.avatar')
  if(avatar)avatar.onclick=()=>showAccount('login')
  const tag=$('.barright .tag')
  if(tag)tag.textContent=hasPro?'Premium':'Free plan'
 }else beforeGoals()
 if(typeof location!=='undefined'&&['Landing','Dashboard','My plan','Daily news'].includes(page))fetchNews()
}
const priorCareerDashboard=dashboard
dashboard=function(){
 const html=priorCareerDashboard()
 const main=`<div class="dash-goal">${goalMenu()}${newsStrip()}</div>`
 if(activeGoal()===0)return main+html
 return main+actionList()+`<div class="actions">${btn('Open my plan','My plan')}${btn('Track applications','Application tracker','ghost')}${btn('Review mistakes','Mistake review','ghost')}</div><h3 class="extra-prep">More placement practice</h3>`+html
}
function toggleCareerMenu(open){
 const nav=$('#side'),button=$('.bar .mobile')
 if(!nav||!button)return
 nav.classList.toggle('open',open)
 button.setAttribute('aria-expanded',String(open))
 if(open)nav.querySelector('button').focus()
 else button.focus()
}
const directPages={'#college':'College & first jobs','#news':'Daily news','#exam-prep':'Exam prep','#switch':'Switch planner','#plan':'My plan','#practice-sets':'Practice sets','#dashboard':'Dashboard','#plans':'Subscription','#jobs':'Jobs & exams','#career-paths':'Career paths','#applications':'Application tracker','#calendar':'Placement calendar','#resume':'Resume builder','#review':'Mistake review','#profile':'Profile','#study':'Study workspace','#account':'Account','#sprint':'Daily sprint','#interview':'Mock interviews','#tools':'Career tools','#roadmap':'Daily roadmap'}
const appGo=go
if(typeof location!=='undefined'){
 const pageForHash=hash=>Object.hasOwn(directPages,hash)?directPages[hash]:'Landing'
 if(Object.hasOwn(directPages,location.hash))page=pageForHash(location.hash)
 let restoring=false
 go=function(target){
  const prior=page
  appGo(target)
  if(restoring||prior===page||typeof history==='undefined')return
  const route=Object.keys(directPages).find(key=>directPages[key]===page)||''
  const dest=location.pathname+location.search+route
  if((route||page==='Landing'||location.hash)&&location.hash!==route)history.pushState({nlPage:page},'',dest)
 }
 window.addEventListener('popstate',event=>{
  restoring=true
  try{
   const stored=event.state?.nlPage
   const target=sections.some(([,pages])=>pages.includes(stored))?stored:pageForHash(location.hash)
   if(target==='Landing'&&page==='Landing')return
   if(target==='Career paths')pathOpen=''
   if(target==='Jobs & exams')jobSelected=-1
   if(target==='Daily sprint'&&!drill){page='Daily sprint';render()}
   else go(target)
  }finally{restoring=false}
 })
 window.addEventListener('keydown',event=>{
  if(event.key==='Escape'&&$('#side.open'))toggleCareerMenu(false)
 })
 window.addEventListener('focus',()=>{
  if(['Landing','My plan','Dashboard','Daily news'].includes(page)&&bulletin?.next<=Date.now())fetchNews()
 })
}
render()
