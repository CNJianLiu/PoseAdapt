'use strict';
const demos={
 apple:{title:'Apple Placement',description:'Reach the apple, establish a grasp, and place it into the target container.',tag:'Grasp + placement',count:19},
 pour:{title:'Pour Water in Mug',description:'Orient the bottle. Align with the mug. Turn geometric guidance into a coordinated pour.',tag:'Orientation + transfer',count:17},
 duck:{title:'Duck Docking',description:'Bring the duck into alignment with its docking target through a pose-guided approach.',tag:'Target-relative alignment',count:10},
 flower:{title:'Water Flower',description:'Coordinate grasping, transport, and controlled pouring to water the flower.',tag:'Tool use + pouring',count:15},
 peg:{title:'Peg-in-Hole Assembly',description:'Align and insert a peg. PoseAdapt records 4 successes in 20 trials, its lowest count among the five real-world tasks.',tag:'Precision insertion',count:4}
};
const video=document.getElementById('main-video');
const reducedMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
if(reducedMotion.matches){video.autoplay=false;video.pause();}
document.querySelectorAll('.demo-choice').forEach(button=>button.addEventListener('click',()=>{
 const key=button.dataset.demo,d=demos[key];
 if(button.getAttribute('aria-pressed')==='true')return;
 document.querySelectorAll('.demo-choice').forEach(b=>{b.classList.toggle('active',b===button);b.setAttribute('aria-pressed',String(b===button));});
 video.pause();video.poster=key+'.jpg';video.src=key+'.mp4';video.setAttribute('aria-label',d.title+' real-world demonstration');video.load();
 document.getElementById('demo-title').textContent=d.title;
 document.getElementById('demo-description').textContent=d.description;
 document.getElementById('task-tag').textContent=d.tag;
 document.getElementById('demo-count').innerHTML=d.count+'<span>/20</span>';
 document.getElementById('score-fill').style.width=d.count*5+'%';
 if(!reducedMotion.matches)video.play().catch(()=>{});
}));
const tasks=['Apple Placement','Pour Water in Mug','Duck Docking','Water Flower','Peg-in-Hole Assembly'];
const modes={baselines:{names:['Diffusion Policy','DP3','PoseAdapt'],data:[[10,6,2,5,0],[15,10,4,7,1],[19,17,10,15,4]],note:'Successful trials out of 20. All methods use 30 training demonstrations per task. Source: manuscript Table II.'},ablation:{names:['Without pose','Without TTA','PoseAdapt'],data:[[14,10,4,8,1],[18,15,8,12,4],[19,17,10,15,4]],note:'Successful trials out of 20. Pose conditioning and test-time adaptation contribute complementary gains. Source: manuscript Table III.'}};
function renderChart(mode){const m=modes[mode];document.getElementById('chart').innerHTML=tasks.map((task,i)=>`<div class="chart-group"><h3>${task}</h3>${m.data.map((row,j)=>`<div class="bar-line" aria-label="${m.names[j]}: ${row[i]} successful trials out of 20"><div class="bar-track"><div class="bar" style="width:${row[i]*5}%"></div></div><span class="bar-value">${row[i]}</span></div>`).join('')}</div>`).join('');document.getElementById('legend').innerHTML=m.names.map((name,i)=>`<span><i style="background:${['#c5ccd2','#8ba9bb','#148678'][i]}"></i>${name}</span>`).join('');document.getElementById('results-note').textContent=m.note;}
document.querySelectorAll('[data-mode]').forEach(button=>button.addEventListener('click',()=>{document.querySelectorAll('[data-mode]').forEach(b=>{b.classList.toggle('selected',b===button);b.setAttribute('aria-pressed',String(b===button));});renderChart(button.dataset.mode);}));
renderChart('baselines');
// Pause media when the page is hidden, while preserving a visitor's playback choice.
let resumeAfterVisibility=false;document.addEventListener('visibilitychange',()=>{if(document.hidden){resumeAfterVisibility=!video.paused;video.pause();}else if(resumeAfterVisibility&&!reducedMotion.matches){video.play().catch(()=>{});}});
