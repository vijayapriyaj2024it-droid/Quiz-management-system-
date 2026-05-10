(function(){
  const canvas=document.getElementById('bg');
  const ctx=canvas.getContext('2d');
  let W,H,particles=[],cols,drops;
  const COLORS=['#00f5ff','#ff00ff','#00ff88','#ff6600','#8800ff','#ffcc00'];

  function resize(){
    W=canvas.width=window.innerWidth;
    H=canvas.height=window.innerHeight;
    cols=Math.floor(W/18);
    drops=Array(cols).fill(1);
    particles=[];
    for(let i=0;i<80;i++) particles.push(mkP());
  }

  function mkP(){
    return{
      x:Math.random()*W,y:Math.random()*H,
      vx:(Math.random()-.5)*.6,vy:(Math.random()-.5)*.6,
      r:Math.random()*2+.5,
      col:COLORS[Math.floor(Math.random()*COLORS.length)],
      life:Math.random(),speed:Math.random()*.01+.003
    };
  }

  const stars=[];
  function initStars(){
    for(let i=0;i<6;i++) stars.push({
      x:Math.random()*W,y:Math.random()*H*.5,
      len:Math.random()*120+60,speed:Math.random()*4+3,
      col:COLORS[Math.floor(Math.random()*COLORS.length)],
      delay:Math.random()*6000,lastFire:-9999
    });
  }

  function draw(t){
    requestAnimationFrame(draw);
    ctx.clearRect(0,0,W,H);

    // Matrix rain
    ctx.font='13px Share Tech Mono';
    for(let i=0;i<cols;i++){
      const ch=String.fromCharCode(0x30A0+Math.random()*96);
      const x=i*18,y=drops[i]*18;
      const col=COLORS[i%COLORS.length];
      ctx.fillStyle=col+'22';
      ctx.fillText(ch,x,y);
      ctx.fillStyle=col+'99';
      ctx.fillText(ch,x,y);
      if(y>H&&Math.random()>.97) drops[i]=0;
      drops[i]+=(Math.random()>.7?1:0);
    }

    // Particles
    particles.forEach((p,idx)=>{
      p.x+=p.vx; p.y+=p.vy;
      p.life+=p.speed;
      if(p.x<0||p.x>W||p.y<0||p.y>H||p.life>1){particles[idx]=mkP();return;}
      const alpha=Math.sin(p.life*Math.PI);
      ctx.beginPath();
      ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
      ctx.fillStyle=p.col+Math.floor(alpha*200).toString(16).padStart(2,'0');
      ctx.fill();
      ctx.beginPath();
      ctx.arc(p.x,p.y,p.r*3,0,Math.PI*2);
      const g=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r*3);
      g.addColorStop(0,p.col+Math.floor(alpha*80).toString(16).padStart(2,'0'));
      g.addColorStop(1,'transparent');
      ctx.fillStyle=g;
      ctx.fill();
    });

    // Shooting stars
    stars.forEach(s=>{
      if(t-s.lastFire>s.delay+6000){
        s.x=Math.random()*W*.5;
        s.y=Math.random()*H*.3;
        s.lastFire=t;
      }
      const elapsed=t-s.lastFire;
      if(elapsed>s.delay&&elapsed<s.delay+1400){
        const prog=(elapsed-s.delay)/1400;
        const sx=s.x+prog*s.speed*80;
        const sy=s.y+prog*s.speed*80;
        const alpha=prog<.1?prog/.1:prog>.8?(1-prog)/.2:1;
        const grad=ctx.createLinearGradient(sx,sy,sx-s.len*.7,sy-s.len*.7);
        grad.addColorStop(0,s.col+Math.floor(alpha*255).toString(16).padStart(2,'0'));
        grad.addColorStop(1,'transparent');
        ctx.beginPath();
        ctx.moveTo(sx,sy);
        ctx.lineTo(sx-s.len*.7,sy-s.len*.7);
        ctx.strokeStyle=grad;
        ctx.lineWidth=2;
        ctx.stroke();
      }
    });
  }

  window.addEventListener('resize',resize);
  resize();
  initStars();
  requestAnimationFrame(draw);
})();
