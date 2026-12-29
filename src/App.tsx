// @ts-nocheck
import { useEffect, useMemo, useState } from 'react';
import { Link, Route, Switch, useLocation } from 'wouter';
import { Activity, Archive, ArrowDown, ArrowLeft, ArrowRight, BookOpen, Check, ChevronDown, CircleHelp, Clipboard, Clock3, Download, FileText, Filter, GitBranch, Globe2, Layers3, Lightbulb, Menu, MessageSquareText, Moon, MoreHorizontal, Pause, Play, Plus, RotateCcw, Search, Settings2, ShieldCheck, Sparkles, Sun, Users, Vote as VoteIcon, X, Trash2, Copy } from 'lucide-react';
import type { AgentProfile, DecisionOption, Meeting, MeetingStatus, Preferences, Stage, UserIntervention } from './lib/model';
import { castDemoVotes, makeReport, runStage } from './lib/engine';
import { initialState, loadState, saveState, type AppState } from './lib/persist';
import './index.css';

const labels = {
  en: { dashboard:'Overview', new:'New meeting', history:'History', committee:'Committee', settings:'Settings', hello:'A little more clarity, before you decide.', sub:'A thoughtful room for decisions that deserve more than one perspective.', create:'Start a decision room', recent:'Recent meetings', viewAll:'View all', samples:'A few rooms to explore', people:'Perspectives', active:'In progress', demo:'SIMULATED ROOM · LOCAL ONLY', demoCopy:'Committee voices are deterministic examples. No model or external service is used.', search:'Search meetings…', ask:'What decision are you facing?', question:'Decision question', title:'Meeting name', context:'Background and context', options:'Options on the table', objectives:'What matters most?', constraints:'Constraints to respect', budget:'Budget or resources', start:'Create meeting room', back:'Back', stages:['Prepare','Independent views','Cross-examination','Revise & vote','Synthesis'], intervention:'Intervene in the room', interventionPlaceholder:'Ask a question or redirect attention…', send:'Add intervention', advance:'Continue room', pause:'Pause room', resume:'Resume room', end:'End and synthesize', report:'Open decision report', committeeTitle:'Your committee', committeeSub:'Six distinct voting roles. The moderator keeps the room balanced and does not vote.', language:'Interface language', theme:'Appearance', mode:'Meeting mode', reset:'Reset all local data', resetConfirm:'Reset meetings and committee to the bundled examples?', light:'Light', dark:'Dark', guided:'Guided', focused:'Focused', enabled:'Active', role:'Role', principles:'Principles', prompt:'Perspective prompt', rounds:'Debate rounds', critic:'Include skeptic challenge', export:'Export', copy:'Copy summary', copied:'Copied to clipboard', completed:'Completed', preparing:'Preparing', running:'In progress', paused:'Paused', templates:'Start with a shape', standard:'Open decision', hiring:'Hiring choice', product:'Product direction', strategy:'Strategic bet', decisions:'Your decision rooms', all:'All', clear:'No matching meetings', reportTitle:'Decision record', limitations:'What this is—and is not', next:'Next steps', minority:'Minority view', risks:'Risks & uncertainty', votes:'Committee vote', summary:'The synthesis', questionLabel:'The question', done:'Room complete', owner:'You decide', empty:'No meetings yet. Start with a question that matters.' },
  'zh-CN': { dashboard:'概览', new:'新建会议', history:'会议记录', committee:'委员会', settings:'设置', hello:'做决定之前，多一点清晰。', sub:'为值得多角度思考的决定，开启一间审慎的讨论室。', create:'开启决策讨论室', recent:'最近会议', viewAll:'查看全部', samples:'探索示例讨论室', people:'观点视角', active:'进行中', demo:'模拟讨论室 · 仅限本地', demoCopy:'委员会观点为确定性示例。不调用模型或外部服务。', search:'搜索会议…', ask:'你正在面对什么决定？', question:'决策问题', title:'会议名称', context:'背景与情境', options:'可选方案', objectives:'最重要的目标', constraints:'需要遵守的限制', budget:'预算或资源', start:'创建会议室', back:'返回', stages:['准备','独立分析','交叉质询','修订与投票','综合意见'], intervention:'在会议中发言', interventionPlaceholder:'提出问题或调整讨论方向…', send:'添加发言', advance:'继续会议', pause:'暂停会议', resume:'恢复会议', end:'结束并综合', report:'查看决策报告', committeeTitle:'你的委员会', committeeSub:'六种不同的投票角色。主持人负责平衡讨论，不参与投票。', language:'界面语言', theme:'外观', mode:'会议模式', reset:'重置本地数据', resetConfirm:'将会议和委员会重置为捆绑示例？', light:'浅色', dark:'深色', guided:'引导式', focused:'专注式', enabled:'启用', role:'角色', principles:'原则', prompt:'视角提示', rounds:'辩论轮次', critic:'包含质疑者挑战', export:'导出', copy:'复制摘要', copied:'已复制到剪贴板', completed:'已完成', preparing:'准备中', running:'进行中', paused:'已暂停', templates:'从模板开始', standard:'开放式决策', hiring:'招聘选择', product:'产品方向', strategy:'战略选择', decisions:'你的决策讨论室', all:'全部', clear:'没有符合条件的会议', reportTitle:'决策记录', limitations:'说明与局限', next:'下一步', minority:'少数意见', risks:'风险与不确定性', votes:'委员会投票', summary:'综合意见', questionLabel:'决策问题', done:'讨论室已完成', owner:'由你决定', empty:'还没有会议。从一个重要的问题开始。' },
  'zh-TW': { dashboard:'總覽', new:'新增會議', history:'會議記錄', committee:'委員會', settings:'設定', hello:'做決定之前，多一點清晰。', sub:'為值得多角度思考的決定，開啟一間審慎的討論室。', create:'開啟決策討論室', recent:'最近會議', viewAll:'查看全部', samples:'探索範例討論室', people:'觀點視角', active:'進行中', done:'已記錄決策', demo:'模擬討論室 · 僅限本機', demoCopy:'委員會觀點為確定性範例。不呼叫模型或外部服務。', search:'搜尋會議…', ask:'你正在面對什麼決定？', question:'決策問題', title:'會議名稱', context:'背景與情境', options:'可選方案', objectives:'最重要的目標', constraints:'需要遵守的限制', budget:'預算或資源', start:'建立會議室', back:'返回', stages:['準備','獨立分析','交叉質詢','修訂與投票','綜合意見'], intervention:'在會議中發言', interventionPlaceholder:'提出問題或調整討論方向…', send:'新增發言', advance:'繼續會議', pause:'暫停會議', resume:'恢復會議', end:'結束並綜合', report:'查看決策報告', committeeTitle:'你的委員會', committeeSub:'六種不同的投票角色。主持人負責平衡討論，不參與投票。', language:'介面語言', theme:'外觀', mode:'會議模式', reset:'重設本機資料', resetConfirm:'將會議和委員會重設為內建範例？', light:'淺色', dark:'深色', guided:'引導式', focused:'專注式', enabled:'啟用', role:'角色', principles:'原則', prompt:'視角提示', rounds:'辯論輪次', critic:'包含質疑者挑戰', export:'匯出', copy:'複製摘要', copied:'已複製到剪貼簿', completed:'已完成', preparing:'準備中', running:'進行中', paused:'已暫停', templates:'從範本開始', standard:'開放式決策', hiring:'招募選擇', product:'產品方向', strategy:'策略選擇', decisions:'你的決策討論室', all:'全部', clear:'沒有符合條件的會議', reportTitle:'決策記錄', limitations:'說明與限制', next:'下一步', minority:'少數意見', risks:'風險與不確定性', votes:'委員會投票', summary:'綜合意見', questionLabel:'決策問題', done:'討論室已完成', owner:'由你決定', empty:'還沒有會議。從一個重要的問題開始。' },
};
const stages: Stage[] = ['preparation','analysis','cross-examination','revision-voting','synthesis'];
const templates: Record<string, { label:string; title:string; question:string; opts:string[]; objectives:string }> = {
  standard:{label:'Custom committee',title:'',question:'',opts:['Option A','Option B'],objectives:''},
  product:{label:'Product Development Committee',title:'A product direction',question:'Which product direction should we pursue next?',opts:['Option A','Option B','Run a small experiment'],objectives:'Customer value, learning, focus'},
  research:{label:'Research Review Committee',title:'A research strategy',question:'Should we prioritize prototype development or experimental validation?',opts:['Build a prototype','Validate experimentally','Run a small parallel test'],objectives:'Evidence quality, feasibility, learning'},
  career:{label:'Career Development Committee',title:'A career decision',question:'Which opportunity best supports the next stage of your career?',opts:['Choose opportunity A','Choose opportunity B','Wait and gather more information'],objectives:'Growth, stability, values fit'},
  startup:{label:'Startup Advisory Committee',title:'A startup decision',question:'Where should the startup focus its limited resources next?',opts:['Build the product','Validate demand','Extend runway'],objectives:'Runway, customer value, learning'},
  design:{label:'Design Review Committee',title:'A design direction',question:'Which design direction best serves the people using this product?',opts:['Direction A','Direction B','Test both with users'],objectives:'Clarity, accessibility, user trust'},
  personal:{label:'Personal Decision Committee',title:'A personal decision',question:'Which option best fits your priorities and constraints?',opts:['Option A','Option B','Delay the decision'],objectives:'Wellbeing, relationships, sustainability'},
};
const id = () => Math.random().toString(36).slice(2, 9);
const formatDate = (v:string) => new Intl.DateTimeFormat(undefined,{month:'short',day:'numeric',year:'numeric'}).format(new Date(v));

function App() {
  const [state, setState] = useState<AppState>(() => loadState());
  const [path, setPath] = useLocation();
  const [mobileNav, setMobileNav] = useState(false);
  const t = labels[state.preferences.language];
  useEffect(() => saveState(state), [state]);
  useEffect(() => { document.documentElement.classList.toggle('dark', state.preferences.theme === 'dark'); }, [state.preferences.theme]);
  const updatePrefs = (patch: Partial<Preferences>) => setState(s => ({...s,preferences:{...s.preferences,...patch}}));
  const updateMeeting = (updated: Meeting) => setState(s => ({...s,meetings:s.meetings.map(m => m.id === updated.id ? updated : m)}));
  const deleteMeeting = (meetingId: string) => setState(s => ({...s,meetings:s.meetings.filter(m => m.id !== meetingId)}));
  const duplicateMeeting = (meeting: Meeting) => {
    const duplicate: Meeting = { ...meeting, id: id(), title: `${meeting.title} (copy)`, status: 'preparing', createdAt: new Date().toISOString(), updatedAt: new Date().toISOString(), rounds: [], interventions: [], votes: [], report: undefined, committee: meeting.committee.map(a => ({ ...a })), options: meeting.options.map(o => ({ ...o, id: id() })) };
    setState(s => ({...s,meetings:[duplicate,...s.meetings]}));
    setPath(`/meeting/${duplicate.id}`);
  };
  const createMeeting = (data: Pick<Meeting,'title'|'question'|'background'|'options'|'objectives'|'constraints'|'budget'|'templateId'>) => {
    const templateRoles:Record<string,Record<string,string>>={
      research:{strategist:'Research Strategist',technical:'Methods & Technical Expert',business:'Research Analyst',customer:'Participant Advocate',risk:'Research Risk Analyst',critic:'Independent Reviewer'},
      career:{strategist:'Career Strategist',technical:'Skills & Feasibility Expert',business:'Compensation Analyst',customer:'Personal Values Advocate',risk:'Career Risk Analyst',critic:'Independent Critic'},
      startup:{strategist:'Product Strategist',technical:'Technical Expert',business:'Business Analyst',customer:'Customer Advocate',risk:'Runway & Risk Analyst',critic:'Independent Critic'},
      design:{strategist:'Design Strategist',technical:'Technical Expert',business:'Business Analyst',customer:'User Advocate',risk:'Accessibility & Risk Analyst',critic:'Independent Critic'},
      personal:{strategist:'Long-term Planner',technical:'Practicality Analyst',business:'Resource Analyst',customer:'Personal Values Advocate',risk:'Risk Analyst',critic:'Independent Critic'},
    };
    const meeting: Meeting = { ...data, id:id(), context:'', status:'preparing', createdAt:new Date().toISOString(), updatedAt:new Date().toISOString(), committee:state.committee.map(a=>({...a,role:templateRoles[data.templateId]?.[a.id]??a.role})), rounds:[], interventions:[], votes:[], simulationConfig:{debateRounds:state.preferences.rounds,criticEnabled:state.preferences.criticEnabled,mode:state.preferences.mode} };
    setState(s=>({...s,meetings:[meeting,...s.meetings]})); setPath(`/meeting/${meeting.id}`);
  };
  const updateAgent = (agent: AgentProfile) => setState(s=>({...s,committee:s.committee.map(a=>a.id===agent.id?agent:a)}));
  const nav = [
    {href:'/',label:t.dashboard,icon:Layers3},
    {href:'/new',label:t.new,icon:Plus},
    {href:'/history',label:t.history,icon:Archive},
    {href:'/committee',label:t.committee,icon:Users},
  ];
  return <div className="app-frame">
    <aside className={`sidebar ${mobileNav?'sidebar-open':''}`}>
      <Link href="/" className="brand" onClick={()=>setMobileNav(false)}><span className="brand-mark"><GitBranch size={17}/></span><span>decision<span className="brand-light">board</span><small>LOCAL DECISION ROOM</small></span></Link>
      <div className="side-caption">WORKSPACE</div>
      <nav>{nav.map(({href,label,icon:Icon})=><Link key={href} href={href} onClick={()=>setMobileNav(false)} className={`nav-item ${path===href?'nav-active':''}`}><Icon size={17}/><span>{label}</span>{href==='/history'&&<span className="nav-count">{state.meetings.length}</span>}</Link>)}</nav>
      <div className="side-lower">
        <div className="local-card"><span className="local-dot"/><span><b>Private by default</b><small>Saved on this device</small></span></div>
        <Link href="/settings" onClick={()=>setMobileNav(false)} className={`nav-item ${path==='/settings'?'nav-active':''}`}><Settings2 size={17}/><span>{t.settings}</span></Link>
        <div className="side-footer"><span className="profile-initial">D</span><span><b>Decision maker</b><small>V0.1 · browser storage</small></span><MoreHorizontal size={18}/></div>
      </div>
    </aside>
    <div className="main-frame">
      <header className="topbar"><button className="icon-button mobile-menu" aria-label="Open navigation" onClick={()=>setMobileNav(v=>!v)}><Menu size={18}/></button><div className="crumb">Workspace <span>/</span> <b>{nav.find(n=>n.href===path)?.label ?? (path.startsWith('/meeting')?'Meeting room':path.startsWith('/report')?'Decision report':t.new)}</b></div><div className="top-actions"><span className="sim-pill"><span/>DEMO ENGINE · LOCAL</span><button className="icon-button" title={state.preferences.theme==='light'?'Switch to dark':'Switch to light'} onClick={()=>updatePrefs({theme:state.preferences.theme==='light'?'dark':'light'})}>{state.preferences.theme==='light'?<Moon size={17}/>:<Sun size={17}/>}</button><Link href="/settings" className="top-avatar">D</Link></div></header>
      <main className="page-content">
        <Switch>
          <Route path="/"><Dashboard state={state} t={t} create={()=>setPath('/new')}/></Route>
          <Route path="/new"><NewMeeting t={t} onCreate={createMeeting}/></Route>
          <Route path="/history"><History meetings={state.meetings} t={t} onDelete={deleteMeeting} onDuplicate={duplicateMeeting}/></Route>
          <Route path="/committee"><Committee agents={state.committee} preferences={state.preferences} t={t} updateAgent={updateAgent} updatePrefs={updatePrefs} onAdd={()=>setState(s=>({...s,committee:[...s.committee.filter(a=>a.id!=='moderator'),{id:id(),name:'New member',role:'New perspective',principles:'',prompt:'',enabled:true,order:s.committee.filter(a=>a.id!=='moderator').length},...s.committee.filter(a=>a.id==='moderator')]}))} onDelete={agentId=>setState(s=>({...s,committee:s.committee.filter(a=>a.id!==agentId)}))}/></Route>
          <Route path="/settings"><Settings state={state} t={t} updatePrefs={updatePrefs} reset={()=>{if(window.confirm(t.resetConfirm)){const s=initialState();s.preferences={...s.preferences,language:state.preferences.language,theme:state.preferences.theme};setState(s);}}}/></Route>
          <Route path="/meeting/:id">{params=><MeetingRoom meeting={state.meetings.find(m=>m.id===params.id)} t={t} preferences={state.preferences} update={updateMeeting}/>}</Route>
          <Route path="/report/:id">{params=><Report meeting={state.meetings.find(m=>m.id===params.id)} t={t}/>}</Route>
          <Route><NotFound/></Route>
        </Switch>
      </main>
    </div>
    {mobileNav&&<button className="scrim" aria-label="Close navigation" onClick={()=>setMobileNav(false)}/>}
  </div>;
}

function PageHead({eyebrow,title,copy,action}:{eyebrow?:string;title:string;copy?:string;action?:React.ReactNode}) {
  return <div className="page-head"><div>{eyebrow&&<div className="eyebrow">{eyebrow}</div>}<h1>{title}</h1>{copy&&<p>{copy}</p>}</div>{action}</div>;
}
function Button({children,onClick,variant='primary',icon,disabled=false,type='button'}:{children:React.ReactNode;onClick?:()=>void;variant?:'primary'|'secondary'|'quiet'|'danger';icon?:React.ReactNode;disabled?:boolean;type?:'button'|'submit'}) {
  return <button type={type} disabled={disabled} onClick={onClick} className={`button button-${variant}`}>{icon}{children}</button>;
}
function DemoNotice({t}:{t:typeof labels.en}) { return <div className="demo-notice"><span className="demo-seal"><ShieldCheck size={16}/></span><div><b>{t.demo}</b><p>{t.demoCopy} Live AI is not configured in this prototype.</p></div><span className="demo-lock">NO NETWORK</span></div>; }

function Dashboard({state,t,create}:{state:AppState;t:typeof labels.en;create:()=>void}) {
  const sorted=[...state.meetings].sort((a,b)=>b.updatedAt.localeCompare(a.updatedAt));
  const completed=state.meetings.filter(m=>m.status==='completed').length;
  return <div className="page-shell">
    <div className="hero-panel">
      <div className="hero-copy"><div className="eyebrow"><span className="eyebrow-line"/>A BETTER ROOM FOR HARD QUESTIONS</div><h1>{t.hello}</h1><p>{t.sub}</p><Button onClick={create} icon={<Plus size={16}/>}>{t.create}</Button><div className="hero-note"><span className="mini-check"><Check size={12}/></span> Perspectives, not prescriptions. The final call is always yours.</div></div>
      <div className="hero-art" aria-label="Decision room illustration"><div className="orb orb-a"/><div className="orb orb-b"/><div className="art-ring ring-one"/><div className="art-ring ring-two"/><div className="art-center"><GitBranch size={30}/></div><div className="art-node node-top"><Lightbulb size={16}/></div><div className="art-node node-left"><Users size={16}/></div><div className="art-node node-right"><VoteIcon size={16}/></div><div className="art-node node-bottom"><MessageSquareText size={16}/></div><div className="art-label">A considered decision<br/><small>starts with better questions</small></div></div>
      <div className="hero-index"><span>01</span><span>·</span><span>DECIDE WITH PERSPECTIVE</span></div>
    </div>
    <DemoNotice t={t}/>
    <div className="stats-row"><div className="stat"><span className="stat-icon"><MessageSquareText size={17}/></span><span><b>{state.meetings.length}</b><small>{t.decisions}</small></span><span className="stat-trail">ALL TIME</span></div><div className="stat"><span className="stat-icon amber"><Activity size={17}/></span><span><b>{state.meetings.filter(m=>m.status==='running'||m.status==='paused'||m.status==='preparing').length}</b><small>{t.active}</small></span><span className="stat-trail">ROOMS</span></div><div className="stat"><span className="stat-icon blue"><Check size={17}/></span><span><b>{completed}</b><small>{t.completed}</small></span><span className="stat-trail">RECORDED</span></div></div>
    <section className="section-block"><div className="section-head"><div><div className="eyebrow">YOUR WORKSPACE</div><h2>{t.recent}</h2></div><Link href="/history" className="text-link">{t.viewAll}<ArrowRight size={15}/></Link></div>
      {sorted.length? <div className="meeting-list">{sorted.slice(0,4).map(m=><MeetingRow meeting={m} t={t} key={m.id}/>)}</div>:<div className="empty-card"><div className="empty-glyph"><BookOpen size={22}/></div><b>{t.empty}</b><Button onClick={create} variant="secondary">{t.create}</Button></div>}
    </section>
    <section className="sample-section"><div className="sample-intro"><div className="eyebrow">A STARTING POINT</div><h2>{t.samples}</h2><p>Three completed, simulated rooms. See how a good disagreement can sharpen a decision.</p></div><div className="sample-grid">{state.meetings.filter(m=>m.id.startsWith('sample')).map((m,i)=><Link href={`/report/${m.id}`} key={m.id} className={`sample-card sample-${i+1}`}><span className="sample-number">0{i+1} / EXAMPLE</span><h3>{m.title}</h3><p>{m.question}</p><span className="sample-open">Open decision record <ArrowRight size={14}/></span></Link>)}</div></section>
    <footer className="page-foot"><span><ShieldCheck size={14}/> Local-first decision support</span><span>Simulated committee · Human decision owner</span></footer>
  </div>;
}

function StatusTag({status,t}:{status:MeetingStatus;t:typeof labels.en}) {
  const label=status==='completed'?t.completed:status==='paused'?t.paused:status==='running'?t.running:t.preparing;
  return <span className={`status-tag status-${status}`}><i/>{label}</span>;
}
function MeetingRow({meeting,t}:{meeting:Meeting;t:typeof labels.en}) {
  return <Link href={meeting.status==='completed'?`/report/${meeting.id}`:`/meeting/${meeting.id}`} className="meeting-row"><div className="meeting-symbol"><MessageSquareText size={17}/></div><div className="meeting-row-main"><b>{meeting.title}</b><p>{meeting.question}</p></div><StatusTag status={meeting.status} t={t}/><span className="meeting-date">{formatDate(meeting.updatedAt)}</span><ArrowRight size={15} className="row-arrow"/></Link>;
}

function NewMeeting({t,onCreate}:{t:typeof labels.en;onCreate:(d:Pick<Meeting,'title'|'question'|'background'|'options'|'objectives'|'constraints'|'budget'|'templateId'>)=>void}) {
  const [template,setTemplate]=useState('standard');
  const [title,setTitle]=useState('');
  const [question,setQuestion]=useState('');
  const [background,setBackground]=useState('');
  const [optionText,setOptionText]=useState('Option A\nOption B');
  const [objectives,setObjectives]=useState('');
  const [constraints,setConstraints]=useState('');
  const [budget,setBudget]=useState('');
  const fillTemplate=(key:string)=>{
    const p=templates[key];setTemplate(key);setTitle(p.title);setQuestion(p.question);
    setOptionText(p.opts.join('\n'));setObjectives(p.objectives);
  };
  const submit=(e:React.FormEvent)=>{
    e.preventDefault();
    const opts=optionText.split(/\r?\n/).map(x=>x.trim()).filter(Boolean).map((label,i)=>({id:`option-${i+1}`,label,description:''}));
    if(!title.trim()||!question.trim()||opts.length===1)return;
    onCreate({title:title.trim(),question:question.trim(),background,options:opts,objectives:objectives.split(',').map(x=>x.trim()).filter(Boolean),constraints:constraints.split(',').map(x=>x.trim()).filter(Boolean),budget,templateId:template});
  };
  return <div className="page-shell narrow-shell">
    <PageHead eyebrow="NEW DECISION ROOM" title={t.ask} copy="Bring the context you have. The committee will help you see the shape of the question—not decide for you."/>
    <div className="form-layout">
      <form className="decision-form" onSubmit={submit}>
        <div className="form-section">
          <div className="form-section-title"><span>01</span><div><b>Frame the decision</b><small>Start with a question, not a conclusion.</small></div></div>
          <label>{t.title}<input required value={title} onChange={e=>setTitle(e.target.value)} placeholder="e.g. Should we expand into a new market?"/></label>
          <label>{t.question}<textarea required rows={2} value={question} onChange={e=>setQuestion(e.target.value)} placeholder="What needs to be decided, by when?"/></label>
          <label>{t.context}<textarea rows={4} value={background} onChange={e=>setBackground(e.target.value)} placeholder="What would a thoughtful outsider need to know?"/></label>
        </div>
        <div className="form-section">
          <div className="form-section-title"><span>02</span><div><b>Make the choices visible</b><small>Two or more options give the room something to compare.</small></div></div>
          <label>{t.options}<textarea rows={4} value={optionText} onChange={e=>setOptionText(e.target.value)} placeholder={'Option A\nOption B'} /><small className="field-hint">One option per line · use two or more, or leave blank and let the demo committee propose starting options.</small></label>
          <label>{t.objectives}<input value={objectives} onChange={e=>setObjectives(e.target.value)} placeholder="Separated by commas"/></label>
          <label>{t.constraints}<input value={constraints} onChange={e=>setConstraints(e.target.value)} placeholder="Time, capacity, commitments…"/></label>
          <label>{t.budget}<input value={budget} onChange={e=>setBudget(e.target.value)} placeholder="Optional"/></label>
        </div>
        <div className="form-submit"><Link href="/" className="button button-quiet"><ArrowLeft size={15}/>{t.back}</Link><Button type="submit" icon={<ArrowRight size={16}/>}>{t.start}</Button></div>
      </form>
      <aside className="form-aside"><div className="eyebrow">{t.templates}</div>{Object.entries(templates).map(([key,item],i)=><button className={`template-card ${template===key?'template-selected':''}`} key={key} onClick={()=>fillTemplate(key)} type="button"><span className="template-index">{String(i+1).padStart(2,'0')}</span><span><b>{item.label}</b><small>{item.question||'Start with a clear decision question.'}</small></span>{template===key&&<Check size={15}/>}</button>)}<div className="aside-note"><ShieldCheck size={16}/><p><b>Private by default</b><br/>Your meeting stays in this browser. No account, network call, or model provider.</p></div></aside>
    </div>
  </div>;
}

function History({meetings,t,onDelete,onDuplicate}:{meetings:Meeting[];t:typeof labels.en;onDelete:(id:string)=>void;onDuplicate:(meeting:Meeting)=>void}) {
  const [query,setQuery]=useState('');const [filter,setFilter]=useState('all');
  const results=useMemo(()=>meetings.filter(m=>(filter==='all'||m.status===filter)&&(m.title+' '+m.question+' '+m.background).toLowerCase().includes(query.toLowerCase())).sort((a,b)=>b.updatedAt.localeCompare(a.updatedAt)),[meetings,filter,query]);
  return <div className="page-shell"><PageHead eyebrow="YOUR ARCHIVE" title={t.decisions} copy="Every room, question, and conclusion—kept on this device." action={<Link href="/new" className="button button-primary"><Plus size={16}/>{t.new}</Link>}/><div className="history-toolbar"><div className="search-field"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder={t.search}/>{query&&<button onClick={()=>setQuery('')} aria-label="Clear search"><X size={14}/></button>}</div><div className="filter-set"><Filter size={15}/>{['all','completed','running','paused','preparing'].map(k=><button key={k} className={filter===k?'filter-active':''} onClick={()=>setFilter(k)}>{k==='all'?t.all:k==='completed'?t.completed:k==='paused'?t.paused:k==='preparing'?t.preparing:t.running}</button>)}</div></div>{results.length?<div className="meeting-list history-list">{results.map(m=><div className="history-entry" key={m.id}><MeetingRow meeting={m} t={t}/><div className="history-entry-actions"><button title="Duplicate meeting configuration" aria-label={`Duplicate ${m.title}`} onClick={()=>onDuplicate(m)}><Copy size={15}/></button><button title="Delete meeting" aria-label={`Delete ${m.title}`} onClick={()=>{if(window.confirm(`Delete “${m.title}” and its local report? This cannot be undone.`))onDelete(m.id)}}><Trash2 size={15}/></button></div></div>)}</div>:<div className="empty-card"><div className="empty-glyph"><Search size={21}/></div><b>{t.clear}</b><p>Try another phrase or clear the status filter.</p><Button variant="secondary" onClick={()=>{setQuery('');setFilter('all')}}>Clear filters</Button></div>}</div>;
}

function Committee({agents,preferences,t,updateAgent,updatePrefs,onAdd,onDelete}:{agents:AgentProfile[];preferences:Preferences;t:typeof labels.en;updateAgent:(a:AgentProfile)=>void;updatePrefs:(p:Partial<Preferences>)=>void;onAdd:()=>void;onDelete:(id:string)=>void}) {
  const [expanded,setExpanded]=useState<string|null>(null);
  const move=(agent:AgentProfile,delta:number)=>{const members=agents.filter(a=>a.id!=='moderator').sort((a,b)=>a.order-b.order);const i=members.findIndex(a=>a.id===agent.id);const target=members[i+delta];if(!target)return;updateAgent({...agent,order:target.order});updateAgent({...target,order:agent.order});};
  const ordered=[...agents].sort((a,b)=>a.order-b.order);
  return <div className="page-shell">
    <PageHead eyebrow="ROOM DESIGN" title={t.committeeTitle} copy={t.committeeSub} action={<div className="committee-head-actions"><span className="count-chip">{agents.filter(a=>a.enabled&&a.id!=='moderator').length} voting · moderator does not vote</span><Button variant="secondary" onClick={onAdd} icon={<Plus size={15}/>}>Add member</Button></div>}/>
    <div className="committee-note"><Sparkles size={17}/><p><b>Seven voices, intentionally distinct.</b> The six named committee roles vote. The moderator facilitates and synthesizes, but does not vote. Every voice is a deterministic local simulation.</p></div>
    <div className="agent-list">{ordered.map((a,i)=><article key={a.id} className={`agent-card ${!a.enabled?'agent-disabled':''}`}>
      <div className={`agent-avatar agent-tone-${i%6}`}>{a.name.split(' ').map(x=>x[0]).join('')}</div>
      <div className="agent-main"><div className="agent-heading"><b>{a.name}</b><span className={a.id==='moderator'?'moderator-pill':'role-pill'}>{a.role}{a.id==='moderator'?' · non-voting':''}</span></div><p>{a.principles}</p>
        {expanded===a.id&&<div className="agent-edit"><label>Name<input value={a.name} onChange={e=>updateAgent({...a,name:e.target.value})}/></label><label>{t.role}<input value={a.role} onChange={e=>updateAgent({...a,role:e.target.value})}/></label><label>{t.principles}<textarea value={a.principles} onChange={e=>updateAgent({...a,principles:e.target.value})}/></label><label>{t.prompt}<textarea value={a.prompt} onChange={e=>updateAgent({...a,prompt:e.target.value})}/></label></div>}
      </div>
      <div className="agent-actions"><button className="small-icon" title="Move up" onClick={()=>move(a,-1)} disabled={i===0||a.id==='moderator'}><ArrowDown size={14} className="flip"/></button><button className="small-icon" title="Move down" onClick={()=>move(a,1)} disabled={i===ordered.length-1||a.id==='moderator'}><ArrowDown size={14}/></button><button className="text-button" onClick={()=>setExpanded(expanded===a.id?null:a.id)}>{expanded===a.id?'Done':'Edit'}</button><label className="switch" title="Toggle member"><input type="checkbox" checked={a.enabled} disabled={a.id==='moderator'} onChange={e=>updateAgent({...a,enabled:e.target.checked})}/><span/></label>{a.id!=='moderator'&&<button className="small-icon delete-member" title="Remove member" aria-label={`Remove ${a.name}`} onClick={()=>{if(window.confirm(`Remove ${a.name} from the default committee? Existing meetings keep their saved committee.`))onDelete(a.id)}}><Trash2 size={14}/></button>}</div>
    </article>)}</div>
    <div className="configuration-grid"><div className="config-card"><div className="eyebrow">DISCUSSION SHAPE</div><h3>{t.rounds}</h3><p>Independent analysis, then deliberate challenge and revision.</p><div className="round-options">{[1,2,3].map(n=><button className={preferences.rounds===n?'round-selected':''} key={n} onClick={()=>updatePrefs({rounds:n})}>{n}<small>{n===1?'brief':'rounds'}</small></button>)}</div></div><div className="config-card"><div className="eyebrow">QUALITY CHECK</div><h3>{t.critic}</h3><p>A dedicated skeptical pass surfaces assumptions before synthesis.</p><label className="switch switch-labeled"><span>{preferences.criticEnabled?'Included':'Not included'}</span><input type="checkbox" checked={preferences.criticEnabled} onChange={e=>updatePrefs({criticEnabled:e.target.checked})}/><i/></label></div></div></div>;
}

function Settings({state,t,updatePrefs,reset}:{state:AppState;t:typeof labels.en;updatePrefs:(p:Partial<Preferences>)=>void;reset:()=>void}) {
  const p=state.preferences;return <div className="page-shell"><PageHead eyebrow="PREFERENCES" title={t.settings} copy="Shape the room to fit how you think. Changes are saved on this device."/><div className="settings-layout"><section className="settings-card"><div className="settings-heading"><Globe2 size={17}/><div><b>{t.language}</b><small>Choose your interface language.</small></div></div><select value={p.language} onChange={e=>updatePrefs({language:e.target.value as Preferences['language']})}><option value="en">English</option><option value="zh-CN">简体中文</option><option value="zh-TW">繁體中文</option></select><div className="settings-divider"/><div className="settings-heading"><Sun size={17}/><div><b>{t.theme}</b><small>Choose a comfortable reading surface.</small></div></div><div className="segmented"><button className={p.theme==='light'?'segment-active':''} onClick={()=>updatePrefs({theme:'light'})}><Sun size={15}/>{t.light}</button><button className={p.theme==='dark'?'segment-active':''} onClick={()=>updatePrefs({theme:'dark'})}><Moon size={15}/>{t.dark}</button></div><div className="settings-divider"/><div className="settings-heading"><Layers3 size={17}/><div><b>{t.mode}</b><small>{p.mode==='guided'?'Step-by-step stages with clear transitions.':'A focused room with fewer prompts.'}</small></div></div><div className="segmented"><button className={p.mode==='guided'?'segment-active':''} onClick={()=>updatePrefs({mode:'guided'})}>{t.guided}</button><button className={p.mode==='focused'?'segment-active':''} onClick={()=>updatePrefs({mode:'focused'})}>{t.focused}</button></div></section><section className="settings-card data-card"><div className="data-icon"><Archive size={19}/></div><div className="eyebrow">LOCAL DATA</div><h3>Your rooms live here.</h3><p>DecisionBoard stores meetings, reports, and preferences in this browser's local storage. Nothing is sent to a server.</p><div className="data-count"><span>{state.meetings.length} meeting records</span><span>{state.committee.length} committee profiles</span></div><Button variant="danger" icon={<RotateCcw size={15}/>} onClick={reset}>{t.reset}</Button></section></div><DemoNotice t={t}/></div>;
}

function MeetingRoom({meeting,t,preferences,update}:{meeting?:Meeting;t:typeof labels.en;preferences:Preferences;update:(m:Meeting)=>void}) {
  const [intervention,setIntervention]=useState('');const [target,setTarget]=useState('all');const [newOption,setNewOption]=useState('');
  if(!meeting)return <NotFound/>;
  const currentStage=meeting.rounds.length?meeting.rounds[meeting.rounds.length-1].stage:'preparation';
  const index=meeting.status==='completed'?4:Math.max(0,stages.indexOf(currentStage));
  const done=meeting.status==='completed';
  const advance=()=>{
    if(meeting.status==='paused')return;
    let activeMeeting=meeting;
    const stage=meeting.rounds.length?stages[Math.min(index+1,4)]:'preparation';
    if(stage==='preparation'&&!meeting.options.length)activeMeeting={...meeting,options:[
      {id:'option-generated-1',label:'Take a limited, reversible first step',description:'Learn before making a larger commitment.'},
      {id:'option-generated-2',label:'Wait and gather more evidence',description:'Reduce uncertainty before choosing a direction.'},
      {id:'option-generated-3',label:'Choose a different path',description:'Preserve capacity for another approach.'},
    ]};
    const generated=stage==='analysis'?Array.from({length:activeMeeting.simulationConfig?.debateRounds??preferences.rounds},(_,i)=>runStage(activeMeeting,stage,i)):[runStage(activeMeeting,stage)];
    const rounds=[...activeMeeting.rounds,...generated];
    const votes=stage==='revision-voting'?castDemoVotes(activeMeeting):activeMeeting.votes;
    const report=stage==='synthesis'?makeReport(activeMeeting.title,activeMeeting.options,activeMeeting.votes.length?activeMeeting.votes:castDemoVotes(activeMeeting),activeMeeting.question):activeMeeting.report;
    const completed=stage==='synthesis';
    update({...activeMeeting,rounds,votes,report,status:completed?'completed':'running',updatedAt:new Date().toISOString()});
  };
  const finishNow=()=>{
    const activeMeeting=meeting.options.length?meeting:{...meeting,options:[
      {id:'option-generated-1',label:'Take a limited, reversible first step',description:'Learn before making a larger commitment.'},
      {id:'option-generated-2',label:'Wait and gather more evidence',description:'Reduce uncertainty before choosing a direction.'},
      {id:'option-generated-3',label:'Choose a different path',description:'Preserve capacity for another approach.'},
    ]};
    const votes=activeMeeting.votes.length?activeMeeting.votes:castDemoVotes(activeMeeting);
    const synthesis=runStage(activeMeeting,'synthesis');
    update({...activeMeeting,rounds:[...activeMeeting.rounds,synthesis],votes,report:makeReport(activeMeeting.title,activeMeeting.options,votes,activeMeeting.question),status:'completed',updatedAt:new Date().toISOString()});
  };
  const changeStatus=(status:MeetingStatus)=>update({...meeting,status,updatedAt:new Date().toISOString()});
  const addIntervention=()=>{if(!intervention.trim())return;const item:UserIntervention={id:id(),content:intervention.trim(),targetAgentId:target==='all'?undefined:target,timestamp:new Date().toISOString()};update({...meeting,interventions:[...meeting.interventions,item],updatedAt:new Date().toISOString()});setIntervention('');};
  const addOption=()=>{if(!newOption.trim())return;const item={id:id(),label:newOption.trim(),description:'Added by the meeting owner.'};update({...meeting,options:[...meeting.options,item],updatedAt:new Date().toISOString()});setNewOption('');};
  return <div className="page-shell room-shell"><div className="room-back"><Link href="/history" className="back-link"><ArrowLeft size={15}/> {t.history}</Link><StatusTag status={meeting.status} t={t}/></div><div className="room-heading"><div><div className="eyebrow">DECISION ROOM · {meeting.id.startsWith('sample')?'EXAMPLE':'LOCAL'}</div><h1>{meeting.title}</h1><p>{meeting.question}</p></div><div className="room-top-buttons">{!done&&<Button variant="quiet" onClick={finishNow} icon={<Check size={15}/>} >End now</Button>}{!done&&meeting.status!=='paused'&&<Button variant="secondary" onClick={()=>changeStatus('paused')} icon={<Pause size={15}/>} >{t.pause}</Button>}{meeting.status==='paused'&&<Button variant="secondary" onClick={()=>changeStatus('running')} icon={<Play size={15}/>} >{t.resume}</Button>}{done&&<Link href={`/report/${meeting.id}`} className="button button-primary"><FileText size={15}/>{t.report}</Link>}</div></div>
    <div className="room-progress"><div className="progress-track">{stages.map((s,i)=><div className={`progress-step ${i<meeting.rounds.length?'step-done':''} ${i===index&&!done?'step-current':''} ${done?'step-done':''}`} key={s}><span>{i<meeting.rounds.length||done?<Check size={13}/>:`0${i+1}`}</span><b>{t.stages[i]}</b></div>)}</div><div className="progress-caption"><span>STAGE {done?'05':String(Math.min(index+1,5)).padStart(2,'0')} OF 05</span><span>{meeting.rounds.length} room {meeting.rounds.length===1?'round':'rounds'} completed</span></div></div>
    <div className="room-grid"><section className={`room-main ${meeting.simulationConfig?.mode==='focused'?'room-focused':''}`}><div className="room-section-head"><div><div className="eyebrow">THE ROOM</div><h2>{done?t.done:t.stages[index]}</h2></div>{!done&&<span className="demo-chip"><span/>SIMULATED · DETERMINISTIC</span>}</div>
       {meeting.rounds.length===0&&<div className="room-intro"><div className="intro-illustration"><GitBranch size={24}/></div><h3>Make space for independent thinking.</h3><p>Each role forms a view from its own principles before the group challenges assumptions. No voice is an oracle; this is a structured prompt for your own judgment.</p><div className="prep-summary"><b>Decision question</b><span>{meeting.question}</span>{meeting.options.map((o,i)=><span className="option-pill" key={o.id}><i>{String.fromCharCode(65+i)}</i>{o.label}</span>)}</div><Button disabled={meeting.status==='paused'} onClick={advance} icon={<Play size={15}/>}>Begin preparation</Button></div>}
      {meeting.rounds.map((round,i)=><div className="round-block" key={round.id}><div className="round-divider"><span>{t.stages[stages.indexOf(round.stage)]}</span><small>ROUND {String(i+1).padStart(2,'0')} · SIMULATED</small></div><div className="message-list">{round.messages.map(msg=><article className="agent-message" key={msg.id}><div className="message-avatar">{msg.agentName.split(' ').map(x=>x[0]).join('')}</div><div><div className="message-meta"><b>{msg.agentName}</b><span>{meeting.committee.find(a=>a.id===msg.agentId)?.role}</span><span className="demo-label">DEMO</span></div><p>{msg.content}</p>{msg.type==='vote'&&meeting.votes.find(v=>v.agentId===msg.agentId)&&<span className="stance-pill">{meeting.votes.find(v=>v.agentId===msg.agentId)?.stance} · {meeting.votes.find(v=>v.agentId===msg.agentId)?.confidence}% confidence</span>}</div></article>)}</div></div>)}
      {meeting.interventions.length>0&&<div className="interventions"><div className="eyebrow">YOUR INTERVENTIONS</div>{meeting.interventions.map(v=><div className="intervention-item" key={v.id}><MessageSquareText size={15}/><p>{v.content}</p><small>{v.targetAgentId?meeting.committee.find(a=>a.id===v.targetAgentId)?.name:'Whole room'}</small></div>)}</div>}
      {done&&<div className="complete-callout"><Check size={18}/><div><b>Discussion complete. The decision is still yours.</b><p>Review the synthesis, uncertainty, minority opinion, and next steps before making your call.</p></div><Link href={`/report/${meeting.id}`} className="text-link">{t.report}<ArrowRight size={15}/></Link></div>}
      {!done&&meeting.rounds.length>0&&<div className="room-footer-actions"><p>{meeting.status==='paused'?'Room paused. Resume when you are ready.':'Continue when you are ready; no stage runs on its own.'}</p><Button disabled={meeting.status==='paused'} onClick={advance} icon={<ArrowRight size={15}/>}>{index>=3?t.end:t.advance}</Button></div>}
     </section><aside className="room-aside"><div className="aside-panel"><div className="aside-panel-head"><span className="aside-icon"><Users size={16}/></span><div><b>In this room</b><small>{meeting.committee.filter(a=>a.enabled).length} active voices</small></div></div>{meeting.committee.filter(a=>a.enabled).sort((a,b)=>a.order-b.order).map((a,i)=><div className="room-member" key={a.id}><span className={`member-dot member-${i%6}`}>{a.name.split(' ').map(x=>x[0]).join('')}</span><span><b>{a.name}</b><small>{a.role}{a.id==='moderator'?' · no vote':''}</small></span>{meeting.votes.some(v=>v.agentId===a.id)&&<Check size={13} className="voted-check"/>}</div>)}</div>{meeting.votes.length>0&&<div className="aside-panel"><div className="eyebrow">LIVE VOTE</div>{meeting.options.map(o=><div className="live-vote-row" key={o.id}><span>{o.label}</span><b>{meeting.votes.filter(v=>v.selectedOptionId===o.id).length}</b></div>)}<div className="live-vote-row"><span>Abstain</span><b>{meeting.votes.filter(v=>v.stance==='abstain').length}</b></div></div>}<div className="aside-panel context-panel"><div className="eyebrow">DECISION BRIEF</div><p>{meeting.background||'No additional background provided.'}</p>{meeting.objectives.length>0&&<><b>Objectives</b><div className="brief-chips">{meeting.objectives.map(x=><span key={x}>{x}</span>)}</div></>}{meeting.constraints.length>0&&<><b>Constraints</b><div className="brief-chips">{meeting.constraints.map(x=><span key={x}>{x}</span>)}</div></>}{!done&&<div className="add-option-form"><label htmlFor="new-option">Add an option</label><div><input id="new-option" value={newOption} onChange={e=>setNewOption(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'){e.preventDefault();addOption()}}} placeholder="A new path to consider"/><button disabled={!newOption.trim()} onClick={addOption} aria-label="Add option"><Plus size={15}/></button></div></div>}</div><div className="intervention-panel"><div className="eyebrow">{t.intervention}</div><p>Steer the conversation. Your note is saved with the meeting and passed to later stages.</p><select value={target} onChange={e=>setTarget(e.target.value)}><option value="all">Address whole room</option>{meeting.committee.filter(a=>a.enabled&&a.id!=='moderator').map(a=><option value={a.id} key={a.id}>{a.name} · {a.role}</option>)}</select><textarea value={intervention} onChange={e=>setIntervention(e.target.value)} placeholder={t.interventionPlaceholder} rows={3}/><Button disabled={!intervention.trim()||done} onClick={addIntervention} variant="secondary" icon={<MessageSquareText size={14}/>}>{t.send}</Button></div><div className="private-note"><ShieldCheck size={15}/><span>Private to this browser<br/><b>Local simulation · no network</b></span></div></aside></div></div>;
}

function Report({meeting,t}:{meeting?:Meeting;t:typeof labels.en}) {
  const [copied,setCopied]=useState(false);
  if(!meeting)return <NotFound/>;
  const report=meeting.report??makeReport(meeting.title,meeting.options,meeting.votes,meeting.question);
  const exportText=()=>[
    `# ${meeting.title}`,
    `## ${t.questionLabel}\n${meeting.question}`,
    `## ${t.summary}\n${report.summary}`,
    `## Key arguments\n${report.keyArguments.map(x=>'- '+x).join('\n')}`,
    `## Agreements\n${report.agreements.map(x=>'- '+x).join('\n')}`,
    `## Disagreements\n${report.disagreements.map(x=>'- '+x).join('\n')}`,
    `## ${t.votes}\n${report.votes.map(v=>`- ${meeting.committee.find(a=>a.id===v.agentId)?.name}: ${v.stance}, ${v.confidence}% — ${v.reason}`).join('\n')}`,
    `## ${t.minority}\n${report.minorityOpinions.map(x=>'- '+x).join('\n')}`,
    `## ${t.risks}\n${report.risks.map(x=>'- '+x).join('\n')}`,
    `## ${t.next}\n${report.nextSteps.map(x=>'- '+x).join('\n')}`,
    `## ${t.limitations}\n${report.limitations.map(x=>'- '+x).join('\n')}`,
  ].join('\n\n');
  const copy=async()=>{try{await navigator.clipboard.writeText(exportText());setCopied(true);setTimeout(()=>setCopied(false),1800);}catch{window.prompt('Copy this report:',exportText());}};
  const download=(kind:'md'|'json')=>{const content=kind==='json'?JSON.stringify({meeting,report,generationMode:'demo'},null,2):exportText();const blob=new Blob([content],{type:kind==='json'?'application/json':'text/markdown'});const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=`decisionboard-${meeting.id}.${kind}`;a.click();URL.revokeObjectURL(a.href);};
  const counts=meeting.options.map(o=>({option:o,votes:report.votes.filter(v=>v.selectedOptionId===o.id).length}));
  return <div className="page-shell report-shell"><div className="report-toolbar"><Link href={meeting.status==='completed'?`/meeting/${meeting.id}`:'/history'} className="back-link"><ArrowLeft size={15}/> {meeting.status==='completed'?'Back to room':t.history}</Link><div className="export-actions"><button className="button button-secondary" onClick={copy}><Clipboard size={14}/>{copied?t.copied:t.copy}</button><div className="export-dropdown"><button className="button button-secondary"><Download size={14}/>{t.export}<ChevronDown size={13}/></button><div className="export-menu"><button onClick={()=>download('md')}>Markdown (.md)</button><button onClick={()=>download('json')}>JSON data (.json)</button></div></div></div></div>
    <div className="report-cover"><div className="eyebrow">DECISIONBOARD · DECISION RECORD</div><h1>{meeting.title}</h1><p className="report-question">{meeting.question}</p><div className="report-meta"><span><Clock3 size={14}/>{formatDate(meeting.updatedAt)}</span><span><Users size={14}/>{meeting.committee.filter(a=>a.enabled&&a.id!=='moderator').length} voting perspectives</span><span className="report-demo"><span/>SIMULATED · LOCAL</span></div></div>
    <div className="report-columns"><div className="report-main"><section className="report-section summary-section"><div className="section-kicker"><span>01</span>{t.summary}</div><p className="summary-lead">{report.summary}</p><div className="ownership-callout"><span><Lightbulb size={17}/></span><p><b>{t.owner}</b><br/>This record surfaces perspectives. It does not make or automate your decision.</p></div></section><section className="report-section"><div className="section-kicker"><span>02</span>OPTIONS CONSIDERED</div><div className="report-options">{meeting.options.map((o,i)=><div className="report-option" key={o.id}><span className="option-letter">{String.fromCharCode(65+i)}</span><div><b>{o.label}</b>{o.description&&<p>{o.description}</p>}</div><span className="option-vote-count">{counts[i]?.votes??0}<small>votes</small></span></div>)}</div></section><section className="report-section"><div className="section-kicker"><span>03</span>WHAT THE ROOM SAW</div><div className="arguments-grid"><div><h3><span className="dot green"/>Areas of agreement</h3>{report.agreements.map(x=><p className="argument-line" key={x}>{x}</p>)}</div><div><h3><span className="dot amber"/>Points of tension</h3>{report.disagreements.map(x=><p className="argument-line" key={x}>{x}</p>)}</div></div><div className="key-arguments"><h3>Arguments worth keeping</h3>{report.keyArguments.map((x,i)=><div key={x}><span>0{i+1}</span><p>{x}</p></div>)}</div></section><section className="report-section"><div className="section-kicker"><span>04</span>{t.votes}</div><div className="vote-table">{report.votes.map(v=><div className="vote-row" key={v.agentId}><span className="vote-agent">{meeting.committee.find(a=>a.id===v.agentId)?.name??v.agentId}<small>{meeting.committee.find(a=>a.id===v.agentId)?.role}</small></span><span className={`stance stance-${v.stance}`}>{v.stance}</span><span className="vote-target">{meeting.options.find(o=>o.id===v.selectedOptionId)?.label??'No option selected'}</span><div className="confidence"><span>{v.confidence}%</span><i><b style={{width:`${v.confidence}%`}}/></i></div></div>)}</div><p className="table-footnote">The moderator facilitates and does not vote. Abstentions are preserved.</p></section></div>
      <aside className="report-sidebar"><section className="report-aside-card minority-card"><div className="aside-card-title"><span className="aside-icon amber"><MessageSquareText size={15}/></span><div><div className="eyebrow">{t.minority}</div><b>Keep the dissent in view.</b></div></div>{report.minorityOpinions.map(x=><p className="minority-line" key={x}>{x}</p>)}</section><section className="report-aside-card uncertainty-card"><div className="section-kicker"><span>!</span>{t.risks}</div>{report.risks.map(x=><p className="list-line" key={x}>{x}</p>)}</section><section className="report-aside-card"><div className="section-kicker"><span>→</span>{t.next}</div>{report.nextSteps.map((x,i)=><div className="next-step" key={x}><span>{String(i+1).padStart(2,'0')}</span>{x}</div>)}</section><section className="report-aside-card missing-card"><div className="section-kicker"><span>?</span>Evidence still missing</div>{report.missingEvidence.map(x=><p className="list-line" key={x}>{x}</p>)}</section></aside></div>
    <div className="limitations"><div className="limit-icon"><CircleHelp size={17}/></div><div><div className="eyebrow">{t.limitations}</div>{report.limitations.map(x=><p key={x}>{x}</p>)}</div><span className="always-demo">GENERATION MODE: DEMO</span></div><div className="report-end"><span>DecisionBoard V0.1</span><span>Perspective is not certainty. You remain the decision-maker.</span><Link href="/new" className="text-link">Start another room <ArrowRight size={14}/></Link></div></div>;
}

function NotFound(){return <div className="not-found"><div className="eyebrow">404 · ROOM NOT FOUND</div><h1>This path is quiet.</h1><p>The meeting may have been removed or the link may be incomplete.</p><Link href="/" className="button button-primary"><ArrowLeft size={15}/>Return to overview</Link></div>}

export default App;
