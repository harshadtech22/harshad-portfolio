'use strict';

// Shares should resolve for recipients. Local and owner-only copies point to
// the visible GitHub profile. Public hosts use the clean portfolio URL.
function shareTarget(){
  const local = ['localhost','127.0.0.1','[::1]'].includes(location.hostname);
  const privateSite = location.hostname.endsWith('.chatgpt.site');
  const hosted = location.protocol === 'https:' || location.protocol === 'http:';
  if(!hosted || local || privateSite) return portfolio.github;
  return location.origin + location.pathname;
}
const url = shareTarget();
const caption = 'Harshad Prasad · Aspiring AI/ML Engineer';
const encoded = encodeURIComponent(url);
const shareModal = one('#share-profile');
const more = one('#more');
const menu = one('#more-menu');
const tabs = all('.tabs button');

function prepareCard(){
  const mini = make('div','mini-network');
  const icon = one('#skills .hub img').cloneNode();
  mini.append(icon);
  for(const node of all('#skills .bubble')){
    const copy = node.cloneNode(true);
    copy.style.setProperty('--tone',node.parentNode.style.getPropertyValue('--tone'));
    mini.append(copy);
  }
  const tags = make('div','mini-tags');
  all('.tags li').forEach(tag=>tags.append(make('span','',tag.textContent)));
  one('#mini-tech').append(mini,tags);
  all('.share-url').forEach(link=>{
    link.href=url;
    link.textContent=url.replace(/^https?:\/\//,'');
  });
  one('#wa').href='https://wa.me/?text='+encodeURIComponent(caption+' '+url);
  one('#li').href='https://www.linkedin.com/sharing/share-offsite/?url='+encoded;
  one('#tw').href='https://twitter.com/intent/tweet?text='+encodeURIComponent(caption)+'&url='+encoded;
}

function prepareQR(){
  const qr = new window.ProfileQR(0,0);
  qr.addData(url);
  qr.make();
  const n = qr.getModuleCount()+8;
  let modules='';
  for(let y=0;y<n-8;y++){
    for(let x=0;x<n-8;x++){
      if(qr.isDark(y,x)) modules+='M'+(x+4)+' '+(y+4)+'h1v1h-1z';
    }
  }
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="QR code for the profile link" class="matrix" viewBox="0 0 '+n+' '+n+'" shape-rendering="crispEdges"><rect width="'+n+'" height="'+n+'" fill="white"/><path fill="#111" d="'+modules+'"/></svg>';
  one('#qrcode').innerHTML=svg;
  one('#save-qr').href = url===portfolio.github
    ? 'assets/github-profile-qr.svg'
    : URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'}));
}

function changeTab(selected){
  tabs.forEach(tab=>{
    const active=tab===selected;
    tab.tabIndex=active ? 0 : -1;
    tab.setAttribute('aria-selected',String(active));
    document.getElementById(tab.getAttribute('aria-controls')).hidden=!active;
  });
}
tabs.forEach(tab=>{
  tab.addEventListener('click',()=>changeTab(tab));
  tab.addEventListener('keydown',e=>{
    if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key)) return;
    e.preventDefault();
    const target=e.key==='Home'?tabs[0]:e.key==='End'?tabs[1]:tabs[1-tabs.indexOf(tab)];
    changeTab(target);
    target.focus();
  });
});

function toggleMenu(open){
  menu.hidden=!open;
  more.setAttribute('aria-expanded',String(open));
}
more.addEventListener('click',()=>toggleMenu(menu.hidden));
shareModal.addEventListener('click',e=>{
  if(!more.contains(e.target) && !menu.contains(e.target)) toggleMenu(false);
});
shareModal.addEventListener('cancel',event=>{
  if(!menu.hidden){
    event.preventDefault();
    toggleMenu(false);
    more.focus();
  }
});
shareModal.addEventListener('close',()=>{
  toggleMenu(false);
  one('#status').textContent='';
});

let statusTimer;
one('#copy').addEventListener('click',async()=>{
  let copied=false;
  try {
    await navigator.clipboard.writeText(url);
    copied=true;
  } catch {
    const field=make('textarea','copy-field');
    field.value=url;
    shareModal.append(field);
    field.select();
    try {copied=document.execCommand('copy')} catch {}
    field.remove();
  }
  toggleMenu(false);
  more.focus();
  one('#status').textContent=copied?'Profile link copied':url;
  clearTimeout(statusTimer);
  statusTimer=setTimeout(()=>{one('#status').textContent=''},copied?2400:9000);
});
if(navigator.share){
  one('#native').hidden=false;
  one('#native').addEventListener('click',async()=>{
    toggleMenu(false);
    try {await navigator.share({title:caption,url})}
    catch(error){if(error.name!=='AbortError') one('#status').textContent='Use More to copy the profile link.'}
  });
}
one('#save-qr').addEventListener('click',()=>setTimeout(()=>toggleMenu(false),250));
one('#share-open').addEventListener('click',()=>{
  if(!one('#qrcode svg')) prepareQR();
  changeTab(tabs[0]);
  shareModal.showModal();
  shareModal.scrollTop=0;
});
prepareCard();

