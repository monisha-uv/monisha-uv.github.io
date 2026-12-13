const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const tags=a=>a.split(',').map(t=>'<li>'+t+'</li>').join('');
const skills=[
['Programming','The language I build with.','Python'],
['AWS Cloud','Services for hosting, computing, networking and access.','EC2,S3,Lambda,API Gateway,VPC,IAM,ALB,Auto Scaling,CloudWatch'],
['DevOps','Automating builds, deployment and monitoring.','Jenkins,Docker,Kubernetes,Terraform,Ansible,Prometheus,Grafana,Shell scripting'],
['Databases','Relational and NoSQL data storage.','MySQL,Amazon RDS,DynamoDB'],
['Tools','What I use day to day.','VS Code,AWS CLI,PuTTY,MobaXterm,Git,GitHub'],
['Operating systems','Environments I work in.','Linux,Ubuntu,Windows'],
['Generative AI','An area I’m exploring now.','Currently learning']];
$('#tabs').innerHTML=skills.map(s=>'<button aria-pressed="false">'+s[0]+'</button>').join('');
const tabs=$$('#tabs button');
function pick(i){tabs.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));$('#st').textContent=skills[i][0];$('#sd').textContent=skills[i][1];$('#sl').innerHTML=tags(skills[i][2])}
tabs.forEach((b,i)=>b.onclick=()=>pick(i));pick(0);
const projects=[
['serverless','Serverless,AWS,Full stack','Serverless Full-Stack Employee Management System','A web-based system to add, view, update and delete employee records through a frontend hosted on Amazon S3, with REST APIs and IAM-based secure access.',[['Frontend','Amazon S3 hosting'],['API','API Gateway + Lambda'],['Data','DynamoDB']],'AWS S3,API Gateway,AWS Lambda,DynamoDB,IAM'],
['database','AWS,Backend,MySQL','CloudAttend: Student Attendance Portal','A portal to register students, capture attendance and manage records, built with Python Flask and REST APIs, hosted on EC2 with secure cloud access.',[['Application','Flask + REST APIs'],['Data','Amazon RDS (MySQL)'],['Security','VPC, Security Groups, IAM']],'Python,Flask,EC2,Amazon RDS,MySQL,VPC,IAM'],
['devops database','DevOps,Full stack,MySQL','Uber-Style Ride Booking Platform','A ride booking application with passenger login, driver management, ride booking and ride history, with automated build, deployment and monitoring.',[['CI/CD','Jenkins, Docker, Kubernetes'],['Infrastructure','Terraform'],['Monitoring','Prometheus + Grafana']],'EC2,Jenkins,Docker,Kubernetes,Terraform,Prometheus,Grafana,MySQL']];
$('#list').innerHTML=projects.map((p,i)=>'<article class="project" data-cat="'+p[0]+'"><span class="num">0'+(i+1)+'</span><div class="body"><div class="top"><ul class="tags">'+tags(p[1])+'</ul><a class="btn" href="https://github.com/monishauma24-create" target="_blank" rel="noopener">GitHub</a></div><h3>'+p[2]+'</h3><p>'+p[3]+'</p><div class="grid">'+p[4].map(f=>'<div class="card"><h4>'+f[0]+'</h4><p>'+f[1]+'</p></div>').join('')+'</div><ul class="tags">'+tags(p[5])+'</ul></div></article>').join('');
const filters=$$('.filters button');
filters.forEach(b=>b.onclick=()=>{filters.forEach(x=>x.setAttribute('aria-pressed',x===b));
$$('[data-cat]').forEach(c=>{c.hidden=b.dataset.f!=='all'&&!c.dataset.cat.split(' ').includes(b.dataset.f);c.classList.remove('reveal','seen','pop');void c.offsetWidth;c.classList.add('pop')})});
if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');io.unobserve(e.target)}}));
$$('.head,section .card,.project').forEach(el=>{el.classList.add('reveal');io.observe(el)})}
const links=$$('nav a');
function spy(){let cur='home';links.forEach(a=>{const el=$(a.hash);if(el.getBoundingClientRect().top<200)cur=el.id});links.forEach(a=>a.classList.toggle('on',a.hash==='#'+cur))}
addEventListener('scroll',spy,{passive:true});
function route(){const r=location.hash==='#resume';$('#main').hidden=r;$('#view').hidden=!r;
if(r)scrollTo(0,0);else{const el=location.hash&&document.getElementById(location.hash.slice(1));if(el)el.scrollIntoView();spy()}}
addEventListener('hashchange',route);route();
if(window.claude&&window.claude.use){const ready=window.claude.use('downloads');
$('#dl').onclick=async e=>{e.preventDefault();const msg=$('#msg');
try{const d=await ready;if(!d){msg.textContent='Download isn’t available in this view.';return}
await d.save({filename:'Monisha_V_Resume.pdf',data:new Blob([Uint8Array.from(atob($('#dl').getAttribute('href').split(',')[1]),c=>c.charCodeAt(0))],{type:'application/pdf'})})}
catch(err){msg.textContent='The resume wasn’t saved. Select Download PDF to try again.'}}}
