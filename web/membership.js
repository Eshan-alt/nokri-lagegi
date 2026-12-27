let purchaseBusy=false
function proActions(){
 const provider=account.billing
 if(hasPro)return `<p>Pro active${account.proUntil?' until '+stampIST(account.proUntil):''}</p>${btn('Open my plan','My plan','lime')}`
 const refer=`<button class="lime" onclick="jobOpen(143)">Invite friends</button>`
 if(!provider?.enabled)return `<p>Earn 30 days of Pro with five successful referrals. Paid checkout is closed.</p><div class="actions">${refer}${account.registered?state.proInterest?'<span>Interest saved</span>':'<button class="ghost" onclick="state.proInterest=true;save();render()">Register interest</button>':btn('Free account','Account','ghost')}</div>`
 return `<p>One payment · 30 days · No automatic renewal. ${provider.test?'Test mode only. Do not use real payment details.':''}</p>
 <p><a href="${esc(provider.policy)}" target="_blank" rel="noopener">Terms, privacy & refunds</a> · <a href="${esc(provider.support)}" target="_blank" rel="noopener">Contact support</a></p>
 <div class="actions">${account.registered?`<button class="lime" onclick="buyPass(this)">${provider.test?'Test checkout':'Buy 30 days for ₹499'}</button>
 <button class="ghost small" onclick="checkPurchase(this)">Check payment</button>`:`<button class="lime" onclick="showAccount('register')">Sign in to continue</button>`}${refer}</div>
 <p class="billingMessage" role="status"></p>`
}
async function buyPass(button){
 if(purchaseBusy)return
 purchaseBusy=true;button.disabled=true
 try{
  const {url}=await apiAccount('/api/billing/checkout',{},'POST')
  if(!/^https:\/\/(?:rzp\.io|rzp\.to|razorpay\.com|pages\.razorpay\.com)\//.test(url))throw Error('Checkout is unavailable.')
  location.assign(url)
 }catch(err){toast(err.message)}finally{purchaseBusy=false;button.disabled=false}
}
async function checkPurchase(button){
 if(purchaseBusy)return
 purchaseBusy=true
 if(button)button.disabled=true
 const status=$('.billingMessage')
 if(status)status.textContent='Checking payment…'
 try{
  const data=await apiAccount('/api/billing/status',{},'POST')
  if(data.active){location.replace('/#plan');location.reload();return}
  if(status)status.textContent='Payment has not been confirmed. If you paid, keep your receipt and check again before starting another payment.'
 }catch(err){if(status)status.textContent=err.message}
 finally{purchaseBusy=false;if(button)button.disabled=false}
}
function premiumPanel(label){
 return `<section class="card premium-panel"><span class="tag">${lockMark()} Placement Pro</span><h2>${esc(label)}</h2>
 <p>Unlock interview cases, full coding practice, assessments, speaking tests and resume feedback.</p>
 <div class="price">₹499 <span>/ 30 days</span></div>${proActions()}<div class="actions">${btn('Continue free','Dashboard','ghost')}</div></section>`
}
function comparePlans(){
 return `<div class="pricing"><section class="card pricecard"><h3>Free</h3><div class="price">₹0</div>
 <ul><li>Daily news, jobs and exam notices</li><li>Goal plans and timed practice sets</li><li>56 career paths and 168 skill lessons</li><li>Resume builder and PDF export</li><li>HR practice, calendar and mistake review</li></ul>
 ${btn('Open my plan','My plan','ghost')}</section>
 <section class="card pricecard pro"><h3>Placement Pro</h3><div class="price">₹499 <span>/ 30 days</span></div>
 <ul><li>56 interview cases and advanced projects</li><li>All 1,029 coding exercises</li><li>Daily 10 and weekly 25-question tests</li><li>Company preparation and interview rounds</li><li>Speaking tests and resume feedback</li></ul>
 ${proActions()}</section></div>`
}
