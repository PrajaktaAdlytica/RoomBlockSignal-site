(() => {
  const one = selector => document.querySelector(selector);
  const all = selector => [...document.querySelectorAll(selector)];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const desktop = matchMedia("(min-width: 1000px) and (pointer: fine)");
  const tiny = matchMedia("(max-width: 700px)");
  const sessionRead = name => {
    try { return sessionStorage.getItem(name); } catch { return null; }
  };
  const sessionWrite = (name,value) => {
    try { sessionStorage.setItem(name,value); } catch {}
  };
  const eventNames = new Set(["offer_view","demo_start","reviewer_interaction","pilot_cta_click","qualified_request"]);
  const modules = new Set(["group-contract-intake","pickup-forecast","release-scenarios","block-reconciliation"]);
  function track(name,module){
    if(!eventNames.has(name))return;
    const event={name,at:new Date().toISOString()};
    if(modules.has(module)) event.module=module;
    let previous=[];
    try { previous = JSON.parse(sessionRead("roomblock_preview_events") || "[]"); } catch {}
    sessionWrite("roomblock_preview_events",JSON.stringify([...previous.slice(-99),event]));
    window.dispatchEvent(new CustomEvent("roomblocksignal:event",{detail:event}));
  }
  window.roomblockTrack=track;
  const {route,workflow}=window.roomblockSite;
  if(route.startsWith("/products/"))track("offer_view",route.split("/").at(-1));
  document.addEventListener("click",event=>{
    if(event.target.closest('[data-track="pilot_cta_click"]'))track("pilot_cta_click");
  });
  all("form[data-intake]").forEach(form=>{
    form.inert=false;
    form.addEventListener("submit",e=>{
      e.preventDefault();
      const data=new FormData(form);
      const mode=form.dataset.intake;
      const followup=data.has("follow_up");
      if(mode==="pilot" && followup && data.get("permission")==="Data owner can confirm access")track("qualified_request",data.get("module"));
      const result=form.parentElement.querySelector("[data-form-result]");
      const title=document.createElement("b");
      title.textContent=form.dataset.complete;
      const copy=document.createElement("span");
      copy.textContent=mode==="access"
        ? "Work email validated. Email delivery is unconnected in this preview."
        : followup ? "Follow-up was selected for this preview. This form has no delivery connection."
        : "This preview stayed in your browser. Follow-up was left unselected.";
      result.replaceChildren(title,copy);
      result.hidden=false;
      result.focus();
    });
  });

  const menuToggle=one(".menu-toggle");
  const navigation=one("#main-nav");
  const menus=all(".nav-menu");
  const closeMenu=()=>{
    navigation.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded","false");
    menuToggle.lastElementChild.textContent="Menu";
  };
  menuToggle.addEventListener("click",()=>{
    if(navigation.classList.contains("is-open")){closeMenu();return;}
    navigation.classList.add("is-open");
    menuToggle.setAttribute("aria-expanded","true");
    menuToggle.lastElementChild.textContent="Close";
  });
  menus.forEach(menu=>menu.addEventListener("toggle",()=>{
    if(menu.open)menus.filter(other=>other!==menu).forEach(other=>{other.open=false;});
  }));
  document.addEventListener("click",event=>{
    if(!event.target.closest(".site-header")){
      menus.forEach(menu=>{menu.open=false;});
      closeMenu();
    }
  });
  document.addEventListener("keydown",event=>{
    if(event.key!=="Escape"||document.querySelector("dialog[open]"))return;
    const open=menus.find(menu=>menu.open);
    if(open){open.open=false;open.querySelector("summary").focus();}
    else if(navigation.classList.contains("is-open")){closeMenu();menuToggle.focus();}
  });

  const compare={
    hold:[60,0,"19–26",0,"Holding all 60 covers the full Friday forecast range of 34–41."],
    release:[40,20,"0–6","0–1","Returning 20 leaves 40 for the group. One additional room could be needed at the top of the range."]
  };
  all("[data-compare]").forEach(section=>{
    const buttons=[...section.querySelectorAll("[data-choose]")];
    buttons.forEach(button=>button.addEventListener("click",()=>{
      const key=button.dataset.choose;
      buttons.forEach(other=>other.setAttribute("aria-pressed",String(other===button)));
      section.querySelector("[data-plan]").dataset.release=String(key==="release");
      ["capacity","returned","unused","shortfall"].forEach((name,i)=>{
        section.querySelector('[data-count="'+name+'"]').textContent=compare[key][i];
      });
      section.querySelector("[data-compare-note]").textContent=compare[key][4];
      track("reviewer_interaction");
    }));
  });
  all("[data-flow]").forEach(section=>{
    const buttons=[...section.querySelectorAll("[data-flow-step]")];
    buttons.forEach(button=>button.addEventListener("click",()=>{
      buttons.forEach(other=>other.setAttribute("aria-pressed",String(other===button)));
      const [svg,label,title,copy]=workflow[Number(button.dataset.flowStep)];
      const detail=section.querySelector(".flow-detail");
      detail.innerHTML='<div class="flow-detail-icon">'+svg+'</div><div><small>'+label+'</small><strong>'+title+'</strong><p>'+copy+'</p></div>';
      if(document.documentElement.dataset.motion==="on")detail.animate([{opacity:.62,transform:"translateY(4px)"},{opacity:1,transform:"none"}],{duration:230});
    }));
  });
  const chapterLinks=all("[data-chapter]");
  if(chapterLinks.length&&window.IntersectionObserver){
    const observe=new IntersectionObserver(entries=>{
      const active=entries.filter(entry=>entry.isIntersecting).at(-1);
      if(!active)return;
      chapterLinks.forEach(link=>{
        if(link.dataset.chapter===active.target.id)link.setAttribute("aria-current","location");
        else link.removeAttribute("aria-current");
      });
    },{rootMargin:"-15% 0px -60% 0px"});
    chapterLinks.forEach(link=>{const section=document.getElementById(link.dataset.chapter);if(section)observe.observe(section);});
  }

  let off = sessionRead("roomblock_motion") === "off";
  let lenis,context,railTrigger,lobbyTrigger,lobbyTextMotion;
  const lobby = one("[data-lobby]");
  const lobbyPinMedia = matchMedia("(min-width: 1000px) and (min-height: 710px) and (pointer: fine)");
  const lobbyButtons = all("[data-lobby-chapter]");
  const lobbyPanels = all("[data-lobby-panel]");
  const lobbyCards = all("[data-lobby-art]");
  const lobbyCue = one("[data-lobby-cue]");
  const lobbySceneLabels = ["entrance","reception","friday"];
  let currentLobbyChapter = 0;
  function setLobbyChapter(index) {
    if (!lobby || index === currentLobbyChapter) return;
    currentLobbyChapter=index;
    lobby.dataset.scene=String(index);
    lobbyButtons.forEach((button,i)=>button.setAttribute("aria-pressed",String(i===index)));
    lobbyPanels.forEach((panel,i)=>{panel.hidden=i!==index;});
    lobbyCards.forEach(card=>{card.hidden=Number(card.dataset.lobbyArt)!==index;});
    lobbyCue.textContent=lobbyButtons[index].dataset.lobbyLabel;
    lobby.style.setProperty("--lobby-progress",String((index+1)/3));
    lobbyTextMotion?.progress(1).kill();
    if(window.gsap && document.documentElement.dataset.motion==="on"){
      lobbyTextMotion=window.gsap.timeline();
      lobbyTextMotion.fromTo(lobbyPanels[index].querySelectorAll(".lobby-line > span"),{yPercent:105},{yPercent:0,duration:.49,stagger:.065,ease:"power3.out",clearProps:"transform"});
      lobbyTextMotion.fromTo(lobbyPanels[index].querySelectorAll("p,.lobby-readout"),{y:9,opacity:.25},{y:0,opacity:1,duration:.39,stagger:.06,clearProps:"opacity,transform"},.11);
      const card = lobbyCards.find(card=>!card.hidden);
      if(card)lobbyTextMotion.fromTo(card,{y:16,opacity:0,scale:.98},{y:0,opacity:1,scale:1,duration:.54,ease:"power3.out",clearProps:"opacity,transform"},.15);
    }
  }
  function scrollToPosition(y) {
    if(lenis)lenis.scrollTo(y);
    else window.scrollTo({top:y,behavior:off||reduced.matches?"instant":"smooth"});
  }
  if(lobby){
    lobby.setAttribute("data-lobby-ready","");
    lobbyButtons.forEach((button,i)=>button.addEventListener("click",()=>{
      if(lobbyTrigger) scrollToPosition(lobbyTrigger.labelToScroll(lobbySceneLabels[i]));
      else setLobbyChapter(i);
    }));
  }

  function buildLobbyTimeline(gsap) {
    const frame=one(".lobby-feature");
    const art=one(".lobby-art");
    const header=one(".site-header");
    if(!frame||!lobbyPinMedia.matches||frame.offsetHeight>innerHeight-header.offsetHeight+1)return;
    lobby.setAttribute("data-lobby-scroll","");
    const update=self=>{
      const progress=self.progress;
      setLobbyChapter(progress>=.72 ? 2 : progress>=.32 ? 1 : 0);
      lobby.style.setProperty("--lobby-progress",String(.10+progress*.90));
    };
    const timeline=gsap.timeline({defaults:{ease:"none"},scrollTrigger:{
      trigger:frame,
      start:()=>"top "+header.offsetHeight+"px",
      end:()=>"+="+Math.round(Math.min(940,innerHeight*.93)),
      scrub:.5,pin:true,anticipatePin:1,
      onUpdate:update,onRefresh:update
    }});
    timeline.addLabel("entrance",.025).addLabel("reception",.49).addLabel("friday",.90)
      .set(art,{
        "--lobby-zoom":.94,"--lobby-sweep":"0%","--lobby-door-angle":"17deg",
        "--lobby-door-fade":1,"--lobby-frame-scale":1,"--lobby-frame-fade":1,
        "--lobby-plaque-fade":1,"--lobby-plaque-rise":"0px","--lobby-warmth":.13
      },0)
      .to(art,{"--lobby-door-angle":"76deg","--lobby-door-fade":.44,duration:.25,ease:"power2.inOut"},.09)
      .to(art,{"--lobby-plaque-fade":0,"--lobby-plaque-rise":"-26px",duration:.16},.11)
      .to(art,{"--lobby-zoom":1.13,"--lobby-warmth":.34,duration:.30,ease:"power2.inOut"},.10)
      .to(art,{"--lobby-zoom":1.67,"--lobby-sweep":"-13%","--lobby-warmth":.25,duration:.31,ease:"power2.inOut"},.57)
      .to(art,{"--lobby-door-angle":"84deg","--lobby-door-fade":0,"--lobby-frame-scale":1.65,"--lobby-frame-fade":0,duration:.22},.60)
      .to(art,{"--lobby-warmth":.27,duration:.10},.90);
    lobbyTrigger=timeline.scrollTrigger;
  }
  const rail=one(".rail-viewport");
  const trackEl=one(".offer-track");
  const progressLine=one(".rail-progress span");
  const motionControls=all("[data-motion-toggle]");
  const travel=()=>rail ? Math.max(0,trackEl.offsetWidth-rail.clientWidth) : 0;
  const progress=p=>{if(progressLine)progressLine.style.transform="scaleX("+(.18+.82*p)+")";};
  const animate = () => {
    context?.revert();
    context=null;
    lenis?.destroy();
    lenis=null;
    railTrigger=null;
    lobbyTrigger=null;
    lobby?.removeAttribute("data-lobby-scroll");
    if(lobbyTextMotion){
      lobbyTextMotion.progress(1).kill();
      lobbyTextMotion=null;
    }
    rail?.classList.remove("animated-rail");
    const on=!off&&!reduced.matches;
    document.documentElement.dataset.motion=on?"on":"off";
    motionControls.forEach(button=>{
      button.querySelector("[data-motion-label]").textContent=on?"Motion on":"Motion off";
      button.setAttribute("aria-pressed",String(!on));
      button.disabled=reduced.matches;
      button.title=reduced.matches?"Your browser requests reduced motion":"Toggle decorative motion";
    });
    if(!on||!window.gsap||!window.ScrollTrigger)return;
    const {gsap,ScrollTrigger}=window;
    gsap.registerPlugin(ScrollTrigger);
    if(desktop.matches && window.Lenis && route==="/"){
      lenis=new window.Lenis({autoRaf:true,duration:0.85,smoothWheel:true,anchors:false});
      lenis.on("scroll",ScrollTrigger.update);
    }
    context=gsap.context(()=>{
      if(window.scrollY<80 && !location.hash){
        const intro=gsap.timeline({defaults:{ease:"power3.out"}});
        const title=all(".lobby-panel:not([hidden]) .lobby-line > span");
        if(title.length){
          intro.from(title,{yPercent:105,duration:.75,stagger:.10,clearProps:"transform"})
            .from(".lobby-overline,.lobby-panel:not([hidden]) > p,.lobby-panel:not([hidden]) .lobby-readout,.lobby-actions",{y:10,opacity:0,duration:.51,stagger:.065,clearProps:"transform,opacity"},.20);
        }else{
          const entrances=all("[data-enter]");
          if(entrances.length)intro.from(entrances,{y:15,opacity:0,duration:.64,stagger:.09,clearProps:"all"});
        }
      }
      buildLobbyTimeline(gsap);
      all("[data-reveal]").forEach(el=>{
        if(el.getBoundingClientRect().top<window.innerHeight*.91)return;
        const dir=el.dataset.reveal;
        const x=tiny.matches?0:dir==="left"?-27:dir==="right"?27:0;
        const y=dir==="down"?-18:dir==="up"||tiny.matches?20:0;
        gsap.from(el,{x,y,opacity:0,duration:.65,ease:"power3.out",clearProps:"transform,opacity",scrollTrigger:{trigger:el,start:"top 94%",once:true}});
      });
      const receptionBars=all(".reception-card .bar-booked,.reception-card .bar-forecast");
      const corridorRooms=all(".decision-panel .plan-room");
      if(receptionBars.length)gsap.from(receptionBars,{
        scaleX:0,duration:.55,stagger:.10,ease:"power2.out",clearProps:"transform",
        scrollTrigger:{trigger:".reception-card",start:"top 89%",once:true}
      });
      if(corridorRooms.length)gsap.from(corridorRooms,{
        opacity:.15,duration:.45,stagger:.015,ease:"power2.out",clearProps:"opacity",
        scrollTrigger:{trigger:".decision-panel .plan",start:"top 91%",once:true}
      });
      if(desktop.matches){
        all(".scene-plate[data-camera]").forEach(camera=>{
          gsap.fromTo(camera,{scale:1.15,yPercent:-2},{scale:1.02,yPercent:1,ease:"none",scrollTrigger:{trigger:camera.parentElement,start:"top bottom",end:"bottom top",scrub:.75}});
        });
        const lift=one(".lift-frame");
        if(lift){
          gsap.fromTo(".lift-gate",{scaleX:.91,opacity:.88},{scaleX:0,opacity:0,ease:"power2.inOut",scrollTrigger:{trigger:lift,start:"top 88%",end:"top 58%",scrub:.7}});
        }
        if(rail&&travel()>20){
          rail.classList.add("animated-rail");
          const tween=gsap.to(trackEl,{x:()=>-travel(),ease:"none",scrollTrigger:{trigger:"#directory",start:()=>one("#directory").offsetHeight>innerHeight-70?"bottom bottom":"top 74px",end:()=>"+="+Math.min(610,280+travel()),pin:true,scrub:.65,invalidateOnRefresh:true,onUpdate:self=>progress(self.progress)}});
          railTrigger=tween.scrollTrigger;
        }
      }
    });
  };
  motionControls.forEach(button=>button.addEventListener("click",()=>{
    off=!off;
    sessionWrite("roomblock_motion",off?"off":"on");
    animate();
  }));
  reduced.addEventListener("change",animate);
  desktop.addEventListener("change",animate);
  lobbyPinMedia.addEventListener("change",animate);
  if(rail){
    const scrollRail=delta=>{
      if(railTrigger){
        const target=Math.max(0,Math.min(1,railTrigger.progress+delta));
        const y=railTrigger.start+(railTrigger.end-railTrigger.start)*target;
        scrollToPosition(y);
      }else{
        rail.scrollBy({left:delta*(trackEl.firstElementChild.offsetWidth+18)*4,behavior:off||reduced.matches?"instant":"smooth"});
      }
    };
    all("[data-rail-step]").forEach(button=>button.addEventListener("click",()=>scrollRail(Number(button.dataset.railStep)*.34)));
    rail.addEventListener("scroll",()=>{if(!railTrigger)progress(travel() ? rail.scrollLeft/travel() : 1);});
    trackEl.addEventListener("focusin",event=>{
      if(!railTrigger||!event.target.matches(":focus-visible"))return;
      const card=event.target.closest(".offer");
      const rect=card.getBoundingClientRect();
      const bounds=rail.getBoundingClientRect();
      if(rect.left>=bounds.left && rect.right<=bounds.right+2)return;
      const p=Math.max(0,Math.min(1,(card.offsetLeft-trackEl.firstElementChild.offsetLeft)/travel()));
      window.scrollTo({top:railTrigger.start+(railTrigger.end-railTrigger.start)*p,behavior:"instant"});
      window.ScrollTrigger.update();
    });
  }
  animate();
})();
