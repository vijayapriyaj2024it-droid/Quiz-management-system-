const {useState,useEffect,useCallback,useRef}=React;

const QUESTIONS=[
  {q:"What does HTML stand for?",opts:["Hyper Text Markup Language","High Transfer Markup Language","Hyper Tool Multi Language","Home Text Markup Language"],ans:0},
  {q:"Which language is used for styling web pages?",opts:["JavaScript","Python","CSS","TypeScript"],ans:2},
  {q:"What does CPU stand for?",opts:["Central Process Unit","Central Processing Unit","Computer Processing Utility","Core Processing Unit"],ans:1},
  {q:"What is the binary equivalent of decimal 10?",opts:["1010","1100","1001","0110"],ans:0},
  {q:"Which protocol securely transfers data over the web?",opts:["FTP","HTTP","HTTPS","SMTP"],ans:2},
  {q:"What does RAM stand for?",opts:["Read Access Memory","Random Access Memory","Rapid Application Memory","Remote Array Module"],ans:1},
  {q:"Which of these is NOT an operating system?",opts:["Ubuntu","macOS","Django","Windows 11"],ans:2},
  {q:"What does SQL stand for?",opts:["Structured Query Language","Simple Query Logic","System Query Layer","Sequential Queue Language"],ans:0},
  {q:"What does API stand for?",opts:["Application Programming Interface","Automated Program Integration","Applied Process Interface","Application Protocol Input"],ans:0},
  {q:"Which data structure follows the LIFO principle?",opts:["Queue","Array","Stack","Linked List"],ans:2},
  {q:"What is the primary function of a firewall in networking?",opts:["Speed up internet","Monitor hardware","Block unauthorized access","Store data"],ans:2},
  {q:"Which company developed the Java programming language?",opts:["Microsoft","Sun Microsystems","Apple","IBM"],ans:1},
  {q:"What does URL stand for?",opts:["Universal Resource Locator","Uniform Resource Locator","Unified Record Link","Universal Record Layer"],ans:1},
  {q:"In cloud computing, what does SaaS stand for?",opts:["Software as a Service","System as a Server","Security as a Solution","Storage and a Service"],ans:0},
  {q:"Which sorting algorithm has the best average-case time complexity O(n log n)?",opts:["Bubble Sort","Insertion Sort","Merge Sort","Selection Sort"],ans:2},
];

const TIMER=20;
const MEDALS=["🥇","🥈","🥉"];
const COLORS=["#00f5ff","#ff00ff","#00ff88","#ff6600","#8800ff","#ffcc00"];

function loadBoard(){try{return JSON.parse(localStorage.getItem("rec_itquiz")||"[]")}catch{return[]}}
function saveBoard(b){try{localStorage.setItem("rec_itquiz",JSON.stringify(b))}catch{}}

function TimerRing({val,max}){
  const R=28,C=2*Math.PI*R;
  const pct=val/max;
  const col=val<=5?"#ff4466":val<=10?"#ffcc00":"#00f5ff";
  const dashoff=C*(1-pct);
  return(
    React.createElement('div',{style:{position:"relative",width:72,height:72,flexShrink:0}},
      React.createElement('svg',{width:72,height:72,className:"timer-ring"},
        React.createElement('circle',{className:"timer-track",cx:36,cy:36,r:R}),
        React.createElement('circle',{className:"timer-fill",cx:36,cy:36,r:R,
          stroke:col,strokeDasharray:C,strokeDashoffset:dashoff,
          style:{transition:"stroke-dashoffset .9s linear,stroke .3s",transformOrigin:"center",transform:"rotate(-90deg)"}})
      ),
      React.createElement('div',{style:{position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center"}},
        React.createElement('span',{style:{fontFamily:"'Orbitron'",fontSize:18,fontWeight:900,color:col,animation:val<=5?"blink .5s infinite":"none",lineHeight:1}},val),
        React.createElement('span',{style:{fontFamily:"'Share Tech Mono'",fontSize:8,color:"rgba(255,255,255,.3)",letterSpacing:1}},"SEC")
      )
    )
  );
}

function CollegeHeader(){
  return(
    React.createElement('div',{style:{textAlign:"center",marginBottom:4}},
      React.createElement('div',{style:{display:"flex",alignItems:"center",justifyContent:"center",gap:10,marginBottom:6}},
        React.createElement('div',{style:{position:"relative",width:44,height:44,flexShrink:0}},
          React.createElement('div',{style:{position:"absolute",inset:0,border:"2px solid #00f5ff",borderRadius:"50%",animation:"rotate 4s linear infinite"}}),
          React.createElement('div',{style:{position:"absolute",inset:5,border:"2px solid #ff00ff",borderRadius:"50%",animation:"rotate 3s linear infinite reverse"}}),
          React.createElement('div',{style:{position:"absolute",inset:10,border:"1.5px solid #00ff88",borderRadius:"50%",animation:"rotate 2s linear infinite"}}),
          React.createElement('div',{style:{position:"absolute",inset:15,borderRadius:"50%",background:"radial-gradient(#00f5ff,#ff00ff)",opacity:.6}})
        ),
        React.createElement('div',{style:{textAlign:"left"}},
          React.createElement('div',{style:{fontFamily:"'Orbitron'",fontSize:"clamp(10px,2.5vw,13px)",fontWeight:700,
            background:"linear-gradient(90deg,#00f5ff,#ff00ff,#00ff88)",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",
            backgroundClip:"text",letterSpacing:1,lineHeight:1.2}},"RAJALAKSHMI ENGINEERING COLLEGE"),
          React.createElement('div',{style:{fontFamily:"'Share Tech Mono'",fontSize:"clamp(8px,2vw,10px)",color:"rgba(255,255,255,.3)",letterSpacing:2,marginTop:2}},"DEPARTMENT OF INFORMATION TECHNOLOGY")
        )
      ),
      React.createElement('div',{style:{height:1,background:"linear-gradient(90deg,transparent,#00f5ff,#ff00ff,#00ff88,transparent)",margin:"0 auto",maxWidth:500,marginTop:8,opacity:.6}})
    )
  );
}

function App(){
  const [screen,  setScreen]  = useState("home");
  const [name,    setName]    = useState("");
  const [current, setCurrent] = useState(0);
  const [selected,setSelected]= useState(null);
  const [answers, setAnswers] = useState([]);
  const [score,   setScore]   = useState(0);
  const [timer,   setTimer]   = useState(TIMER);
  const [animIn,  setAnimIn]  = useState(true);
  const [board,   setBoard]   = useState(loadBoard);

  useEffect(()=>{
    if(screen!=="quiz"||selected!==null)return;
    if(timer<=0){advance(-1,score,answers);return;}
    const t=setTimeout(()=>setTimer(v=>v-1),1000);
    return()=>clearTimeout(t);
  });

  const advance=useCallback((sel,curScore,curAns)=>{
    const ok=sel===QUESTIONS[current].ans;
    const ns=curScore+(ok?1:0);
    const na=[...curAns,sel];
    if(current<QUESTIONS.length-1){
      setAnimIn(false);
      setTimeout(()=>{setSelected(null);setCurrent(c=>c+1);setScore(ns);setAnswers(na);setTimer(TIMER);setAnimIn(true);},350);
    } else {
      setScore(ns);setAnswers(na);
      const entry={name,score:ns,time:new Date().toLocaleDateString("en-IN")};
      const updated=[...board,entry].sort((a,b)=>b.score-a.score);
      setBoard(updated);saveBoard(updated);
      setTimeout(()=>setScreen("result"),500);
    }
  },[current,board,name]);

  const pick=(i)=>{
    if(selected!==null)return;
    setSelected(i);
    setTimeout(()=>advance(i,score,answers),900);
  };

  const startQuiz=()=>{
    if(!name.trim())return;
    setCurrent(0);setScore(0);setAnswers([]);setSelected(null);setTimer(TIMER);setAnimIn(true);
    setScreen("quiz");
  };

  const clearBoard=()=>{
    if(!window.confirm("Clear all records?"))return;
    setBoard([]);localStorage.removeItem("rec_itquiz");
  };

  const pct=(current/QUESTIONS.length)*100;
  const wrap={minHeight:"100vh",padding:"clamp(16px,4vw,28px)",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center"};

  // HOME
  if(screen==="home") return(
    React.createElement('div',{className:"fade-up",style:wrap},
      React.createElement('div',{style:{width:"100%",maxWidth:520}},
        React.createElement(CollegeHeader),
        React.createElement('div',{style:{textAlign:"center",margin:"28px 0 24px"}},
          React.createElement('h1',{style:{fontFamily:"'Orbitron'",fontSize:"clamp(38px,10vw,72px)",fontWeight:900,lineHeight:1,
            background:"linear-gradient(135deg,#00f5ff,#ff00ff,#00ff88,#ff6600,#00f5ff)",
            backgroundSize:"300% auto",WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",
            backgroundClip:"text",animation:"shimText 3s linear infinite"}},"IT QUIZ"),
          React.createElement('p',{style:{fontFamily:"'Rajdhani'",fontSize:"clamp(13px,3.5vw,18px)",color:"rgba(255,255,255,.4)",
            letterSpacing:4,marginTop:6,fontWeight:600}},"CHALLENGE 2025"),
          React.createElement('div',{style:{display:"flex",gap:8,justifyContent:"center",flexWrap:"wrap",marginTop:14}},
            ["15 Questions","20 sec / Q","Live Ranking"].map((t,i)=>
              React.createElement('span',{key:t,className:"chip",style:{borderColor:`${COLORS[i]}44`,color:COLORS[i]}},t)
            )
          )
        ),
        React.createElement('div',{className:"glass glass-cyan",style:{padding:"clamp(20px,5vw,32px)"}},
          React.createElement('div',{style:{position:"absolute",top:0,left:"10%",right:"10%",height:1,background:"linear-gradient(90deg,transparent,#00f5ff,#ff00ff,transparent)"}}),
          React.createElement('label',{style:{fontFamily:"'Orbitron'",fontSize:10,letterSpacing:3,color:"rgba(0,245,255,.6)",display:"block",marginBottom:12}},"ENTER YOUR NAME"),
          React.createElement('input',{className:"cyber-input",placeholder:"student_name",value:name,
            onChange:e=>setName(e.target.value),onKeyDown:e=>e.key==="Enter"&&startQuiz()}),
          React.createElement('div',{style:{display:"flex",gap:10,marginTop:22,flexWrap:"wrap"}},
            React.createElement('button',{className:"btn",onClick:startQuiz,disabled:!name.trim()},"▶ Start Quiz"),
            React.createElement('button',{className:"btn",style:{color:"#00ff88"},onClick:()=>setScreen("dashboard")},"◈ Leaderboard")
          )
        ),
        React.createElement('div',{style:{textAlign:"center",marginTop:18,fontFamily:"'Share Tech Mono'",fontSize:10,
          color:"rgba(255,255,255,.15)",letterSpacing:2}},"TOPICS: OS · NETWORKING · DSA · DBMS · CLOUD · WEB DEV")
      )
    )
  );

  // QUIZ
  if(screen==="quiz") return(
    React.createElement('div',{style:{...wrap,justifyContent:"flex-start",paddingTop:"clamp(16px,4vw,28px)"}},
      React.createElement('div',{style:{width:"100%",maxWidth:640}},
        React.createElement('div',{style:{textAlign:"center",marginBottom:14}},
          React.createElement('span',{style:{fontFamily:"'Orbitron'",fontSize:9,letterSpacing:3,
            background:"linear-gradient(90deg,#00f5ff,#ff00ff)",WebkitBackgroundClip:"text",
            WebkitTextFillColor:"transparent",backgroundClip:"text"}},"RAJALAKSHMI ENGINEERING COLLEGE — IT QUIZ")
        ),
        React.createElement('div',{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:18,gap:8,flexWrap:"wrap"}},
          React.createElement('div',{className:"glass",style:{padding:"10px 16px",flex:1,minWidth:100}},
            React.createElement('div',{style:{fontFamily:"'Orbitron'",fontSize:8,letterSpacing:2,color:"rgba(0,245,255,.5)"}},"PLAYER"),
            React.createElement('div',{style:{fontFamily:"'Orbitron'",fontSize:13,fontWeight:700,
              background:"linear-gradient(90deg,#00f5ff,#ff00ff)",WebkitBackgroundClip:"text",
              WebkitTextFillColor:"transparent",backgroundClip:"text",overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}},name.toUpperCase())
          ),
          React.createElement('div',{className:"glass",style:{padding:"10px 16px",textAlign:"center"}},
            React.createElement('div',{style:{fontFamily:"'Orbitron'",fontSize:8,letterSpacing:2,color:"rgba(0,255,136,.5)"}},"SCORE"),
            React.createElement('div',{style:{fontFamily:"'Orbitron'",fontSize:20,fontWeight:900,color:"#00ff88"}},
              score,React.createElement('span',{style:{fontSize:11,opacity:.4}},`/${current}`)
            )
          ),
          React.createElement(TimerRing,{val:timer,max:TIMER})
        ),
        React.createElement('div',{style:{marginBottom:20}},
          React.createElement('div',{style:{display:"flex",justifyContent:"space-between",marginBottom:6}},
            React.createElement('span',{style:{fontFamily:"'Share Tech Mono'",fontSize:10,color:"rgba(255,255,255,.3)",letterSpacing:1}},`Q ${current+1} of ${QUESTIONS.length}`),
            React.createElement('span',{style:{fontFamily:"'Orbitron'",fontSize:9,color:"rgba(255,255,255,.3)"}},`${Math.round(pct)}%`)
          ),
          React.createElement('div',{style:{height:4,background:"rgba(255,255,255,.06)",borderRadius:2,overflow:"hidden"}},
            React.createElement('div',{style:{height:"100%",width:`${pct}%`,background:"linear-gradient(90deg,#00f5ff,#ff00ff,#00ff88)",transition:"width .4s ease",borderRadius:2}})
          ),
          React.createElement('div',{style:{display:"flex",gap:3,marginTop:6}},
            QUESTIONS.map((_,i)=>
              React.createElement('div',{key:i,className:"seg",style:{
                background:i<current?(answers[i]===QUESTIONS[i].ans?"#00ff88":"#ff4466"):i===current?`linear-gradient(90deg,${COLORS[i%COLORS.length]},${COLORS[(i+1)%COLORS.length]})`:"rgba(255,255,255,.08)"
              }})
            )
          )
        ),
        React.createElement('div',{key:current,className:animIn?"fade-up":""},
          React.createElement('div',{className:"glass glass-cyan",style:{padding:"clamp(18px,4vw,26px)",marginBottom:16}},
            React.createElement('div',{style:{display:"flex",alignItems:"flex-start",gap:12}},
              React.createElement('div',{style:{fontFamily:"'Orbitron'",fontWeight:900,fontSize:"clamp(20px,5vw,32px)",
                background:"linear-gradient(135deg,#00f5ff,#ff00ff)",WebkitBackgroundClip:"text",
                WebkitTextFillColor:"transparent",backgroundClip:"text",flexShrink:0,lineHeight:1}},
                String(current+1).padStart(2,"0")),
              React.createElement('p',{style:{fontFamily:"'Rajdhani'",fontSize:"clamp(15px,3.5vw,18px)",fontWeight:600,
                color:"rgba(220,235,255,.9)",lineHeight:1.6,paddingTop:4}},QUESTIONS[current].q)
            )
          ),
          React.createElement('div',{style:{display:"flex",flexDirection:"column",gap:10}},
            QUESTIONS[current].opts.map((opt,i)=>{
              let cls="opt";
              if(selected!==null){
                if(i===QUESTIONS[current].ans) cls+=" correct";
                else if(i===selected&&selected!==QUESTIONS[current].ans) cls+=" wrong";
              }
              return React.createElement('button',{key:i,className:cls,onClick:()=>pick(i),disabled:selected!==null},
                React.createElement('span',{style:{
                  background:`linear-gradient(135deg,${COLORS[i]},${COLORS[(i+1)%COLORS.length]})`,
                  WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text",
                  fontFamily:"'Orbitron'",fontSize:10,fontWeight:700,marginRight:12
                }},["A","B","C","D"][i]),
                opt
              );
            })
          )
        )
      )
    )
  );

  // RESULT
  if(screen==="result"){
    const gradeCol=score>=12?"#00ff88":score>=8?"#ffcc00":"#ff4466";
    const grade=score>=12?"⚡ Expert Level":score>=8?"◈ Intermediate":"▲ Keep Learning";
    const pctScore=Math.round((score/QUESTIONS.length)*100);
    return(
      React.createElement('div',{className:"fade-up",style:wrap},
        React.createElement('div',{style:{width:"100%",maxWidth:580,textAlign:"center"}},
          React.createElement(CollegeHeader),
          React.createElement('div',{style:{margin:"24px 0 20px"}},
            React.createElement('div',{style:{fontFamily:"'Share Tech Mono'",fontSize:10,letterSpacing:4,color:"rgba(255,255,255,.3)",marginBottom:10}},"QUIZ COMPLETE"),
            React.createElement('div',{style:{fontFamily:"'Orbitron'",fontSize:"clamp(80px,20vw,130px)",fontWeight:900,lineHeight:1,
              background:`radial-gradient(${gradeCol},${gradeCol}88)`,
              WebkitBackgroundClip:"text",WebkitTextFillColor:"transparent",backgroundClip:"text",
              animation:"float 2.5s ease infinite",filter:`drop-shadow(0 0 30px ${gradeCol}66)`}},score),
            React.createElement('div',{style:{fontFamily:"'Share Tech Mono'",fontSize:14,color:"rgba(255,255,255,.3)",marginTop:4}},`out of ${QUESTIONS.length} · ${pctScore}%`),
            React.createElement('div',{style:{margin:"14px auto",display:"inline-block",padding:"6px 20px",borderRadius:20,
              background:`linear-gradient(135deg,${gradeCol}22,${gradeCol}11)`,border:`1px solid ${gradeCol}44`,
              fontFamily:"'Orbitron'",fontSize:11,letterSpacing:2,color:gradeCol}},grade),
            React.createElement('div',{style:{fontFamily:"'Rajdhani'",fontSize:15,color:"rgba(255,255,255,.25)",marginTop:4,letterSpacing:2}},name.toUpperCase())
          ),
          React.createElement('div',{style:{maxHeight:220,overflowY:"auto",display:"flex",flexDirection:"column",gap:5,marginBottom:22}},
            QUESTIONS.map((q,i)=>
              React.createElement('div',{key:i,style:{display:"flex",alignItems:"center",gap:10,padding:"8px 12px",
                background:"rgba(255,255,255,.04)",borderRadius:8,borderLeft:`3px solid ${answers[i]===q.ans?"#00ff88":"#ff4466"}`}},
                React.createElement('span',{style:{fontFamily:"'Orbitron'",fontSize:9,color:"rgba(255,255,255,.25)",width:20,flexShrink:0}},`Q${i+1}`),
                React.createElement('span',{style:{fontFamily:"'Share Tech Mono'",fontSize:11,color:"rgba(255,255,255,.4)",flex:1,
                  overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",textAlign:"left"}},q.q),
                React.createElement('span',{style:{fontFamily:"'Share Tech Mono'",fontSize:11,flexShrink:0,
                  color:answers[i]===q.ans?"#00ff88":"#ff4466"}},answers[i]===q.ans?"✓":"✗")
              )
            )
          ),
          React.createElement('div',{style:{display:"flex",gap:10,justifyContent:"center",flexWrap:"wrap"}},
            React.createElement('button',{className:"btn",onClick:startQuiz},"↺ Retry"),
            React.createElement('button',{className:"btn",style:{color:"#00ff88"},onClick:()=>setScreen("dashboard")},"◈ Leaderboard"),
            React.createElement('button',{className:"btn",onClick:()=>setScreen("home")},"⌂ Home")
          )
        )
      )
    );
  }

  // DASHBOARD
  if(screen==="dashboard"){
    const avg=board.length?(board.reduce((s,x)=>s+x.score,0)/board.length).toFixed(1):0;
    return(
      React.createElement('div',{className:"fade-up",style:{...wrap,justifyContent:"flex-start",paddingTop:24}},
        React.createElement('div',{style:{width:"100%",maxWidth:700}},
          React.createElement(CollegeHeader),
          React.createElement('div',{style:{display:"flex",justifyContent:"space-between",alignItems:"center",margin:"20px 0 22px",flexWrap:"wrap",gap:12}},
            React.createElement('h1',{style:{fontFamily:"'Orbitron'",fontSize:"clamp(20px,6vw,36px)",fontWeight:900,
              background:"linear-gradient(90deg,#00f5ff,#ff00ff,#00ff88)",WebkitBackgroundClip:"text",
              WebkitTextFillColor:"transparent",backgroundClip:"text"}},"LEADERBOARD"),
            React.createElement('div',{style:{display:"flex",gap:8,flexWrap:"wrap"}},
              React.createElement('button',{className:"btn",style:{padding:"9px 16px",fontSize:10},onClick:()=>setScreen("home")},"⌂ Home"),
              board.length>0&&React.createElement('button',{className:"btn",style:{padding:"9px 16px",fontSize:10,color:"#ff4466"},onClick:clearBoard},"✕ Clear")
            )
          ),
          board.length>0&&React.createElement('div',{style:{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10,marginBottom:20}},
            [{label:"STUDENTS",val:board.length,col:"#00f5ff"},{label:"TOP SCORE",val:`${board[0].score}/15`,col:"#00ff88"},{label:"AVERAGE",val:`${avg}/15`,col:"#ffcc00"}]
              .map(({label,val,col})=>
                React.createElement('div',{key:label,className:"glass",style:{padding:"14px 10px",textAlign:"center",borderColor:`${col}33`}},
                  React.createElement('div',{style:{fontFamily:"'Orbitron'",fontSize:8,letterSpacing:2,color:`${col}88`,marginBottom:8}},label),
                  React.createElement('div',{style:{fontFamily:"'Orbitron'",fontSize:"clamp(16px,4.5vw,26px)",fontWeight:700,color:col}},val)
                )
              )
          ),
          board.length===0?
            React.createElement('div',{style:{textAlign:"center",padding:"60px 20px"}},
              React.createElement('div',{style:{fontFamily:"'Orbitron'",fontSize:42,
                background:"linear-gradient(135deg,#00f5ff22,#ff00ff22)",WebkitBackgroundClip:"text",
                WebkitTextFillColor:"transparent",backgroundClip:"text",marginBottom:14}},"◈"),
              React.createElement('div',{style:{fontFamily:"'Share Tech Mono'",fontSize:13,color:"rgba(255,255,255,.15)",letterSpacing:2}},"NO RECORDS YET"),
              React.createElement('button',{className:"btn",style:{marginTop:20},onClick:()=>setScreen("home")},"▶ Start Quiz")
            ):
            React.createElement('div',{className:"glass",style:{overflow:"hidden"}},
              React.createElement('div',{className:"lb-head"},
                ["#","Student Name","Score","Date"].map(h=>React.createElement('div',{key:h,style:{fontFamily:"'Orbitron'",fontSize:8,letterSpacing:2,color:"rgba(0,245,255,.4)"}},h))
              ),
              board.map((s,i)=>
                React.createElement('div',{key:i,className:`lb-row${i===0?" top":""}`},
                  React.createElement('div',{style:{fontFamily:"'Orbitron'",fontSize:14,fontWeight:700,
                    color:i<3?["#ffd700","#c0c0c0","#cd7f32"][i]:"rgba(255,255,255,.15)"}},i<3?MEDALS[i]:String(i+1).padStart(2,"0")),
                  React.createElement('div',{style:{fontFamily:"'Share Tech Mono'",fontSize:13,
                    background:i===0?"linear-gradient(90deg,#00ff88,#00f5ff)":undefined,
                    WebkitBackgroundClip:i===0?"text":undefined,WebkitTextFillColor:i===0?"transparent":undefined,
                    backgroundClip:i===0?"text":undefined,
                    color:i===0?undefined:"rgba(200,220,255,.75)",
                    overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}},s.name),
                  React.createElement('div',{style:{fontFamily:"'Orbitron'",fontSize:14,fontWeight:700,
                    color:s.score>=12?"#00ff88":s.score>=8?"#ffcc00":"#ff6688"}},
                    s.score,React.createElement('span',{style:{fontSize:9,opacity:.3}},"/15")),
                  React.createElement('div',{style:{fontFamily:"'Share Tech Mono'",fontSize:10,color:"rgba(255,255,255,.2)"}},s.time)
                )
              )
            ),
          React.createElement('div',{style:{height:28}})
        )
      )
    );
  }
  return null;
}

ReactDOM.createRoot(document.getElementById("root")).render(React.createElement(App));
