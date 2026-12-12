'use strict'
const offlineBadge=document.getElementById('offline')
let failure='',registration,applying=false,complete=false
function offlineState(status,message){
 offlineBadge.dataset.state=status
 offlineBadge.textContent=message
}
function showInstall(){
 const update=registration?.waiting
 modal('Opening Coach · Web app',
 '<p>'+esc(offlineBadge.textContent)+'</p>'+
 (failure?'<p>'+esc(failure)+'</p>':'')+
 (update?btn('Apply update and reload','applyRelease()',true):'')+
 '<p>On iPhone or iPad, open in Safari, tap Share, then Add to Home Screen. Enable Open as Web App when offered. Open the new icon while online and wait for “Offline ready”.</p>'+
 '<p>The app keeps profiles on this device. Use the profile menu to save a backup before changing browsers or clearing website data. A backup replaces progress on restore.</p>'+
 btn('Profile & backups','settings()')+btn('Check offline files','checkFiles()'))
}
async function checkFiles(){
 closeModal()
 if(!registration?.active)return location.reload()
 offlineState('busy','Checking files…')
 registration.active.postMessage('status')
 try{await registration.update()}catch(_){}
}
function applyRelease(){
 if(!registration?.waiting)return
 applying=true
 registration.waiting.postMessage('apply')
}
function report(msg){
 if(registration?.waiting&&registration.active)return offlineState('update','Update ready')
 if(msg.type==='progress'&&!complete)offlineState('busy','Saving offline · '+Math.floor(msg.done*100/msg.total)+'%')
 if(msg.type==='ready'){
  failure=''
  complete=true
  offlineState('ready','Offline ready')
  navigator.storage?.persist?.().catch(()=>{})
 }
 if(msg.reason)failure=msg.reason
 if(msg.type==='failed')offlineState('failed',complete?'Update paused':'Retry offline setup')
}
async function setupOffline(){
 if(!('serviceWorker' in navigator)||!isSecureContext)return offlineState('failed','Offline unavailable')
 navigator.serviceWorker.addEventListener('message',e=>{if(e.data)report(e.data)})
 navigator.serviceWorker.addEventListener('controllerchange',()=>{
  if(applying)location.reload()
  else navigator.serviceWorker.controller?.postMessage('status')
 })
 try{
  registration=await navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'})
  const watch=()=>{
   const worker=registration.installing
   if(worker)worker.addEventListener('statechange',()=>{
    if(worker.state==='installed'&&registration.active)offlineState('update','Update ready')
    if(worker.state==='redundant'&&!complete)offlineState('failed','Retry offline setup')
   })
  }
  watch();registration.addEventListener('updatefound',watch)
  if(registration.waiting)offlineState('update','Update ready')
  if(registration.active)registration.active.postMessage('status')
 }catch(e){failure=e.message;offlineState('failed','Retry offline setup')}
}
setupOffline()
