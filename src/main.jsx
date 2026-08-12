import React, {useState} from 'react';
import {createRoot} from 'react-dom/client';
import {ArrowUpRight, Mail, FileText, Sparkles, Mic2, BrainCircuit, Database, Cloud, ChevronDown} from 'lucide-react';
import './styles.css';

const projects = [
 {tag:'GEN AI · ENTERPRISE LEVEL · RAG', title:'Enterprise AI Agents for HR Automation', desc:'Multi-agent HR automation system with intent-based routing and specialized workflows for leave, payroll, reimbursement, etc.', tech:['Azure OpenAI','FastAPI','MSSQL','MongoDB','REST APIs','RAG'], flow:['User request','Frontend','Intent routing','FastAPI Backend','Intent Classification','Orchestration using FastAPI','Business/API layer','Database','Azure OpenAI','Natural Language Response','Response'], note:'Designed around modular agents and enterprise integrations.'},
 {tag:'SPEECH AI · REAL-TIME', title:'Banking Automated Call Centre', desc:'End-to-end conversational voice pipeline connecting speech, LLM reasoning, intent routing and real-time communication.', tech:['Azure Communication Services','Azure Speech','Azure OpenAI','WebSockets','MongoDB'], flow:['Customer voice','Azure Communication Services','IVR','Audio Streaming(WebSockets)','STT','AI Orchestration','Intent / LLM','Workflow','TTS','Azure Communication Services','Voice response'], note:'Built and integrated the real-time speech-to-AI-to-speech flow.'},
 {tag:'COPILOT · AUTOMATION', title:'HR Agents with Microsoft Copilot Studio', desc:'Enterprise HR conversational agents with multi-turn workflows, SharePoint knowledge and automated business processes using Power Automate.', tech:['Copilot Studio','SharePoint','Power Apps','Power Automate','SQL','REST APIs'], flow:['Employee','Microsoft Teams','Copilot Studio','Topic Detection','Power Automate','SQL / HR APIs','Approval / notification','Response'], note:'Connected conversational experiences to enterprise operations.'},
 {tag:'ML · COMPUTER VISION', title:'Satellite Image Object Detection', desc:'CNN-based object detection work developed during an international AI training program at RUDN University.', tech:['Python','CNN','Satellite imagery','QGIS','Computer Vision'], flow:['Satellite imagery','QGIS(Create Masks / Annotations)','Labeled Dataset','Train-Test Split','CNN Model Training','Validation','Testing','Object Detection Predictions'], note:'Applied deep learning to a real-world space-science dataset.'},
 {tag:'ML · RESEARCH', title:'Enhanced Diabetes Prediction', desc:'Supervised machine-learning research using preprocessing, feature selection and model evaluation on clinical and lifestyle data(PIMA Dataset).', tech:['Python','Supervised ML','Feature selection','Evaluation','EDA'], flow:['Clinical data collection','Cleaning Data','EDA','Feature selection','Splitting Dataset','Model Training','Evaluation'], note:'Research project focused on improving diabetes risk prediction.'},
 {tag:'TIME SERIES · ML', title:'Stock Market Forecasting using ARIMA', desc:'Time-series forecasting project using Python, Pandas and ARIMA with statistical error evaluation.', tech:['Python','Pandas','ARIMA(p,d,q)','Matplotlib','Sklearn'], flow:['Historical Stock Data','Data Cleaning','EDA','Time-Series Analysis','Mathematical Transformations','ARIMA Model','Training','Forecast','Error metrics','Visualization & Evaluation'], note:'Built a statistical forecasting workflow and visualized trends.'}
];

const skills = [
 ['Languages & Core',[ 'Python', 'C++', 'C', 'JavaScript', 'SQL', 'Data Structures & Algorithms','.NET', 'OOPs', 'DBMS', 'Operating Systems', 'R (basic)', 'Speech-to-Text (STT)', 'Text-to-Speech (TTS)', 'Power Automate' ]],
 ['Databases',['MSSQL','MongoDB','MySQL','SQLite','Pandas','NumPy','JSON']],
 ['ML & Research',['Supervised ML','CNN','Computer Vision','ARIMA','Feature Selection','Model Evaluation']],
 ['Backend',['Python','FastAPI','Flask','REST APIs','WebSockets','SQLAlchemy','JWT / RBAC']],
 ['Tools',['Flask', 'REST APIs', 'SQLAlchemy', 'WebSockets','FastAPI', 'JWT', 'RBAC', 'Selenium', 'BeautifulSoup', 'FAISS', 'JSON Data Handling', 'SharePoint']],
 ['Cloud & Tools',['Microsoft Azure','AWS','Google Cloud','Docker','Linux','Git','Microsoft Copilot Studio','Power Apps','Power Automate','Azure Communication Services','Azure Speech Services','Azure OpenAI Service','O365',]]
];

function App(){
 const [dark,setDark]=useState(true);
 const [open,setOpen]=useState(null);
 return <div className={dark?'app dark':'app'}>
  <nav className="nav">
   <a className="brand" href="#top">SN<span>.</span></a>
   <div className="navlinks"><a href="#work">Work</a><a href="#lab">AI Lab</a><a href="#research">Research</a><a href="#about">About</a></div>
   <div className="navright"><button onClick={()=>setDark(!dark)} className="theme">{dark?'☼':'☾'}</button><a className="contactbtn" href="mailto:sanskruti.nerkar@gmail.com">Let's talk <ArrowUpRight size={15}/></a></div>
  </nav>

  <main id="top">
   <section className="hero">
    <div className="eyebrow"><span className="dot"/> AVAILABLE FOR AI/ML · GENAI · SPEECH AI ROLES</div>
    <h1>Building AI systems<br/><em>at enterprise level.</em></h1>
    <p className="heroText">Computer Science Engineering graduate with hands-on experience in Gen AI, LLMs, AI agents and backend engineering.
Experienced in building enterprise AI and automation solutions using Azure OpenAI, FastAPI, REST APIs, MSSQL,
and cloud services. Skilled in designing scalable AI workflows, multi-agent systems, conversational applications, and secure
backend architectures.</p>
    <div className="heroBtns"><a href="#work" className="primary">Explore my work <ArrowUpRight size={17}/></a><a href="mailto:sanskruti.nerkar@gmail.com" className="secondary">Get in touch <Mail size={16}/></a></div>
  
   </section>



   <section id="work" className="section">
    <div className="sectionHead"><div><h2>Projects with <em>purpose.</em></h2></div><p>Each project combines AI reasoning with engineering around it.</p></div>
    <div className="projects">
     {projects.slice(0,3).map((p,i)=><ProjectCard key={i} p={p} i={i} open={open} setOpen={setOpen}/>)}
    </div>
   </section>


   <section className="section" id="research">
    <div className="sectionHead"><div><div className="kicker">MORE PROJECTS</div><h2>Research meets <em>engineering.</em></h2></div><p>ML work spanning computer vision, predictive modelling and time-series forecasting.</p></div>
    <div className="projects">
     {projects.slice(3).map((p,i)=><ProjectCard key={i} p={p} i={i+3} open={open} setOpen={setOpen}/>)}
    </div>
   </section>


   <section className="section skillsSection">
    <div className="kicker">TECHNICAL TOOLKIT</div><h2>Tools I use to <em>build.</em></h2>
    <div className="skills">{skills.map(([title,items],i)=><div className="skill" key={title}><div className="skillTitle">{[BrainCircuit,Mic2,Database,Cloud,Sparkles,FileText][i]&&React.createElement([BrainCircuit,Mic2,Database,Cloud,Sparkles,FileText][i],{size:18})}<span>{title}</span></div><div className="chips">{items.map(x=><span key={x}>{x}</span>)}</div></div>)}</div>
   </section>

   <section id="about me" className="about me section">
    <div className="aboutMain"><div className="kicker">ABOUT</div><h2>Curious and<br/><em>Builder by choice.</em></h2><p>I’m Sanskruti, a Computer Science Engineering graduate who enjoys building at the intersection of AI research and real-world software. My work spans Generative AI, LLM applications, RAG, AI agents, speech automation, machine learning, computer vision and backend engineering.</p><p>Across internships, academic work, research and independent projects, I have worked on systems that move from data and experimentation to APIs, orchestration, databases, cloud services and user-facing workflows. I have built enterprise automation and conversational AI solutions, real-time voice systems, computer-vision models and predictive ML pipelines — giving me an end-to-end perspective on how AI becomes a dependable product.</p><p>I’m especially interested in opportunities where I can keep learning, solve meaningful technical problems and contribute to AI systems that are useful beyond a demo.</p></div>
    <div className="timeline"><div><span>2025–26</span><b>Software Development Engineer Intern</b><small>Click2Cloud Inc.</small></div><div><span>2025</span><b>Artificial Intelligence in Space Science</b><small>RUDN University · Moscow</small></div><div><span>2024</span><b>Technical Intern</b><small>Tata Projects Pvt. Ltd.</small></div><div><span>2022–26</span><b>Bachelor of Technology in Computer Science</b><small>Symbiosis Institute of Technology, Nagpur</small></div></div>
   </section>

      <section className="researchHub section" id="papers">
    <div className="researchCard">
     <div className="researchVisual"><div className="researchOrb"><FileText size={28}/></div><span>RESEARCH ARCHIVE</span></div>
     <div className="researchCopy"><div className="kicker">PUBLICATIONS & RESEARCH</div><h2>Explore my <em>research.</em></h2><p>A collection of my research papers, academic work and technical studies across machine learning, computer vision, predictive modelling and time-series forecasting. I enjoy going beyond implementation — understanding the problem, experimenting with approaches, evaluating results and documenting what I learn.</p><a className="primary" href="https://drive.google.com/file/d/1mt4rQScMZaOwiW5I9n2t3WBbUSCXnwFR/view?usp=drive_link" target="_blank" rel="noreferrer">View research papers <ArrowUpRight size={17}/></a></div>
    </div>
   </section>


   <section className="proof">
    <div><span>01</span><b>Participated in multiple Hackathons</b><small>Participated in several hackathons, won 2nd place in two</small></div>
    <div><span>02</span><b>Rotary Club of Nagpur Vision</b><small>Founding Member; created educational content impacting 50,000+ children.</small></div>
    <div><span>03</span><b>40+ MUNs & debates</b><small>Communication and leadership</small></div>
    <div><span>04</span><b>Vice President</b><small>Coordinated teams, events, and strategic initiatives at SIT Nagpur.</small></div>
   </section>

   <section className="cta">
    <div className="kicker">LET'S BUILD</div><h2>Have an AI problem<br/><em>worth solving?</em></h2>
    <p>I'm open to entry-level AI/ML, GenAI, speech AI and applied AI opportunities.</p>
    <div className="heroBtns"><a href="mailto:sanskruti.nerkar@gmail.com" className="primary">Start a conversation <ArrowUpRight size={17}/></a><a href="https://www.linkedin.com/in/sanskruti-nerkar" target="_blank" className="secondary">LinkedIn <ArrowUpRight size={16}/></a></div>
   </section>
  </main>
  <footer><span>© 2026 Sanskruti Nerkar</span><span><a href="mailto:sanskruti.nerkar@gmail.com">Email</a> · <a href="https://github.com/" target="_blank">GitHub</a> · <a href="https://www.linkedin.com/in/sanskruti-nerkar" target="_blank">LinkedIn</a></span></footer>
 </div>
}
function ProjectCard({p,i,open,setOpen}){
 return <article className="projectCard">
  <div className="projectMeta"><span>{p.tag}</span><span>0{i+1}</span></div>
  <h3>{p.title}</h3><p>{p.desc}</p>
  <div className="chips">{p.tech.map(x=><span key={x}>{x}</span>)}</div>
  <button className="expand" onClick={()=>setOpen(open===i?null:i)}>{open===i?'Hide architecture':'View architecture'} <ChevronDown size={16} className={open===i?'up':''}/></button>
  {open===i&&<div className="miniArch"><div className="flow">{p.flow.map((x,j)=><React.Fragment key={x}><span>{x}</span>{j<p.flow.length-1&&<b>→</b>}</React.Fragment>)}</div><p>{p.note}</p></div>}
 </article>
}
createRoot(document.getElementById('root')).render(<App/>);
