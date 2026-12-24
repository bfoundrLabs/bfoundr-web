/* bfoundr: interactions */
(function(){
  "use strict";
  var BF = window.BF || {};
  var $ = function(s,c){return (c||document).querySelector(s)};
  var $$ = function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var page = document.body.getAttribute("data-page") || "home";
  // data-root is "" on the home page and "../" on /about/, /work/ ... so links work on any host or sub-path
  var ROOT = document.body.getAttribute("data-root") || "";
  function U(p){ return /^https:/.test(p) ? p : (ROOT + (p || "")) || "./"; }

  /* ---------- svg helpers ---------- */
  var uid = 0;
  function mark(fill, cls){
    uid++; var id = "mc"+uid; fill = fill || "#FF6500";
    var ys=[0,20.9,41.8,62.7,83.6], bars="";
    ys.forEach(function(y){bars+='<rect class="bar" x="0" y="'+y+'" width="100" height="16.4" fill="'+fill+'"/>'});
    return '<svg class="mark '+(cls||"")+'" viewBox="0 0 100 100" aria-hidden="true"><defs><clipPath id="'+id+'"><circle cx="50" cy="50" r="50"/></clipPath></defs><g clip-path="url(#'+id+')">'+bars+'</g></svg>';
  }
  BF.mark = mark;
  var ARR = '<svg class="arr" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  BF.ARR = ARR;

  /* ---------- contact + social ---------- */
  var W3F_KEY = "a24d14e7-29dc-4a5a-8d04-c66bb789927d"; // Web3Forms public access key
  var LOCATION = "Welivitta, Colombo, Sri Lanka";
  var SOCIAL = [
    ["Facebook","https://www.facebook.com/share/19khcAoMS4/",'<path d="M13.5 21v-7.5H16l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21z"/>'],
    ["Instagram","https://www.instagram.com/bfoundr.labs",'<path d="M7.5 2.5h9a5 5 0 0 1 5 5v9a5 5 0 0 1-5 5h-9a5 5 0 0 1-5-5v-9a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v9a3 3 0 0 0 3 3h9a3 3 0 0 0 3-3v-9a3 3 0 0 0-3-3zM12 7.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM17.3 5.6a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2z"/>'],
    ["LinkedIn","https://www.linkedin.com/company/bfoundrlabs/",'<path d="M4 9h3.2v11H4zM5.6 3.5a1.8 1.8 0 1 1 0 3.6 1.8 1.8 0 0 1 0-3.6zM10 9h3.1v1.5c.5-.9 1.7-1.8 3.4-1.8 3.3 0 3.9 2.1 3.9 4.9V20h-3.2v-5.6c0-1.4 0-3.1-1.9-3.1s-2.2 1.5-2.2 3V20H10z"/>'],
    ["X","https://x.com/bfoundrLabs",'<path d="M17.6 3h3.1l-6.8 7.7 8 10.3h-6.2l-4.9-6.3L5.2 21H2.1l7.3-8.3L1.8 3h6.4l4.4 5.8zm-1.1 16.2h1.7L7.6 4.7H5.8z"/>'],
    ["TikTok","https://www.tiktok.com/@bfoundr",'<path d="M16.2 3c.4 2.4 1.9 4 4.3 4.2v3.3c-1.6 0-3-.5-4.3-1.3v6.4a5.6 5.6 0 1 1-5.6-5.6l.9.1v3.4a2.3 2.3 0 1 0 1.5 2.1V3z"/>']
  ];
  function socials(cls){
    return '<div class="socials '+(cls||"")+'">'+SOCIAL.map(function(s){return '<a href="'+s[1]+'" target="_blank" rel="noopener" aria-label="bfoundr on '+s[0]+'" title="'+s[0]+'"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">'+s[2]+'</svg></a>'}).join("")+'</div>';
  }
  BF.socials = socials;
  function w3f(data){
    data.access_key = W3F_KEY;
    return fetch("https://api.web3forms.com/submit",{method:"POST",headers:{"Content-Type":"application/json","Accept":"application/json"},body:JSON.stringify(data)})
      .then(function(r){return r.json()})
      .then(function(j){ if(!j || !j.success) throw new Error((j&&j.message)||"Send failed"); return j; });
  }

  function vis(type, theme, o){
    o = o || {}; var inner = "";
    switch(type){
      case "brand":
        var nm = o.name || "bfoundr", cut = nm.indexOf("o");
        var wm = cut>-1 ? nm.slice(0,cut)+'<i></i>'+nm.slice(cut+1) : nm;
        inner = '<div class="v-brand"><div class="wm">'+wm+'</div><div class="sw"><b style="background:#080808"></b><b style="background:#FF6500"></b><b style="background:#F2F2F2"></b><b style="background:#fff"></b></div><div class="cards"><b></b><b></b></div></div>'; break;
      case "web":
        inner = '<div class="v-web"><div class="bar"><i></i><i></i><i></i></div><div class="pg"><div class="nv"><b></b><span><i></i><i></i><i></i></span></div><div class="hl">'+(o.hd||'Ideas into <em>impact</em>.')+'</div><div class="ln"></div><div class="ln s"></div><div class="gr"><i></i><i></i></div></div></div>'; break;
      case "app":
        inner = '<div class="v-app"><div class="v-phone"><div class="sc"><div class="nt"></div><div class="bal"><small>'+(o.appSmall||"Balance")+'</small>'+(o.appBig||"Rs 248,500")+'</div><div class="crd"></div><div class="row"></div><div class="row"></div><div class="row"></div></div></div><div class="v-phone alt"><div class="sc"><div class="nt"></div><div class="crd"></div><div class="row"></div><div class="row"></div></div></div></div>'; break;
      case "dash":
        var bars=""; [40,62,48,75,58,88,70,95,80,100].forEach(function(h,i){bars+='<i style="height:'+h+'%;animation-delay:'+(i*.06)+'s"></i>'});
        inner = '<div class="v-dash"><div class="k o"><small>Growth</small><b>+128%</b></div><div class="k"><small>Orders</small><b>4,812</b></div><div class="k"><small>Markets</small><b>06</b></div><div class="ch">'+bars+'</div></div>'; break;
      case "poster":
        inner = '<div class="v-poster"><div class="pt-sun"></div><small>bfoundr · 2026</small><div class="pt-big" style="position:relative">'+(o.poster||"ideas<br>into<br>impact.")+'</div></div>'; break;
      case "growth":
        inner = '<div class="v-growth"><div class="top"><b>Reach</b><span>▲ Growing</span></div><svg viewBox="0 0 300 120"><defs><linearGradient id="gfill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FF6500" stop-opacity=".25"/><stop offset="1" stop-color="#FF6500" stop-opacity="0"/></linearGradient></defs><path class="a" d="M0 110 C40 100 60 95 90 80 S150 70 180 52 S240 30 300 8 L300 120 L0 120Z"/><path class="l" d="M0 110 C40 100 60 95 90 80 S150 70 180 52 S240 30 300 8"/></svg></div>'; break;
      case "code":
        inner = '<div class="v-code"><span class="c">// ideas into impact</span><br><span class="k">const</span> idea = <span class="s">"your vision"</span>;<br><span class="k">await</span> bfoundr.design(idea);<br><span class="k">await</span> bfoundr.build();<br>bfoundr.grow({ borders: <span class="k">false</span> });<span class="cur"></span></div>'; break;
      case "card":
        inner = '<div class="v-card"><div class="lc"><div class="lc-top"><b>onecard.</b><span>UK · LK</span></div><div class="lc-name">One card.<small>Every local shop.</small></div><div class="bc"></div><div class="lc-code">OC-BK3E-D2BT</div></div><div class="lc-chip"><b>+12 points</b><small>Free coffee unlocked</small></div></div>'; break;
      case "media":
        inner = '<div class="v-media"><i></i><i></i><i></i><i></i></div>'; break;
      case "shot":
        var dImg = U("assets/work/"+o.img+"-d.webp?v=20261220"), mImg = U("assets/work/"+o.img+"-m.webp?v=20261220");
        inner = '<div class="v-shot"><div class="v-browser"><div class="bar"><i></i><i></i><i></i><span>'+(o.urlLabel||"")+'</span></div>'+
          '<img src="'+dImg+'" alt="'+o.title+' website on desktop" width="1440" height="900" loading="lazy" decoding="async"></div>'+
          '<div class="v-phone2"><img src="'+mImg+'" alt="'+o.title+(o.mCap?' mobile app':' website on mobile')+'" width="600" height="1298" loading="lazy" decoding="async"></div></div>';
        return '<div class="vis vis-shot t-'+theme+'">'+inner+'</div>';
      case "art":
        inner = '<div class="art-vis"><div class="sun"></div><div class="big">'+(o.art||"b")+'</div></div>';
        return '<div class="vis t-'+theme+'" style="place-items:stretch">'+inner+'</div>';
    }
    return '<div class="vis t-'+theme+'"><div class="stripes"></div><div class="v-in">'+inner+'</div></div>';
  }
  BF.vis = vis;

  /* ---------- header / footer ---------- */
  var NAV = [["","Home","home"],["about/","About","about"],["services/","Services","services"],["work/","Work","work"],["https://gitsetgo.bfoundr.com/","<span class=\"gsg-name\">GitSetGo!<em class=\"gsg-27\">’27</em></span>","gitsetgo"],["contact/","Contact","contact"]];
  function ext(n){ return /^https:/.test(n[0]) ? ' target="_blank" rel="noopener"' : ""; } // GitSetGo is its own site: open it in a new tab
  function header(){
    var links = NAV.map(function(n){return '<a href="'+U(n[0])+'"'+ext(n)+(n[2]===page?' class="active" aria-current="page"':'')+'>'+n[1]+'</a>'}).join("");
    var mlinks = NAV.map(function(n,i){return '<li><a href="'+U(n[0])+'"'+ext(n)+'><small>0'+(i+1)+'</small>'+n[1]+'</a></li>'}).join("");
    $$("header.hdr,div.menu").forEach(function(x){x.remove()}); // swap the pre-rendered copy for the live one
    var h = document.createElement("header"); h.className="hdr";
    h.innerHTML = '<div class="wrap hdr-in"><a href="'+U("")+'" class="brand" aria-label="bfoundr home"><img src="'+U("assets/logo-900.webp")+'" alt="bfoundr" width="900" height="300"></a><nav class="nav" aria-label="Main">'+links+'</nav><a href="'+U("contact/")+'" class="btn cta">Share your idea</a><button class="burger" aria-label="Open menu" aria-expanded="false"><span></span><span></span></button></div>';
    document.body.prepend(h);
    var m = document.createElement("div"); m.className="menu"; m.setAttribute("aria-hidden","true");
    m.innerHTML = '<ul>'+mlinks+'</ul><div class="menu-foot"><div class="mf-row"><a href="tel:+94704551111">+94 70 455 1111</a><span>'+LOCATION+'</span><a href="https://bfoundr.com">bfoundr.com</a></div>'+socials()+'</div>';
    document.body.appendChild(m);
    var b = $(".burger",h);
    b.addEventListener("click",function(){
      var open = document.body.classList.toggle("menu-open");
      b.setAttribute("aria-expanded",open); b.setAttribute("aria-label",open?"Close menu":"Open menu"); m.setAttribute("aria-hidden",!open);
    });
    document.addEventListener("keydown",function(e){if(e.key==="Escape"&&document.body.classList.contains("menu-open")) b.click()});
  }
  function footer(){
    $$("footer.ftr").forEach(function(x){x.remove()});
    var f = document.createElement("footer"); f.className="ftr";
    f.innerHTML = '<div class="wrap"><div class="ftr-top"><div><img class="logo" src="'+U("assets/logo-900.webp")+'" alt="bfoundr" width="900" height="300"><div class="tagl">Be a Founder.<br>Build Beyond Borders.</div><p class="sm">A creative and digital technology company turning ideas into impact, from Welivitta, Colombo to the world.</p>'+socials()+'</div>'+
      '<div><h5>Explore</h5><ul>'+NAV.map(function(n){return '<li><a href="'+U(n[0])+'"'+ext(n)+'>'+n[1]+'</a></li>'}).join("")+'</ul></div>'+
      '<div><h5>Services</h5><ul>'+(BF.services||[]).map(function(s){return '<li><a href="'+U("services/")+'#'+s.id+'">'+s.title.split(" & ")[0].replace(" Development","").replace(" Solutions","")+'</a></li>'}).join("")+'</ul></div>'+
      '<div><h5>Say hello</h5><ul><li><a href="tel:+94704551111">+94 70 455 1111</a></li><li><a href="mailto:hello@bfoundr.com">hello@bfoundr.com</a></li><li><a href="https://bfoundr.com">bfoundr.com</a></li><li style="color:#9a9a9a">'+LOCATION+'</li></ul></div></div>'+
      '<div class="ftr-bot"><span>© '+new Date().getFullYear()+' bfoundr. Ideas into Impact.</span><span class="legal-links"><a href="'+U("privacy/")+'">Privacy Policy</a><a href="'+U("terms/")+'">Terms of Use</a><a href="'+U("cookies/")+'">Cookie Policy</a><button type="button" data-cookie-settings>Cookie settings</button></span><button class="to-top" aria-label="Back to top"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 19V5M6 11l6-6 6 6"/></svg></button></div></div><div class="ftr-word" aria-hidden="true">bfoundr</div>';
    document.body.appendChild(f);
    $(".to-top",f).addEventListener("click",function(){window.scrollTo({top:0,behavior:reduce?"auto":"smooth"})});
  }

  /* ---------- header scroll ---------- */
  function headerScroll(){
    var h = $(".hdr");
    function on(){ h.classList.toggle("scrolled", window.scrollY>40); }
    window.addEventListener("scroll",on,{passive:true}); on();
  }

  /* ---------- home ---------- */
  var SVC_ICON = {
    brand:'<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/>',
    web:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01"/>',
    app:'<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
    marketing:'<path d="M4 10v4l10 5V5L4 10zM14 9a4 4 0 0 1 0 6M7 14l1.5 5"/>',
    software:'<path d="M8 8l-4 4 4 4M16 8l4 4-4 4M13.5 5l-3 14"/>',
    content:'<rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3"/>',
    growth:'<path d="M4 19h16M6 15l4-4 3 3 6-7M15 7h4v4"/>'
  };
  function home(){
    var sv=$("[data-home-services]");
    if(sv && BF.services) sv.innerHTML = BF.services.map(function(s){
      return '<a href="'+U("services/")+'#'+s.id+'"><span class="ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">'+(SVC_ICON[s.id]||"")+'</svg></span><h3>'+s.title+'</h3><p>'+s.short+'</p></a>';
    }).join("") + '<a class="hm-svc-cta" href="'+U("contact/")+'"><h3>Not sure what you need?</h3><p>Tell us about your idea and we’ll suggest the right mix.</p><span class="link">Talk to us '+ARR+'</span></a>';
    var wg=$('[data-work="home"]');
    if(wg) renderWork(wg, BF.projects.slice(0,4));
  }


  /* ---------- hero globe: live wireframe that sways, with flowing arcs ---------- */
  function heroGlobe(){
    var box=$(".hx-globe"); if(!box) return;
    var img=$("img",box), cv=document.createElement("canvas"); cv.className="hx-canvas"; cv.setAttribute("aria-hidden","true");
    box.insertBefore(cv, img); img.style.display="none";
    var ctx=cv.getContext("2d"), W=1000, H=640, R=480, CX=500, CY=580;
    // icosphere, 3 subdivisions
    var t=(1+Math.sqrt(5))/2, V=[[-1,t,0],[1,t,0],[-1,-t,0],[1,-t,0],[0,-1,t],[0,1,t],[0,-1,-t],[0,1,-t],[t,0,-1],[t,0,1],[-t,0,-1],[-t,0,1]];
    var F=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]];
    var nrm=function(p){var l=Math.hypot(p[0],p[1],p[2]);return [p[0]/l,p[1]/l,p[2]/l]};
    V=V.map(nrm);
    for(var it=0;it<3;it++){var cache={},nf=[];var mid=function(a,b){var k=a<b?a+"_"+b:b+"_"+a;if(cache[k]===undefined){V.push(nrm([(V[a][0]+V[b][0])/2,(V[a][1]+V[b][1])/2,(V[a][2]+V[b][2])/2]));cache[k]=V.length-1}return cache[k]};
      F.forEach(function(f){var ab=mid(f[0],f[1]),bc=mid(f[1],f[2]),ca=mid(f[2],f[0]);nf.push([f[0],ab,ca],[f[1],bc,ab],[f[2],ca,bc],[ab,bc,ca])});F=nf}
    var E={},EL=[]; F.forEach(function(f){[[f[0],f[1]],[f[1],f[2]],[f[2],f[0]]].forEach(function(e){var k=Math.min(e[0],e[1])+"_"+Math.max(e[0],e[1]);if(!E[k]){E[k]=1;EL.push(e)}})});
    var TILT=-20*Math.PI/180, ROT=12*Math.PI/180;
    var geo=function(lat,lon){var la=lat*Math.PI/180,lo=(lon-62)*Math.PI/180;return [Math.cos(la)*Math.sin(lo),Math.sin(la),Math.cos(la)*Math.cos(lo)]};
    var places=[["colombo",geo(6.93,79.86)],["london",geo(51.5,-0.13)],["zurich",geo(47.37,8.54)],["dubai",geo(25.2,55.27)]];
    var labels={}; $$(".hx-pt",box).forEach(function(el){labels[el.getAttribute("data-place")]=el});
    function view(p,phi){
      var x=p[0],y=p[1],z=p[2],c=Math.cos(phi),s=Math.sin(phi);
      var x1=x*c+z*s, z1=-x*s+z*c;                       // sway
      var x2=x1*Math.cos(ROT)+z1*Math.sin(ROT), z2=-x1*Math.sin(ROT)+z1*Math.cos(ROT);
      var y3=y*Math.cos(TILT)-z2*Math.sin(TILT), z3=y*Math.sin(TILT)+z2*Math.cos(TILT);
      return [CX+x2*R, CY-y3*R, z3];
    }
    function arcPts(A,B,phi){var out=[],d=Math.acos(Math.max(-1,Math.min(1,A[0]*B[0]+A[1]*B[1]+A[2]*B[2])));for(var i=0;i<=48;i++){var u=i/48,p=nrm([A[0]*(1-u)+B[0]*u,A[1]*(1-u)+B[1]*u,A[2]*(1-u)+B[2]*u]),h=1+.12*d*Math.sin(Math.PI*u);out.push(view([p[0]*h,p[1]*h,p[2]*h],phi))}return out}
    var dpr=Math.min(2,window.devicePixelRatio||1);
    function size(){var w=box.clientWidth;cv.width=Math.round(w*dpr);cv.height=Math.round(w*H/W*dpr);ctx.setTransform(cv.width/W,0,0,cv.height/H,0,0)}
    size(); window.addEventListener("resize",size);
    var OP=[.05,.08,.12,.17,.23,.3];
    function draw(time){
      var sec=time/1000, phi=reduce?0:Math.sin(sec*2*Math.PI/26)*0.24;
      ctx.clearRect(0,0,W,H);
      ctx.save(); ctx.translate(CX,H); ctx.scale(1,300/520);
      var g=ctx.createRadialGradient(0,0,0,0,0,520); g.addColorStop(0,"rgba(255,101,0,.16)"); g.addColorStop(1,"rgba(255,101,0,0)");
      ctx.fillStyle=g; ctx.beginPath(); ctx.arc(0,0,520,0,Math.PI*2); ctx.fill(); ctx.restore();
      var P=V.map(function(v){return view(v,phi)}), B=[[],[],[],[],[],[]];
      EL.forEach(function(e){var a=P[e[0]],b=P[e[1]],z=(a[2]+b[2])/2;if(z<-.05||(a[1]>CY+60&&b[1]>CY+60))return;
        var l=Math.max(0,Math.min(5,Math.floor((z*.6+(CY-(a[1]+b[1])/2)/R*.6+.25)*5)));B[l].push(a,b)});
      ctx.lineWidth=1;
      B.forEach(function(list,i){if(!list.length)return;ctx.beginPath();for(var k=0;k<list.length;k+=2){ctx.moveTo(list[k][0],list[k][1]);ctx.lineTo(list[k+1][0],list[k+1][1])}ctx.strokeStyle="rgba(255,255,255,"+OP[i]+")";ctx.stroke()});
      ctx.beginPath();ctx.arc(CX,CY,R,0,Math.PI*2);ctx.strokeStyle="rgba(255,255,255,.35)";ctx.lineWidth=1.2;ctx.stroke();
      // arcs: dashes flow from Colombo outwards
      ctx.lineWidth=1.6;ctx.strokeStyle="#FF6500";ctx.setLineDash([5,6]);ctx.lineDashOffset=reduce?0:-sec*14;ctx.lineCap="round";
      [1,2,3].forEach(function(j){var pts=arcPts(places[0][1],places[j][1],phi);ctx.beginPath();pts.forEach(function(p,i){i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1])});ctx.stroke()});
      ctx.setLineDash([]);
      places.forEach(function(pl,i){
        var p=view(pl[1],phi), r=i?5:7;
        if(i===0 && !reduce){var k=(sec%2.4)/2.4;ctx.beginPath();ctx.arc(p[0],p[1],r+k*26,0,Math.PI*2);ctx.strokeStyle="rgba(255,101,0,"+(1-k)*.7+")";ctx.lineWidth=1.5;ctx.stroke()}
        ctx.beginPath();ctx.arc(p[0],p[1],r*2.6,0,Math.PI*2);ctx.fillStyle="rgba(255,101,0,.18)";ctx.fill();
        ctx.beginPath();ctx.arc(p[0],p[1],r,0,Math.PI*2);ctx.fillStyle=i?"#fff":"#FF6500";ctx.fill();
        var lb=labels[pl[0]]; if(lb){lb.style.left=(p[0]/W*100)+"%";lb.style.top=(p[1]/H*100)+"%"}
      });
    }
    if(reduce){draw(0);return}
    var on=true; if("IntersectionObserver" in window) new IntersectionObserver(function(en){on=en[0].isIntersecting}).observe(box);
    (function loop(ts){if(on)draw(ts);requestAnimationFrame(loop)})(performance.now());
  }

  /* ---------- scroll reveals: fade up once, short stagger ---------- */
  function reveals(){
    if(reduce || !("IntersectionObserver" in window)) return;
    var groups=".hm-svc,.work-grid,.hm-steps,.hm-values,.svc-cards,.stat-row,.hx-stats,.why-grid";
    var els=[];
    $$(groups).forEach(function(g){Array.prototype.forEach.call(g.children,function(c,i){c.style.setProperty("--d",((i%4)*.09)+"s");els.push(c)})});
    $$("main > section:not(.hx) .wrap > *, main > section:not(.hx) > .wrap").forEach(function(el){
      if(el.matches(groups) || el.querySelector(groups) || els.indexOf(el)>-1) return;
      if(el.closest(groups)) return;
      els.push(el);
    });
    // a wrap whose children are already animated shouldn't fade as a whole
    els=els.filter(function(el){return !els.some(function(o){return o!==el && el.contains(o)})});
    document.documentElement.classList.add("rv-on");
    var io=new IntersectionObserver(function(en){en.forEach(function(e){if(e.isIntersecting){e.target.classList.add("rv-in");io.unobserve(e.target);
      $$("[data-count-to]",e.target).forEach(countUp)}})},{rootMargin:"0px 0px -8% 0px",threshold:0});
    els.forEach(function(el){el.setAttribute("data-rv","");io.observe(el)});
  }
  function countUp(el){
    var to=+el.getAttribute("data-count-to"), t0=performance.now();
    (function tick(now){var p=Math.min(1,(now-t0)/1200),e=1-Math.pow(1-p,3);el.textContent=String(Math.round(to*e)).padStart(2,"0");if(p<1)requestAnimationFrame(tick)})(t0);
  }

  /* ---------- work ---------- */
  function cardHTML(p,i){
    return '<button class="card" data-id="'+p.id+'" data-cat="'+p.cat+'"><div class="media">'+vis(p.vis,p.theme,p)+'<span class="chip">'+p.cat+'</span></div><div class="meta"><div><h3>'+p.title+'</h3><p>'+p.sub+'</p></div><span class="yr">'+p.year+'</span></div></button>';
  }
  function renderWork(grid, list){
    grid.innerHTML = list.map(cardHTML).join("");
    $$(".card",grid).forEach(function(c){c.addEventListener("click",function(){openCase(c.dataset.id)})});
  }
  var modal;
  function ensureModal(cls){
    var m = document.createElement("div"); m.className="modal "+(cls||""); m.setAttribute("role","dialog"); m.setAttribute("aria-modal","true");
    m.innerHTML='<div class="modal-bg"></div><div class="modal-panel"><button class="modal-close" aria-label="Close"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M6 6l12 12M18 6L6 18"/></svg></button><div class="modal-content"></div></div>';
    document.body.appendChild(m);
    var close=function(){m.classList.remove("open");document.body.classList.remove("modal-lock");if(m._ret)m._ret.focus()};
    $(".modal-bg",m).addEventListener("click",close); $(".modal-close",m).addEventListener("click",close);
    document.addEventListener("keydown",function(e){if(e.key==="Escape"&&m.classList.contains("open"))close()});
    m.show=function(html){$(".modal-content",m).innerHTML=html;$(".modal-panel",m).scrollTop=0;m._ret=document.activeElement;m.classList.add("open");document.body.classList.add("modal-lock");setTimeout(function(){$(".modal-close",m).focus()},50)};
    return m;
  }
  // Case-study screenshots: a custom gallery (desktop pages + app screens) or the default desktop + mobile pair
  function galleryHTML(p){
    if(!p.img) return "";
    var browser=function(f,cap){return '<figure><div class="v-browser static"><div class="bar"><i></i><i></i><i></i><span>'+p.urlLabel+'</span></div><img src="'+U("assets/work/"+f+".webp?v=20261220")+'" alt="'+p.title+': '+cap+'" width="1440" height="900" loading="lazy"></div><figcaption>'+cap+'</figcaption></figure>'};
    var phone=function(f,cap){return '<figure><div class="v-phone2 static"><img src="'+U("assets/work/"+f+".webp?v=20261220")+'" alt="'+p.title+': '+cap+'" loading="lazy"></div><figcaption>'+cap+'</figcaption></figure>'};
    var g=p.gallery;
    if(!g) return '<div class="cs-gallery">'+browser(p.img+"-d","Desktop · "+p.urlLabel)+phone(p.img+"-m",p.mCap||"Mobile")+'</div><p class="cs-note">'+(p.shotNote||"Screenshots of the live site, November 2026.")+'</p>';
    var html='';
    if(g.apps&&g.apps.length) html+='<h4 class="g-title"><b>05</b>The apps</h4><div class="g-apps">'+g.apps.map(function(x){return phone(x[0],x[1])}).join("")+'</div>';
    if(g.pages&&g.pages.length) html+='<h4 class="g-title"><b>06</b>The website</h4><div class="g-pages">'+g.pages.map(function(x){return browser(x[0],x[1])}).join("")+'</div>';
    return html+(g.note?'<p class="cs-note">'+g.note+'</p>':'');
  }

  function openCase(id){
    if(!modal) modal = ensureModal();
    var ps=BF.projects, i=ps.findIndex(function(p){return p.id===id}), p=ps[i], nx=ps[(i+1)%ps.length];
    var sec=function(n,t,x){return '<div class="cs-sec"><h4><b>'+n+'</b>'+t+'</h4><p>'+x+'</p></div>'};
    modal.show('<div class="cs-hero">'+vis(p.vis,p.theme,p)+'</div><div class="cs-body"><div class="cs-top"><div><span class="eyebrow">'+p.cat+' · '+p.year+'</span><h2 class="h2" style="margin-top:18px">'+p.title+'</h2><p class="lead" style="margin-top:16px">'+p.sub+'</p></div><dl class="cs-info"><div><dt>Services</dt><dd>'+p.services+'</dd></div><div><dt>Sector</dt><dd>'+p.sector+'</dd></div><div><dt>Year</dt><dd>'+p.year+'</dd></div><div><dt>Live</dt><dd>'+(p.url?'<a class="cs-url" href="'+p.url+'" target="_blank" rel="noopener">'+p.urlLabel+' ↗</a>':"bfoundr, Welivitta")+'</dd></div></dl></div>'+
      sec("01","Challenge",p.challenge)+sec("02","Concept",p.concept)+sec("03","Execution",p.execution)+sec("04","Outcome",p.outcome)+
      '<div class="cs-metrics">'+p.metrics.map(function(m){return '<div><b>'+m[0]+'</b><span>'+m[1]+'</span></div>'}).join("")+'</div>'+
      galleryHTML(p)+
      '<div class="cs-nav"><span class="hero-actions"><a class="btn" href="'+U("contact/")+'">Start a similar project '+ARR+'</a>'+(p.url?'<a class="btn ghost" href="'+p.url+'" target="_blank" rel="noopener">Visit '+p.urlLabel+' ↗</a>':'')+'</span><button class="btn ghost" data-next="'+nx.id+'">Next: '+nx.title+' '+ARR+'</button></div></div>');
    $("[data-next]",modal).addEventListener("click",function(){openCase(this.dataset.next)});
  }
  function work(){
    var grid=$('[data-work="all"]'); if(!grid) return;
    renderWork(grid, BF.projects);
    var cats=["All"]; BF.projects.forEach(function(p){if(cats.indexOf(p.cat)<0)cats.push(p.cat)});
    var f=$(".filters");
    f.innerHTML=cats.map(function(c,i){var n=c==="All"?BF.projects.length:BF.projects.filter(function(p){return p.cat===c}).length;return '<button class="filter'+(i?"":" on")+'" data-f="'+c+'">'+c+'<sup>'+n+'</sup></button>'}).join("");
    $$(".filter",f).forEach(function(b){b.addEventListener("click",function(){
      $$(".filter",f).forEach(function(x){x.classList.remove("on")}); b.classList.add("on");
      $$(".card",grid).forEach(function(c){var show=b.dataset.f==="All"||c.dataset.cat===b.dataset.f;c.classList.toggle("hidden",!show);});
    })});
    var h=location.hash.slice(1); if(h && BF.projects.some(function(p){return p.id===h})) setTimeout(function(){openCase(h)},600);
  }

  /* ---------- services page ---------- */
  function services(){
    var box=$("[data-services]"); if(!box) return;
    box.innerHTML = BF.services.map(function(s){
      return '<section class="svc-block" id="'+s.id+'"><div class="hd"><div><span class="n">'+s.n+' / 07</span><h2 class="h2">'+s.title+'</h2></div><p class="muted">'+s.short+'</p></div>'+
      '<div class="vis-box">'+vis(s.vis,s.theme)+'</div>'+
      '<div class="svc-detail"><div><h4>What we offer</h4><ul>'+s.offers.map(function(o){return '<li>'+o+'</li>'}).join("")+'</ul></div><div><h4>The problem it solves</h4><p>'+s.problem+'</p></div><div><h4>How it helps your business</h4><p>'+s.helps+'</p></div><div><h4>What you can achieve</h4><p>'+s.achieve+'</p></div></div>'+
      '<div class="mt-s"><a class="link" href="'+U("contact/")+'">Discuss '+s.title.split(" ")[0].toLowerCase()+' project '+ARR+'</a></div></section>';
    }).join("");
    var side=$(".svc-side ol");
    side.innerHTML=BF.services.map(function(s){return '<li><a href="#'+s.id+'"><span>'+s.n+'</span>'+s.title.split(" & ")[0]+'</a></li>'}).join("");
    var links=$$("a",side), blocks=$$(".svc-block",box);
    var on=function(){var cur=blocks[0];blocks.forEach(function(b){if(b.getBoundingClientRect().top<innerHeight*.4)cur=b});links.forEach(function(l){l.classList.toggle("on",l.getAttribute("href")==="#"+cur.id)})};
    window.addEventListener("scroll",on,{passive:true}); on();
    var cards=$("[data-svc-cards]");
    if(cards) cards.innerHTML=BF.services.map(function(s,i){return '<a class="svc-card" href="#'+s.id+'"><div class="vb">'+vis(s.vis,s.theme)+'</div><div class="tx"><small>'+s.n+'</small><h3>'+s.title+'</h3><p>'+s.short+'</p><span class="link">Explore '+ARR+'</span></div></a>'}).join("");
  }

  /* ---------- newsletter (Web3Forms) ---------- */
  function news(){
    $$("[data-news]").forEach(function(fm){fm.addEventListener("submit",function(e){
      e.preventDefault();
      var inp=$("input[type=email]",fm), btn=$("button",fm), ok=fm.parentNode.querySelector(".nl-ok");
      if(!inp.value || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inp.value)){inp.focus();return}
      btn.disabled=true; btn.classList.add("loading");
      w3f({subject:"New newsletter subscriber: bfoundr.com", from_name:"bfoundr website", email:inp.value, message:"Please add "+inp.value+" to the bfoundr Insights newsletter."})
        .then(function(){ if(window.BFConsent) BFConsent.track("sign_up",{method:"newsletter"}); inp.value=""; inp.placeholder="Thank you, you’re on the list."; if(ok){ok.textContent="Thank you, you’re on the list.";ok.classList.add("on")} })
        .catch(function(){ if(ok){ok.textContent="Sorry, that didn’t go through. Please try again or email hello@bfoundr.com.";ok.classList.add("on")} else inp.placeholder="Couldn’t subscribe. Try again"; })
        .then(function(){ btn.disabled=false; btn.classList.remove("loading") });
    })});
  }

  /* ---------- contact ---------- */
  function contact(){
    var form=$("#enquiry"); if(!form) return;
    var steps=$$(".step",form), bars=$$(".prog i",form), cur=0, lbl=$(".steps-top small",form), err=$(".f-err",form);
    var pre=new URLSearchParams(location.search).get("service");
    if(pre){var ip=form.querySelector('input[value="'+pre+'"]'); if(ip) ip.checked=true}
    var show=function(i){cur=i;steps.forEach(function(s,k){s.classList.toggle("on",k===i)});bars.forEach(function(b,k){b.classList.toggle("on",k<=i)});lbl.textContent="Step 0"+(i+1)+" / 03";err.textContent="";$("[data-prev]",form).style.visibility=i?"visible":"hidden";$("[data-next]",form).innerHTML=(i===2?"Send enquiry ":"Continue ")+ARR};
    var valid=function(){
      if(cur===0 && !form.querySelector('input[name="service"]:checked')){err.textContent="Choose at least one area to continue.";return false}
      if(cur===2){
        var okAll=true;
        ["name","email","message"].forEach(function(n){var el=form.elements[n],w=el.closest(".fld"),bad=!el.value.trim()||(n==="email"&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value));w.classList.toggle("err",bad);if(bad)okAll=false});
        if(!okAll){err.textContent="Please add your name, a valid email and a short message.";return false}
      }
      return true;
    };
    $("[data-next]",form).addEventListener("click",function(){
      if(!valid()) return;
      if(cur<2){show(cur+1);return}
      var v=function(n){return Array.prototype.map.call(form.querySelectorAll('input[name="'+n+'"]:checked'),function(x){return x.value}).join(", ")};
      var E=form.elements, body="Hello bfoundr,\n\n"+E.message.value+"\n\n- Services: "+v("service")+"\n- Budget: "+(v("budget")||"Not sure")+"\n- Timeline: "+(v("timeline")||"Flexible")+"\n\n"+E.name.value+(E.company.value?" · "+E.company.value:"")+"\n"+E.email.value+(E.phone.value?"\n"+E.phone.value:"");
      var subj="New project enquiry from "+E.name.value;
      $("[data-mail]").href="mailto:hello@bfoundr.com?subject="+encodeURIComponent(subj)+"&body="+encodeURIComponent(body);
      $("[data-wa]").href="https://wa.me/94704551111?text="+encodeURIComponent(body);
      var first=E.name.value.trim().split(" ")[0], suc=$(".success",form), btn=this;
      var done=function(sent){
        if(sent && window.BFConsent) BFConsent.track("generate_lead",{form:"project_enquiry", services:v("service")});
        $("h3",suc).innerHTML = sent ? "Thank you, "+first+". Your idea is in good hands." : "Almost there, "+first+".";
        $("p",suc).textContent = sent ? "We’ve received your enquiry and will reply within one working day. Want to talk sooner? Message us on WhatsApp." : "We couldn’t send the form just now. Tap below to send the same message by email or WhatsApp. It’s already written for you.";
        $("[data-mail]",suc).style.display = sent ? "none" : "";
        $(".form-steps",form).style.display="none"; suc.classList.add("on");
      };
      if(E.botcheck && E.botcheck.checked){ done(true); return; }
      btn.classList.add("loading"); btn.disabled=true; btn.innerHTML="Sending…";
      w3f({subject:subj, from_name:"bfoundr website", replyto:E.email.value, name:E.name.value, email:E.email.value,
           phone:E.phone.value||"-", company:E.company.value||"-", services:v("service"), stage:v("stage")||"-",
           budget:v("budget")||"Not sure", timeline:v("timeline")||"Flexible", message:E.message.value})
        .then(function(){done(true)}).catch(function(){done(false)})
        .then(function(){btn.classList.remove("loading");btn.disabled=false;btn.innerHTML="Send enquiry "+ARR});
    });
    $("[data-prev]",form).addEventListener("click",function(){if(cur>0)show(cur-1)});
    $("[data-restart]",form).addEventListener("click",function(){form.reset();$(".success",form).classList.remove("on");$(".form-steps",form).style.display="";show(0)});
    form.addEventListener("submit",function(e){e.preventDefault()});
    show(0);
  }

  /* ---------- cookie policy table (built from the tools actually switched on) ---------- */
  function cookieTable(){
    var box=$("[data-cookie-table]"); if(!box || !window.BFConsent) return;
    var rows=[["bf_consent","bfoundr","Remembers your cookie choice","6 months","Strictly necessary"]];
    BFConsent.tools().forEach(function(t){ t.cookies.forEach(function(c){ rows.push([c[0],t.name+" ("+t.by+")",c[1],c[2],t.cat==="analytics"?"Analytics":"Marketing"]); }); });
    box.innerHTML='<div class="ck-wrap"><table class="ck-table"><thead><tr><th>Cookie</th><th>Set by</th><th>Purpose</th><th>Lasts</th><th>Type</th></tr></thead><tbody>'+
      rows.map(function(r){return "<tr><td>"+r.join("</td><td>")+"</td></tr>"}).join("")+'</tbody></table></div>'+
      (BFConsent.tools().length?'':'<p class="ck-empty">No analytics or marketing tools are switched on at the moment, so only the strictly necessary cookie is used.</p>');
  }

  /* ---------- marks placed in markup ---------- */
  function marks(){
    $$("[data-mark]").forEach(function(el){el.innerHTML=mark(el.getAttribute("data-mark")||undefined)});
    $$("[data-socials]").forEach(function(el){el.innerHTML=socials(el.getAttribute("data-socials"))});
  }


  /* ---------- loading screen (no page transition: links navigate normally) ---------- */
  function overlay(){
    var root=document.documentElement, body=document.body;
    var loading=root.classList.contains("ld");
    if(reduce){root.classList.remove("ld");return}
    if(loading){
      // opened or refreshed: the wordmark fills left to right as the page's images and fonts load,
      // then the black screen lifts away.
      body.classList.add("covered");
      var src=U("assets/logo-900.webp");
      var l=document.createElement("div"); l.className="loader"; l.setAttribute("aria-hidden","true");
      l.innerHTML='<div class="ld-logo"><img class="ld-dim" src="'+src+'" alt="" width="900" height="300"><img class="ld-fill" src="'+src+'" alt="" width="900" height="300"></div><div class="ld-pct">0%</div>';
      body.appendChild(l); root.classList.remove("ld"); root.style.overflow="hidden";
      var fill=$(".ld-fill",l), pct=$(".ld-pct",l);
      var imgs=$$("img").filter(function(i){return !l.contains(i)}), total=imgs.length+2, done=0;
      var bump=function(){ done++; };
      imgs.forEach(function(i){ if(i.complete) bump(); else { i.addEventListener("load",bump,{once:true}); i.addEventListener("error",bump,{once:true}); } });
      (document.fonts&&document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(bump);
      if(document.readyState==="complete") bump(); else window.addEventListener("load",bump,{once:true});
      var shown=0, t0=performance.now(), MIN=900, MAX=2500, finished=false;
      (function tick(now){
        var el=now-t0, real=done/total, target=Math.min(real, el/MIN);
        if(el>MAX) target=1;
        shown+=(target-shown)*.12; if(target>=1 && shown>.995) shown=1;
        fill.style.clipPath="inset(0 "+(100-shown*100).toFixed(2)+"% 0 0)";
        pct.textContent=Math.round(shown*100)+"%";
        if(shown<1) return requestAnimationFrame(tick);
        if(finished) return; finished=true;
        setTimeout(function(){
          l.classList.add("done"); root.style.overflow=""; body.classList.remove("covered");
          setTimeout(function(){ l.parentNode&&l.parentNode.removeChild(l); },1000);
        },250);
      })(t0);
    }
  }

  /* ---------- boot ---------- */
  header(); footer(); overlay(); marks(); cookieTable(); headerScroll();
  /* client reviews: a different order on every visit */
  (function(){
    var l=document.querySelector("[data-reviews]"); if(!l) return;
    for(var n=l.children.length;n>1;n--) l.appendChild(l.children[Math.floor(Math.random()*n)]);
    if(l.children.length>1) l.tabIndex=0;
    /* scroll-snap follows the moved card, so start the line from the first one again */
    requestAnimationFrame(function(){requestAnimationFrame(function(){l.scrollLeft=0})});
  })();

  home(); work(); services(); news(); contact(); heroGlobe(); reveals();
  document.body.classList.add("ready");
})();
