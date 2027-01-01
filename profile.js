'use strict';

const one = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const make = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
};

const ist = new Intl.DateTimeFormat('en-GB', {
  timeZone:'Asia/Kolkata', hour:'2-digit', minute:'2-digit', hourCycle:'h23'
});
function updateTime(){
  const now = new Date();
  one('#mumbai').textContent = ist.format(now);
  one('#mumbai').dateTime = now.toISOString();
  setTimeout(updateTime, 60100 - (now.getTime() % 60000));
}
updateTime();

// Lay out whole weeks and retain the exact counts in each cell's tooltip.
function showActivity({year,days}){
  const chart = one('#calendar');
  const first = Date.UTC(year,0,1);
  const start = first - new Date(first).getUTCDay() * 86400000;
  const end = Date.UTC(year+1,0,1);
  const weeks = Math.ceil((end - start) / 604800000);
  const dates = new Intl.DateTimeFormat('en-GB',{timeZone:'UTC',month:'short',year:'numeric',day:'numeric'});
  const months = new Intl.DateTimeFormat('en-GB',{timeZone:'UTC',month:'short'});
  const grid = make('div','calendar-grid');
  let total = 0;
  for(let week=0;week<weeks;week++){
    const col = new Date(start + week * 604800000);
    const label = make('span','month',col.getUTCDate() <= 7 ? months.format(col) : '');
    grid.append(label);
    for(let day=0;day<7;day++){
      const date = new Date(+col + day*86400000);
      const cell = make('i');
      if(date < first || date >= end) cell.className='blank';
      else {
        const count = days[date.toISOString().slice(5,10)] || 0;
        cell.title = dates.format(date) + ' · ' + count + (count === 1 ? ' contribution' : ' contributions');
        cell.dataset.level = count === 0 ? 0 : count < 3 ? 1 : count < 6 ? 2 : count < 11 ? 3 : 4;
        total += count;
      }
      grid.append(cell);
    }
  }
  chart.append(grid);
  one('#contributions').textContent = total;
  const mini = grid.cloneNode(true);
  mini.querySelectorAll('i').forEach(cell=>cell.removeAttribute('title'));
  one('#mini-grid').append(mini);
  // Fit the latest 30 complete week columns without clipping a cell or a label.
  const latest = () => {
    grid.style.setProperty('--day',((chart.clientWidth+2)/30-2)+'px');
    chart.scrollLeft=chart.scrollWidth;
  };
  latest();
  new ResizeObserver(latest).observe(chart);
}
showActivity(portfolio.calendar);

// Each network node leads to the matching résumé entry.
const skillRows = portfolio.skills.map(skill => [skill.title, skill.text]);
skillRows.push(['Tools and services','Git, GitHub, Render, Google Cloud and OpenStreetMap.']);
const sections = {
  skills: ['Technical skills',skillRows],
  projects: ['Projects',[...portfolio.featured,...portfolio.projects].map(p=>[p.title,p.detail])],
  events: ['Hackathon participation',portfolio.events],
  education: ['Education and languages',portfolio.education],
  milestones: ['Learning milestones',portfolio.milestones]
};
function showDetails(key, index){
  const [name, rows] = sections[key];
  const dialog = one('#details');
  const selected = Number.isInteger(index);
  one('#detail-title').textContent = selected ? portfolio.skills[index].name : name;
  const body = one('#detail-body');
  body.replaceChildren();
  for(const [title,text] of (selected ? [rows[index]] : rows)){
    const section = make('section');
    section.append(make('h3','',title),make('p','',text));
    body.append(section);
  }
  if(selected){
    const link = make('button','action','View all technical skills');
    link.addEventListener('click',()=>{showDetails('skills');dialog.querySelector('.close').focus()});
    body.append(link);
  }
  if(!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}

portfolio.skills.forEach((skill,i)=>{
  const button = make('button','skill'+(i>=3 ? ' lower' : ''));
  button.style.setProperty('--x',(20 + i%3*30)+'%');
  button.style.setProperty('--tone',skill.tone);
  button.setAttribute('aria-label',skill.name);
  const bubble = make('span','bubble');
  bubble.innerHTML = '<svg viewBox="0 0 32 32" aria-hidden="true" class="art">'+skill.icon+'</svg>';
  button.append(bubble,make('span','label',skill.name));
  button.setAttribute('aria-haspopup','dialog');
  button.addEventListener('click',()=>showDetails('skills',i));
  one('#skills').append(button);
});
all('[data-panel]').forEach(button=>{
  button.setAttribute('aria-haspopup','dialog');
  button.addEventListener('click',()=>showDetails(button.dataset.panel));
});

// Small vector illustrations for the additional project carousel.
const drawings = {
  map: '<rect width="400" height="160" fill="#edf0e9"/><path fill="#cbe7bc" d="M0 0H96L52 67H0ZM267 92l68-28 44 76-83 22ZM99 103l36 9-17 49H61Z"/><path d="M0 122Q90 164 152 72T400 6" stroke="#98d4ff" fill="none" stroke-width="31"/><g stroke="white" fill="none" stroke-width="6"><path d="M-10 35 122 94 427 30M40 176 141-12M359-8 208 170M144-10 224 172M327-12 93 170M21 74 100-20M280 14l95 162M69 27l360 97M176 86l-41 95M0 100l187-73m61 111 191-54M27 176l-38-61"/></g><path d="M0 92Q138 113 202 80T440 63" stroke="white" stroke-width="14" fill="none"/><path d="M0 92Q138 113 202 80T440 63" stroke="#ffd58b" stroke-width="9" fill="none"/><circle cx="203" cy="89" r="42" fill="#3487ff26" stroke="#3487ff"/><circle cx="203" cy="89" r="11" fill="#1f7cfc" stroke="white" stroke-width="5"/>',
  monitor:'<rect width="400" height="160" fill="#162439"/><path d="M0 40h400M0 80h400M0 120h400M80 0v160M160 0v160M240 0v160M320 0v160" stroke="#7cb5c5" opacity=".16"/><path d="M0 87h58l14-24 11 32 21-66 19 104 19-67 10 21h78l10-24 13 29 18-54 18 82 16-59 11 26h84" stroke="#80ebc6" fill="none" stroke-width="4" stroke-linejoin="round"/>',
  calculator:'<rect width="400" height="160" fill="#e6e3fa"/><g fill="#fff"><rect x="54" y="40" height="82" width="84" rx="17"/><rect x="158" y="40" height="82" width="84" rx="17"/><rect x="262" y="40" height="82" width="84" rx="17"/></g><g font-size="30" fill="#564790" text-anchor="middle" font-weight="bold"><text x="96" y="92">BMI</text><text x="200" y="92">°C</text><text x="304" y="92">%</text></g>',
  shelf:'<rect width="400" height="160" fill="#fff2d8"/><path d="M25 136H375" stroke="#805639" stroke-width="8"/>'+['#43978a','#233c57','#f5ac46','#c77473','#2d6f82','#a54536','#8eb85c'].map((fill,i)=>'<g transform="translate('+(65+39*i)+' 132) rotate('+(i===6?16:0)+')"><rect width="33" y="-'+(80+i%3*13)+'" height="'+(80+i%3*13)+'" rx="5" fill="'+fill+'"/><path d="M6-14H27M6-24H27M6-63H27" stroke="#ffefc7" stroke-width="3"/></g>').join(''),
  game:'<rect width="400" height="160" fill="#1a1f2d"/><g stroke="#94e8c2" stroke-width="6" fill="none"><path d="M120 51 84 80l36 29M280 51l36 29-36 29"/><circle cx="200" cy="80" r="59" stroke-dasharray="4 6"/></g><path d="M153 73h94l-18-8-12-27-17 7-17-7-11 27ZM164 83h72q-5 31-36 6-31 25-36-6Z" fill="#eeeaff"/>'
};
let current = 0;
function displayProject(delta){
  current = (current+delta+portfolio.projects.length)%portfolio.projects.length;
  const {title,summary,art} = portfolio.projects[current];
  one('#position').textContent = (current+1)+' / '+portfolio.projects.length;
  const frame = make('div','artwork');
  frame.innerHTML = '<svg class="art" aria-hidden="true" viewBox="0 0 400 160" preserveAspectRatio="xMidYMid slice">'+drawings[art]+'</svg>';
  one('#project').replaceChildren(make('h3','',title),make('p','',summary),frame);
}
one('#next').addEventListener('click',()=>displayProject(1));
one('#prev').addEventListener('click',()=>displayProject(-1));
displayProject(0);

all('dialog').forEach(dialog=>{
  dialog.querySelector('.close').addEventListener('click',()=>dialog.close());
  dialog.addEventListener('click',event=>{
    if(event.target!==dialog) return;
    const rect=dialog.getBoundingClientRect();
    if(event.clientX<rect.left || event.clientX>rect.right || event.clientY<rect.top || event.clientY>rect.bottom) dialog.close();
  });
});

