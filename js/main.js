/* bfoundr — interactions */
(function(){
  "use strict";
  var BF = window.BF || {};
  var $ = function(s,c){return (c||document).querySelector(s)};
  var $$ = function(s,c){return Array.prototype.slice.call((c||document).querySelectorAll(s))};
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var page = document.body.getAttribute("data-page") || "home";
  // data-root is "" on the home page and "../" on /about/, /work/ ... so links work on any host or sub-path
  var ROOT = document.body.getAttribute("data-root") || "";
  function U(p){ return (ROOT + (p || "")) || "./"; }
  var ss = {get:function(k){try{return sessionStorage.getItem(k)}catch(e){return null}},set:function(k,v){try{sessionStorage.setItem(k,v)}catch(e){}}};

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
    ["Instagram","https://www.instagram.com/bfoundr.labs",'<path d="M7.5 2.5h9a5 5 0 0 1 5 5v9a5 5 0 0 1-5 5h-9a5 5 0 0 1-5-5v-9a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v9a3 3 0 0 0 3 3h9a3 3 0 0 0 3-3v-9a3 3 0 0 0-3-3zM12 7.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM17.3 5.6a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2z"/>'],
    ["LinkedIn","https://www.linkedin.com/company/randbholdings/",'<path d="M4 9h3.2v11H4zM5.6 3.5a1.8 1.8 0 1 1 0 3.6 1.8 1.8 0 0 1 0-3.6zM10 9h3.1v1.5c.5-.9 1.7-1.8 3.4-1.8 3.3 0 3.9 2.1 3.9 4.9V20h-3.2v-5.6c0-1.4 0-3.1-1.9-3.1s-2.2 1.5-2.2 3V20H10z"/>'],
    ["TikTok","https://www.tiktok.com/@bfoundr",'<path d="M16.2 3c.4 2.4 1.9 4 4.3 4.2v3.3c-1.6 0-3-.5-4.3-1.3v6.4a5.6 5.6 0 1 1-5.6-5.6l.9.1v3.4a2.3 2.3 0 1 0 1.5 2.1V3z"/>'],
    ["X","https://x.com/bfoundrLabs",'<path d="M17.6 3h3.1l-6.8 7.7 8 10.3h-6.2l-4.9-6.3L5.2 21H2.1l7.3-8.3L1.8 3h6.4l4.4 5.8zm-1.1 16.2h1.7L7.6 4.7H5.8z"/>'],
    ["Facebook","https://www.facebook.com/share/19khcAoMS4/",'<path d="M13.5 21v-7.5H16l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21z"/>']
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
        inner = '<div class="v-card"><div class="lc"><div class="lc-top"><b>OneCard</b><span>UK</span></div><div class="lc-name">One card.<small>Every local shop.</small></div><div class="bc"></div><div class="lc-code">OC-BK3E-D2BT</div></div><div class="lc-chip"><b>+12 points</b><small>Free coffee unlocked</small></div></div>'; break;
      case "media":
        inner = '<div class="v-media"><i></i><i></i><i></i><i></i></div>'; break;
      case "shot":
        var dImg = U("assets/work/"+o.img+"-d.webp"), mImg = U("assets/work/"+o.img+"-m.webp");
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
  var NAV = [["","Home","home"],["about/","About","about"],["services/","Services","services"],["work/","Work","work"],["industries/","Industries","industries"],["insights/","Insights","insights"],["contact/","Contact","contact"]];
  function header(){
    var links = NAV.map(function(n){return '<a href="'+U(n[0])+'"'+(n[2]===page?' class="active" aria-current="page"':'')+'>'+n[1]+'</a>'}).join("");
    var mlinks = NAV.map(function(n,i){return '<li><a href="'+U(n[0])+'"><small>0'+(i+1)+'</small>'+n[1]+'</a></li>'}).join("");
    var h = document.createElement("header"); h.className="hdr";
    h.innerHTML = '<div class="wrap hdr-in"><a href="'+U("")+'" class="brand" aria-label="bfoundr home"><img src="'+U("assets/logo.webp")+'" alt="bfoundr" width="2000" height="667"></a><nav class="nav" aria-label="Main">'+links+'</nav><a href="'+U("contact/")+'" class="btn cta" data-magnetic>Start a project</a><button class="burger" aria-label="Open menu" aria-expanded="false"><span></span><span></span></button></div>';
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
    var f = document.createElement("footer"); f.className="ftr";
    f.innerHTML = '<div class="wrap"><div class="ftr-top"><div><img class="logo" src="'+U("assets/logo.webp")+'" alt="bfoundr" width="2000" height="667"><div class="tagl">Be a Founder.<br>Build Beyond Borders.</div><p class="sm">A creative and digital technology company turning ideas into impact — from Welivitta, Colombo to the world.</p>'+socials()+'<form class="ftr-news" data-news><input type="email" required placeholder="Your email for insights" aria-label="Email address"><button type="submit">Join</button></form></div>'+
      '<div><h5>Explore</h5><ul>'+NAV.map(function(n){return '<li><a href="'+U(n[0])+'">'+n[1]+'</a></li>'}).join("")+'</ul></div>'+
      '<div><h5>Services</h5><ul>'+(BF.services||[]).map(function(s){return '<li><a href="'+U("services/")+'#'+s.id+'">'+s.title.split(" & ")[0].replace(" Development","").replace(" Solutions","")+'</a></li>'}).join("")+'</ul></div>'+
      '<div><h5>Say hello</h5><ul><li><a href="tel:+94704551111">+94 70 455 1111</a></li><li><a href="mailto:hello@bfoundr.com">hello@bfoundr.com</a></li><li><a href="https://bfoundr.com">bfoundr.com</a></li><li style="color:#9a9a9a">'+LOCATION+'</li></ul></div></div>'+
      '<div class="ftr-bot"><span>© '+new Date().getFullYear()+' bfoundr. Ideas into Impact.</span><span class="legal-links"><a href="'+U("privacy/")+'">Privacy Policy</a><a href="'+U("terms/")+'">Terms of Use</a><a href="'+U("cookies/")+'">Cookie Policy</a><button type="button" data-cookie-settings>Cookie settings</button></span><button class="to-top" aria-label="Back to top"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 19V5M6 11l6-6 6 6"/></svg></button></div></div><div class="ftr-word" aria-hidden="true">bfoundr</div>';
    document.body.appendChild(f);
    $(".to-top",f).addEventListener("click",function(){window.scrollTo({top:0,behavior:reduce?"auto":"smooth"})});
  }

  /* ---------- loader ---------- */
  function loader(done){
    var first = !ss.get("bf-loaded"); ss.set("bf-loaded","1");
    if(page!=="home" || !first || reduce || document.documentElement.classList.contains("pt-in")){done();return}
    var l = document.createElement("div"); l.className="loader";
    l.innerHTML = '<div class="loader-in">'+mark()+'<div class="loader-word"><span>bfoundr</span></div></div><div class="loader-count">000</div>';
    document.body.appendChild(l); document.documentElement.style.overflow="hidden";
    var c = $(".loader-count",l), t0 = performance.now(), dur = 1500;
    (function tick(now){
      var p = Math.min(1,(now-t0)/dur); c.textContent = String(Math.round(p*100)).padStart(3,"0");
      if(p<1) requestAnimationFrame(tick);
      else setTimeout(function(){l.classList.add("done");document.documentElement.style.overflow="";done();setTimeout(function(){l.remove()},1100)},200);
    })(t0);
  }

  /* ---------- page transitions ---------- */
  // Leaving: stripes cover the screen, then we navigate.
  // Arriving: an inline <head> script adds html.pt-in BEFORE first paint, so the new page
  // starts already covered (no flash of content, no second animation) and we only uncover it.
  function transitions(){
    var root = document.documentElement, leaving = false;
    var pt = document.createElement("div"); pt.className="pt"; pt.setAttribute("aria-hidden","true"); pt.innerHTML="<i></i><i></i><i></i><i></i><i></i>";
    document.body.appendChild(pt);
    if(root.classList.contains("pt-in")){
      pt.classList.add("cover","initial");
      root.classList.remove("pt-in");
      requestAnimationFrame(function(){ requestAnimationFrame(function(){ pt.classList.remove("initial","cover"); }); });
    }
    ss.set("bf-pt","0");
    var norm = function(p){ return p.replace(/index\.html$/,""); };
    document.addEventListener("click",function(e){
      var a = e.target.closest && e.target.closest("a[href]"); if(!a) return;
      if(reduce || e.defaultPrevented || a.target==="_blank" || a.hasAttribute("download") || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button) return;
      var url; try{ url = new URL(a.getAttribute("href"), location.href); }catch(x){ return; }
      if(url.origin!==location.origin || !/^https?:$/.test(url.protocol)) return;
      if(norm(url.pathname)===norm(location.pathname)) return;      // same page: let #hash links scroll normally
      e.preventDefault();
      if(leaving) return; leaving = true;
      ss.set("bf-pt","1");
      document.body.classList.remove("menu-open");
      pt.classList.remove("initial"); pt.classList.add("cover");
      setTimeout(function(){ location.href = url.href; }, 650);
    });
    // returning with the back button (page restored from cache): make sure it's uncovered
    window.addEventListener("pageshow",function(e){ if(e.persisted){ leaving=false; ss.set("bf-pt","0"); pt.classList.remove("cover","initial"); root.classList.remove("pt-in"); } });
  }

  /* ---------- header scroll ---------- */
  function headerScroll(){
    var h = $(".hdr"), last = 0;
    function on(){
      var y = window.scrollY;
      h.classList.toggle("scrolled", y>40);
      h.classList.toggle("hide", y>last && y>400 && !document.body.classList.contains("menu-open"));
      last = y;
    }
    window.addEventListener("scroll",on,{passive:true}); on();
  }

  /* ---------- split text ---------- */
  function split(){
    $$("[data-split]").forEach(function(el){
      var walk = function(node){
        Array.prototype.slice.call(node.childNodes).forEach(function(n){
          if(n.nodeType===3){
            var frag = document.createDocumentFragment();
            n.textContent.split(/(\s+)/).forEach(function(w){
              if(!w) return;
              if(/^\s+$/.test(w)){frag.appendChild(document.createTextNode(" "));return}
              var o = document.createElement("span"); o.className="w";
              var i = document.createElement("span"); i.textContent=w; o.appendChild(i); frag.appendChild(o);
            });
            n.parentNode.replaceChild(frag,n);
          } else if(n.nodeType===1 && n.tagName!=="BR"){ walk(n) }
        });
      };
      walk(el); el.classList.add("split");
      $$(".w>span",el).forEach(function(s,i){s.style.transitionDelay=(+(el.getAttribute("data-delay")||0)+i*.06)+"s"});
    });
  }

  /* ---------- reveal ---------- */
  var io;
  function reveal(){
    var els = $$("[data-reveal],[data-split],.mask-img,[data-count],.v-growth");
    if(!("IntersectionObserver" in window)){els.forEach(function(e){e.classList.add("in")});return}
    io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if(en.isIntersecting){
          var el = en.target;
          if(el.hasAttribute("data-count")) count(el);
          if(el._masks) el._masks.forEach(function(m){m.classList.add("in")});
          el.classList.add("in"); io.unobserve(el);
        }
      });
    },{rootMargin:"0px 0px -8% 0px",threshold:.08});
    els.forEach(watch);
  }
  // clip-path:inset(100%) elements never report as intersecting, so watch their parent instead
  function watch(e){
    var d = e.getAttribute("data-d"); if(d) e.style.transitionDelay = d+"s";
    if(e.classList.contains("mask-img")){ var p = e.parentElement; p._masks = (p._masks||[]).concat(e); io.observe(p); }
    else io.observe(e);
  }
  function count(el){
    var to = +el.getAttribute("data-count"), pad = (el.getAttribute("data-pad")||"0")|0, t0 = performance.now(), dur = 1600;
    if(reduce){el.textContent = String(to).padStart(pad,"0");return}
    (function tick(now){
      var p = Math.min(1,(now-t0)/dur), e = 1-Math.pow(1-p,4);
      el.textContent = String(Math.round(to*e)).padStart(pad,"0");
      if(p<1) requestAnimationFrame(tick);
    })(t0);
  }

  /* ---------- cursor & magnetic ---------- */
  function cursor(){
    if(reduce || !window.matchMedia("(hover:hover) and (pointer:fine)").matches) return;
    var c = document.createElement("div"); c.className="cursor"; c.innerHTML="<b></b>"; document.body.appendChild(c);
    var x=innerWidth/2,y=innerHeight/2,cx=x,cy=y;
    document.addEventListener("mousemove",function(e){x=e.clientX;y=e.clientY;c.classList.add("on")});
    document.addEventListener("mouseleave",function(){c.classList.remove("on")});
    (function loop(){cx+=(x-cx)*.2;cy+=(y-cy)*.2;c.style.transform="translate("+cx+"px,"+cy+"px)";requestAnimationFrame(loop)})();
    document.addEventListener("mouseover",function(e){
      var t = e.target.closest && e.target.closest("[data-cursor]");
      if(t){c.classList.add("big");$("b",c).textContent=t.getAttribute("data-cursor")}
      else c.classList.remove("big");
    });
    $$("[data-magnetic]").forEach(function(m){
      m.addEventListener("mousemove",function(e){var r=m.getBoundingClientRect();m.style.transform="translate("+((e.clientX-r.left-r.width/2)*.25)+"px,"+((e.clientY-r.top-r.height/2)*.35)+"px)"});
      m.addEventListener("mouseleave",function(){m.style.transform=""});
    });
  }

  /* ---------- home ---------- */
  function home(){
    // Stripe Assemble: after the intro, each stripe of the "o" drifts with the mouse
    // and the stripes pull apart a little as you scroll away
    var saBars = $$(".sa-mark i"), saHero = $(".hero");
    if(saBars.length && !reduce){
      var K = [-9, 6, -12, 8, -5], D = [-1, 1, -1, 1, -1], tx = 0, cx = 0, sy = 0, vis = true;
      document.addEventListener("mousemove", function(e){ tx = e.clientX / innerWidth - .5; });
      window.addEventListener("scroll", function(){ sy = window.scrollY; }, { passive:true });
      if("IntersectionObserver" in window) new IntersectionObserver(function(en){ vis = en[0].isIntersecting; }).observe(saHero);
      (function loop(){
        if(vis){
          cx += (tx - cx) * .06;
          var p = Math.min(1, sy / (saHero.offsetHeight || 1));
          saBars.forEach(function(b, i){ b.style.translate = (cx * K[i] + D[i] * p * 60).toFixed(2) + "% 0"; });
        }
        requestAnimationFrame(loop);
      })();
    }
    // journey progress
    var jr = $(".journey-wrap");
    if(jr){
      var line=$(".j-line",jr), steps=$$(".j-step",jr);
      var on=function(){var r=jr.getBoundingClientRect(),p=Math.min(1,Math.max(0,(innerHeight*.75-r.top)/(r.height*.9)));line&&line.style.setProperty("--p",p);steps.forEach(function(s,i){s.classList.toggle("lit",p>=i/(steps.length-1)-.02)})};
      window.addEventListener("scroll",on,{passive:true}); on();
    }
    // approach active row
    var rows=$$(".ap-row");
    if(rows.length){
      var on2=function(){rows.forEach(function(r){var b=r.getBoundingClientRect();r.classList.toggle("act",b.top<innerHeight*.62)})};
      window.addEventListener("scroll",on2,{passive:true}); on2();
    }
    // service list hover preview
    var list=$(".svc-list");
    if(list && BF.services){
      list.innerHTML = BF.services.map(function(s){
        return '<a class="svc-row" href="'+U("services/")+'#'+s.id+'" data-id="'+s.id+'" data-reveal><span class="n">'+s.n+'</span><h3>'+s.title+'</h3><p>'+s.short+'</p><span class="go"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M5 12h14M13 6l6 6-6 6"/></svg></span></a>';
      }).join("");
      var pv=document.createElement("div");pv.className="svc-preview";document.body.appendChild(pv);
      var px=0,py=0,qx=0,qy=0,run=false;
      var loop=function(){qx+=(px-qx)*.15;qy+=(py-qy)*.15;pv.style.left=qx+"px";pv.style.top=qy+"px";if(run)requestAnimationFrame(loop)};
      $$(".svc-row",list).forEach(function(r){
        r.addEventListener("mouseenter",function(e){var s=BF.services.filter(function(x){return x.id===r.dataset.id})[0];pv.innerHTML=vis(s.vis,s.theme==="black"?"white":s.theme);px=qx=e.clientX+170;py=qy=e.clientY;pv.classList.add("on");if(!run){run=true;loop()}});
        r.addEventListener("mousemove",function(e){px=e.clientX+170;py=e.clientY});
        r.addEventListener("mouseleave",function(){pv.classList.remove("on");run=false});
      });
    }
    // selected work
    var wg=$('[data-work="home"]');
    if(wg) renderWork(wg, BF.projects.slice(0,4));
  }

  /* ---------- work ---------- */
  function cardHTML(p,i){
    return '<button class="card" data-id="'+p.id+'" data-cat="'+p.cat+'" data-cursor="View" data-reveal data-d="'+((i%2)*.12)+'"><div class="media mask-img">'+vis(p.vis,p.theme,p)+'<span class="chip">'+p.cat+'</span></div><div class="meta"><div><h3>'+p.title+'</h3><p>'+p.sub+'</p></div><span class="yr">'+p.year+'</span></div></button>';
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
    var browser=function(f,cap){return '<figure><div class="v-browser static"><div class="bar"><i></i><i></i><i></i><span>'+p.urlLabel+'</span></div><img src="'+U("assets/work/"+f+".webp")+'" alt="'+p.title+' — '+cap+'" width="1440" height="900" loading="lazy"></div><figcaption>'+cap+'</figcaption></figure>'};
    var phone=function(f,cap){return '<figure><div class="v-phone2 static"><img src="'+U("assets/work/"+f+".webp")+'" alt="'+p.title+' — '+cap+'" loading="lazy"></div><figcaption>'+cap+'</figcaption></figure>'};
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
      $$(".card",grid).forEach(function(c){var show=b.dataset.f==="All"||c.dataset.cat===b.dataset.f;c.classList.toggle("hidden",!show);c.classList.remove("pop");if(show){void c.offsetWidth;c.classList.add("pop","in");$(".mask-img",c).classList.add("in")}});
    })});
    var h=location.hash.slice(1); if(h && BF.projects.some(function(p){return p.id===h})) setTimeout(function(){openCase(h)},600);
  }

  /* ---------- services page ---------- */
  function services(){
    var box=$("[data-services]"); if(!box) return;
    box.innerHTML = BF.services.map(function(s){
      return '<section class="svc-block" id="'+s.id+'"><div class="hd"><div><span class="n">'+s.n+' / 07</span><h2 class="h2" data-reveal>'+s.title+'</h2></div><p class="muted" data-reveal data-d=".1">'+s.short+'</p></div>'+
      '<div class="vis-box mask-img">'+vis(s.vis,s.theme)+'</div>'+
      '<div class="svc-detail" data-reveal><div><h4>What we offer</h4><ul>'+s.offers.map(function(o){return '<li>'+o+'</li>'}).join("")+'</ul></div><div><h4>The problem it solves</h4><p>'+s.problem+'</p></div><div><h4>How it helps your business</h4><p>'+s.helps+'</p></div><div><h4>What you can achieve</h4><p>'+s.achieve+'</p></div></div>'+
      '<div class="mt-s"><a class="link" href="'+U("contact/")+'">Discuss '+s.title.split(" ")[0].toLowerCase()+' project '+ARR+'</a></div></section>';
    }).join("");
    var side=$(".svc-side ol");
    side.innerHTML=BF.services.map(function(s){return '<li><a href="#'+s.id+'"><span>'+s.n+'</span>'+s.title.split(" & ")[0]+'</a></li>'}).join("");
    var links=$$("a",side), blocks=$$(".svc-block",box);
    var on=function(){var cur=blocks[0];blocks.forEach(function(b){if(b.getBoundingClientRect().top<innerHeight*.4)cur=b});links.forEach(function(l){l.classList.toggle("on",l.getAttribute("href")==="#"+cur.id)})};
    window.addEventListener("scroll",on,{passive:true}); on();
    var cards=$("[data-svc-cards]");
    if(cards) cards.innerHTML=BF.services.map(function(s,i){return '<a class="svc-card" href="#'+s.id+'" data-reveal data-d="'+((i%3)*.08)+'"><div class="vb">'+vis(s.vis,s.theme)+'</div><div class="tx"><small>'+s.n+'</small><h3>'+s.title+'</h3><p>'+s.short+'</p><span class="link">Explore '+ARR+'</span></div></a>'}).join("");
  }

  /* ---------- industries ---------- */
  function industries(){
    var tabs=$(".ind-tabs"), panel=$(".ind-panel"); if(!tabs) return;
    tabs.innerHTML=BF.industries.map(function(d,i){return '<button class="ind-tab'+(i?"":" on")+'" data-i="'+d.id+'" role="tab" aria-selected="'+(!i)+'">'+d.name+'<small>0'+(i+1)+'</small></button>'}).join("");
    panel.innerHTML=BF.industries.map(function(d,i){return '<div class="ind-pane'+(i?"":" on")+'" data-p="'+d.id+'" role="tabpanel"><span class="eyebrow">Industry 0'+(i+1)+'</span><div class="big">'+d.line+'</div><p>'+d.text+'</p><h4>Common challenges</h4><ul>'+d.challenges.map(function(c){return '<li>'+c+'</li>'}).join("")+'</ul><h4>How we help</h4><div class="chips">'+d.services.map(function(c){return '<span>'+c+'</span>'}).join("")+'</div><div class="mk">'+mark("#fff")+'</div></div>'}).join("");
    var set=function(id){$$(".ind-tab",tabs).forEach(function(t){var on=t.dataset.i===id;t.classList.toggle("on",on);t.setAttribute("aria-selected",on)});$$(".ind-pane",panel).forEach(function(p){p.classList.toggle("on",p.dataset.p===id)})};
    $$(".ind-tab",tabs).forEach(function(t){
      t.addEventListener("click",function(){set(t.dataset.i); if(innerWidth<1000) panel.scrollIntoView({behavior:reduce?"auto":"smooth",block:"start"})});
      t.addEventListener("mouseenter",function(){if(innerWidth>=1000)set(t.dataset.i)});
    });
  }

  /* ---------- insights ---------- */
  var reader;
  function openPost(id){
    if(!reader) reader=ensureModal("reader");
    var p=BF.posts.filter(function(x){return x.id===id})[0];
    var b=p.body.slice(); var mid=Math.ceil(b.length/2);
    var html=b.slice(0,mid).map(function(x){return "<p>"+x+"</p>"}).join("")+'<blockquote>“'+p.quote+'”</blockquote>'+b.slice(mid).map(function(x){return "<p>"+x+"</p>"}).join("");
    reader.show('<div class="cs-hero">'+vis("art",p.theme,p)+'</div><div class="cs-body"><article><span class="eyebrow">'+p.cat+' · '+p.read+' read</span><h2>'+p.title+'</h2><p class="lead" style="font-size:20px">'+p.ex+'</p>'+html+'<hr class="hr" style="margin:48px 0 28px"><div class="row-between"><span class="muted" style="font-size:14px">bfoundr Insights · '+p.date+'</span><a class="btn" href="'+U("contact/")+'">Talk to us '+ARR+'</a></div></article></div>');
  }
  function insights(){
    var g=$(".post-grid"); if(!g) return;
    var f=BF.posts[0], ft=$(".feat");
    ft.innerHTML='<div class="media">'+vis("art",f.theme==="black"?"orange":f.theme,f)+'</div><div class="tx"><div><span class="eyebrow">Featured · '+f.cat+'</span><h2 style="margin-top:18px">'+f.title+'</h2><p>'+f.ex+'</p></div><span class="link" style="align-self:flex-start">Read article · '+f.read+' '+ARR+'</span></div>';
    ft.setAttribute("data-cursor","Read"); ft.addEventListener("click",function(){openPost(f.id)});
    g.innerHTML=BF.posts.slice(1).map(function(p,i){return '<button class="post" data-id="'+p.id+'" data-cat="'+p.cat+'" data-cursor="Read" data-reveal data-d="'+((i%3)*.08)+'"><div class="media">'+vis("art",p.theme,p)+'</div><div class="m"><b>'+p.cat+'</b><span>'+p.date+' · '+p.read+'</span></div><h3>'+p.title+'</h3><p>'+p.ex+'</p></button>'}).join("");
    $$(".post",g).forEach(function(c){c.addEventListener("click",function(){openPost(c.dataset.id)})});
    var cats=["All","Entrepreneurship","Branding","Technology","Creativity","Business Strategy","Digital Innovation"], fl=$(".filters");
    fl.innerHTML=cats.map(function(c,i){return '<button class="filter'+(i?"":" on")+'" data-f="'+c+'">'+c+'</button>'}).join("");
    $$(".filter",fl).forEach(function(b){b.addEventListener("click",function(){
      $$(".filter",fl).forEach(function(x){x.classList.remove("on")}); b.classList.add("on");
      var any=false;
      $$(".post",g).forEach(function(c){var s=b.dataset.f==="All"||c.dataset.cat===b.dataset.f;c.classList.toggle("hidden",!s);if(s){any=true;c.classList.add("in");c.classList.remove("pop");void c.offsetWidth;c.classList.add("pop")}});
      ft.style.display=(b.dataset.f==="All"||b.dataset.f===f.cat)?"":"none";
    })});
  }

  /* ---------- newsletter (Web3Forms) ---------- */
  function news(){
    $$("[data-news]").forEach(function(fm){fm.addEventListener("submit",function(e){
      e.preventDefault();
      var inp=$("input[type=email]",fm), btn=$("button",fm), ok=fm.parentNode.querySelector(".nl-ok");
      if(!inp.value || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inp.value)){inp.focus();return}
      btn.disabled=true; btn.classList.add("loading");
      w3f({subject:"New newsletter subscriber — bfoundr.com", from_name:"bfoundr website", email:inp.value, message:"Please add "+inp.value+" to the bfoundr Insights newsletter."})
        .then(function(){ if(window.BFConsent) BFConsent.track("sign_up",{method:"newsletter"}); inp.value=""; inp.placeholder="Thank you — you’re on the list."; if(ok){ok.textContent="Thank you — you’re on the list.";ok.classList.add("on")} })
        .catch(function(){ if(ok){ok.textContent="Sorry, that didn’t go through. Please try again or email hello@bfoundr.com.";ok.classList.add("on")} else inp.placeholder="Couldn’t subscribe — try again"; })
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
      var E=form.elements, body="Hello bfoundr,\n\n"+E.message.value+"\n\n— Services: "+v("service")+"\n— Budget: "+(v("budget")||"Not sure")+"\n— Timeline: "+(v("timeline")||"Flexible")+"\n\n"+E.name.value+(E.company.value?" · "+E.company.value:"")+"\n"+E.email.value+(E.phone.value?"\n"+E.phone.value:"");
      var subj="New project enquiry — "+E.name.value;
      $("[data-mail]").href="mailto:hello@bfoundr.com?subject="+encodeURIComponent(subj)+"&body="+encodeURIComponent(body);
      $("[data-wa]").href="https://wa.me/94704551111?text="+encodeURIComponent(body);
      var first=E.name.value.trim().split(" ")[0], suc=$(".success",form), btn=this;
      var done=function(sent){
        if(sent && window.BFConsent) BFConsent.track("generate_lead",{form:"project_enquiry", services:v("service")});
        $("h3",suc).innerHTML = sent ? "Thank you, "+first+". Your idea is in good hands." : "Almost there, "+first+".";
        $("p",suc).textContent = sent ? "We’ve received your enquiry and will reply within one working day. Want to talk sooner? Message us on WhatsApp." : "We couldn’t send the form just now. Tap below to send the same message by email or WhatsApp — it’s already written for you.";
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

  /* ---------- boot ---------- */
  header(); footer(); marks(); cookieTable(); transitions(); headerScroll(); split();
  home(); work(); services(); industries(); insights(); news(); contact();
  loader(function(){ document.body.classList.add("ready"); reveal(); cursor(); });
})();
