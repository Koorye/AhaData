import{o as ec,a as rc,r as N,d as S,b as i,c as l,n as F,u as e,e as c,F as _,f as I,t as n,g as k,T as lc,w as tc,h as B,i as X,j as R,k as ac,l as C,_ as H,m as nc,p as G,q as w,s as oc,v as sc,x as yc,y as xc,z as pc,A as dc,B as mc}from"./base-CIU2rGVW.js";const v={name:"AhaData",group:"AhaData Group",byline:"BAAI · AhaData Group",email:"gcyao1@baai.ac.cn",github:"https://github.com/FlagOpen",humancoin:"https://flagopen.github.io/HumanCOIN/",robocoin:"https://flagopen.github.io/RoboCOIN/",dataManager:"https://flagopen.github.io/HumanCOIN-DataManager",robocoinRepo:"https://github.com/FlagOpen/RoboCOIN",robocoinPaper:"https://arxiv.org/abs/2511.17441",robocoinDownload:"https://flagopen.github.io/RoboCOIN-DataManager/",humancoinRepo:"https://github.com/FlagOpen/HumanCOIN",humancoinDoc:"https://flagopen.github.io/HumanCOIN-Doc/",arxiv:"https://arxiv.org/abs/2611.26434",baai:"https://www.baai.ac.cn/"},O={skip:{en:"Skip to content",zh:"跳到正文"},menu:{en:"Open menu",zh:"打开菜单"},closeMenu:{en:"Close menu",zh:"关闭菜单"},sections:{en:"Sections",zh:"页面导航"},github:{en:"AhaData on GitHub",zh:"AhaData 的 GitHub"},themeToDark:{en:"Switch to dark theme",zh:"切换到深色主题"},themeToLight:{en:"Switch to light theme",zh:"切换到浅色主题"},language:{en:"Switch to Chinese",zh:"Switch to English"},toTop:{en:"Back to top",zh:"回到顶部"}},Z=[{id:"data",label:{en:"Data",zh:"数据"}},{id:"impact",label:{en:"Impact",zh:"影响"}},{id:"member",label:{en:"Member",zh:"成员"}},{id:"partners",label:{en:"Partners",zh:"合作"}}],$={kicker:"BAAI · AHADATA GROUP",title:{en:"A team for human and robot data.",zh:"一个做人类与机器人数据的团队。"},lede:{en:"AhaData Group is a research team at BAAI. We build HumanCOIN and RoboCOIN — the physiological and physical sides of manipulation, recorded under one protocol.",zh:"AhaData Group 是 BAAI 的一支研究团队。我们构建 HumanCOIN 与 RoboCOIN，记录操作中人的生理侧与真机的物理侧，并让它们共用一套协议。"},philosophy:{en:"Real robot + human · Physical + physiological",zh:"真机 + 人类 · 物理 + 生理"},visit:{en:"Visit site",zh:"访问站点"},hoverHint:{en:"Hover for film",zh:"悬停看片"},filmLabel:{en:"Dataset film",zh:"数据影片"},axis:{left:{en:"Human · Physiological",zh:"人 · 生理"},right:{en:"Real robot · Physical",zh:"真机 · 物理"},center:{en:"One clock",zh:"一个时钟"}},ends:{human:{index:"01",name:"HumanCOIN",stat:"12,500 h",note:{en:"3 tiers · gaze · sEMG · EEG · glove",zh:"三层 · 注视 · 肌电 · 脑电 · 手套"},href:v.humancoin,media:{src:"film/humancoin-hover.mp4",poster:"film/humancoin-hover.jpg"}},robot:{index:"02",name:"RoboCOIN",stat:"180K+",note:{en:"15 platforms · 421 tasks · real robots",zh:"15 个平台 · 421 个任务 · 真机"},href:v.robocoin,media:{src:"film/robocoin-hover.mp4",poster:"film/robocoin-hover.jpg"}}}},uc={num:"01",kicker:{en:"Data",zh:"数据"},title:{en:"Two corpora, one loop.",zh:"两个数据集，一个闭环。"},aside:{en:"Human intent and robot execution, recorded under one protocol. Each corpus stands on its own; together they close the loop from intention to action.",zh:"人的意图与机器人的执行，在同一套采集协议下被记录。各自独立，合起来才构成从意图到动作的完整回路。"}},U={id:"humancoin",variant:"human",kicker:{en:"Corpus 01 — Human",zh:"数据集 01 — 人"},name:"HumanCOIN",lede:{en:"12,500 hours of egocentric manipulation with gaze, sEMG, EEG and glove kinematics — three tiers that make the intent behind an action observable.",zh:"12,500 小时第一人称操作数据，同步记录 gaze、sEMG、EEG 与手套运动学；三层信号让动作背后的意图变得可观测。"},stats:[{value:"12,500 h",label:{en:"Recording volume",zh:"录制时长"}},{value:"38",label:{en:"Scene classes",zh:"场景类别"}},{value:"3",label:{en:"Intent tiers",zh:"意图层级"}}],links:[{label:{en:"Site",zh:"站点"},href:v.humancoin,primary:!0,external:!0},{label:{en:"Paper",zh:"论文"},href:v.arxiv,external:!0},{label:{en:"Download",zh:"下载"},href:v.dataManager,external:!0},{label:{en:"GitHub",zh:"GitHub"},href:v.humancoinRepo,external:!0},{label:{en:"Doc",zh:"文档"},href:v.humancoinDoc,external:!0}],figure:{alt:{en:"HumanCOIN cover: a grid of first-person manipulation stills around the dataset wordmark",zh:"HumanCOIN 封面：第一人称操作画面组成的网格与数据集字标"},caption:{en:"Fig. 01 — First-person stills from the release",zh:"图 01 — 发布数据中的第一人称画面"},meta:"12,500 h · L1–L3"},src:"img/humancoin-cover.jpg"},W={id:"robocoin",variant:"robot",kicker:{en:"Corpus 02 — Robot",zh:"数据集 02 — 机器人"},name:"RoboCOIN",lede:{en:"An open-sourced bimanual manipulation corpus: 180,000+ real-world trajectories across 15 robot platforms, annotated at trajectory, segment and frame level.",zh:"开源双臂操作数据集：15 个机器人平台、180,000+ 条真实轨迹，按轨迹、片段、帧三级标注。"},stats:[{value:"180K+",label:{en:"Trajectories",zh:"真实轨迹"}},{value:"15",label:{en:"Platforms",zh:"机器人平台"}},{value:"16",label:{en:"Scenarios",zh:"场景"}}],links:[{label:{en:"Site",zh:"站点"},href:v.robocoin,primary:!0,external:!0},{label:{en:"Paper",zh:"论文"},href:v.robocoinPaper,external:!0},{label:{en:"Download",zh:"下载"},href:v.robocoinDownload,external:!0},{label:{en:"GitHub",zh:"GitHub"},href:v.robocoinRepo,external:!0}],figure:{alt:{en:"RoboCOIN wordmark on a pale plate",zh:"浅色版面上的 RoboCOIN 字标"},caption:{en:"Fig. 02 — One dot per 1,000 trajectories",zh:"图 02 — 每个点代表 1,000 条轨迹"},meta:"RoboCOIN · 2025"},plate:{logo:"img/robocoin-ink.png",logoAlt:"RoboCOIN",label:{en:"Multi-embodiment · open source",zh:"多本体 · 开源"},big:"180,000+",small:{en:"real-world trajectories",zh:"真实轨迹"},rows:[{en:"15 platforms",zh:"15 个平台"},{en:"16 scenarios",zh:"16 个场景"}]}},z={num:"02",kicker:{en:"Impact",zh:"影响"},title:{en:"Used, not just downloaded.",zh:"不只是被下载。"},aside:{en:"82 documented usages across VLA, WAM, world models and benchmarks — from Qwen and Samsung to Galbot, Baidu, Ant and Meta.",zh:"82 条已记录用法，覆盖 VLA、WAM、世界模型与评测基准；从 Qwen、三星，到银河通用、百度、蚂蚁和 Meta。"},cards:{downloads:{label:{en:"Downloads",zh:"下载"},note:{en:"Cumulative, 2026",zh:"累计下载，2026"}},map:{label:{en:"Registered use",zh:"使用登记"},note:{en:"909 registrations · 361 organizations · 63 countries & regions",zh:"909 条登记 · 361 家机构 · 63 个国家/地区"},hint:{en:"Hover a point for country · registrations",zh:"悬停查看国家代号 · 登记数"}},branches:{label:{en:"Documented research use",zh:"论文中的使用"},note:{en:"23 selected from the 82 documented usages",zh:"82 条已记录用法中精选 23 个"}}},branchLink:{en:"View all",zh:"查看全部"},allLink:{en:"All 82 documented usages",zh:"全部 82 条使用记录"}},P={num:"04",kicker:{en:"Member",zh:"成员"},title:{en:"The members.",zh:"成员。"},lede:{en:"Two leads at BAAI. 51 authors on HumanCOIN and 80+ on RoboCOIN; the papers carry the full lists.",zh:"两位负责人来自 BAAI。HumanCOIN 51 位作者、RoboCOIN 80+ 位作者；完整名单见论文。"},homeLabel:{en:"Homepage",zh:"主页"},members:[{name:"Guocai Yao",role:{en:"Team lead",zh:"团队负责人"},bio:{en:"Data access, collaboration and release logistics.",zh:"负责数据获取、合作与发布事务。"},email:v.email},{name:"Shihan Wu",role:{en:"Project lead",zh:"项目负责人"},bio:{en:"HumanCOIN and RoboCOIN. Data engine and manipulation learning.",zh:"HumanCOIN 与 RoboCOIN，关注数据引擎与操作学习。"},email:"shihan.wu.koorye@outlook.com",home:"https://koorye.github.io/home/"}]},L={num:"05",kicker:{en:"Partners",zh:"合作"},title:{en:"Built together.",zh:"一起完成。"},lede:{en:"12 universities and 34 companies. Four across, logos where available.",zh:"12 所高校、34 家企业。每排四个，优先使用机构 logo。"},groups:[{id:"universities",label:{en:"Universities",zh:"高校"},items:[{name:"Peking University",logo:"img/partners/pku.png",mark:"PKU"},{name:"University of Science and Technology of China",logo:"img/partners/ustc.png",mark:"USTC"},{name:"Tsinghua University",logo:"img/partners/thu.png",mark:"THU"},{name:"Fudan University",logo:"img/partners/fudan.png",mark:"FD"},{name:"Beihang University",logo:"img/partners/beihang.png",mark:"BUAA"},{name:"University of Electronic Science and Technology of China",logo:"img/partners/uestc.png",mark:"UESTC"},{name:"Beijing University of Posts and Telecommunications",logo:"img/partners/bupt.png",mark:"BUPT"},{name:"Renmin University of China",logo:"img/partners/ruc.png",mark:"RUC"},{name:"Huazhong University of Science and Technology",logo:"img/partners/hust.png",mark:"HUST"},{name:"Southwest Jiaotong University",logo:"img/partners/swjtu.png",mark:"SWJTU"},{name:"Stanford University",logo:"img/partners/stanford.png",mark:"SU"},{name:"University of California, Berkeley",logo:"img/partners/berkeley.png",mark:"UCB"}]},{id:"companies",label:{en:"Companies",zh:"企业"},items:[{name:"JD Cloud",logo:"img/partners/jdcloud.png",mark:"JD"},{name:"Maniformer",logo:"img/partners/mifeng.png",mark:"MF"},{name:"Ant Digital Technologies · Ant Group",logo:"img/companies/ant.png",mark:"AN"},{name:"Lightwheel AI",logo:"img/partners/guanglun.png",mark:"LW"},{name:"GenRobot AI",logo:"img/partners/jianzhi.png",mark:"GR"},{name:"GigaAI",logo:"img/partners/jijia.png",mark:"GIGA"},{name:"BODEN AI",logo:"img/partners/boden.png",mark:"BDN"},{name:"Anyverse Dynamics",logo:"img/partners/wujie.png",mark:"AV"},{name:"ATTA Labs",logo:"img/partners/qiyi.png",mark:"ATTA"},{name:"Gentelli Robots",logo:"img/partners/jiazi.png",mark:"GT"},{name:"HuaZhi.AI",logo:"img/partners/huazhi.png",mark:"HZ"},{name:"ArcheBase",logo:"img/partners/zhiyu.png",mark:"AB"},{name:"IO-AI Tech",logo:"img/partners/ioai.png",mark:"IO"},{name:"Magine AI",logo:"img/partners/maiqing.png",mark:"MG"},{name:"DamonGroup",logo:"img/partners/damon.png",mark:"DG"},{name:"LuMiWorld",logo:"img/partners/lingmei.png",mark:"LM"},{name:"PRT",logo:"img/partners/purity.png",mark:"PRT"},{name:"Synapath",logo:"img/partners/shutu.png",mark:"SP"},{name:"TARS",logo:"img/partners/tashi.png",mark:"TARS"},{name:"SynapX",logo:"img/partners/octopus.png",mark:"SX"},{name:"LIVSYN",logo:"img/partners/lingsheng.png",mark:"LS"},{name:"SomaxLeap",logo:"img/partners/zhiyue.png",mark:"SL"},{name:"Omni-Intelligence",logo:"img/partners/quanyu.png",mark:"OI"},{name:"Fistar",logo:"img/partners/feiyuxing.png",mark:"FS"},{name:"Galbot",logo:"img/partners/galbot.png",mark:"G"},{name:"Galaxea",logo:"img/partners/galaxea.png",mark:"GX"},{name:"LEJU Robotics",logo:"img/partners/leju.png",mark:"LEJU"},{name:"Agilex Robotics",logo:"img/partners/agilex.png",mark:"AGX"},{name:"Tianqing",logo:"img/partners/tianqing.png",mark:"TQ"},{name:"AI2 Robotics",logo:"img/partners/ai2.png",mark:"AI2"},{name:"Realman Intelligent",logo:"img/partners/realman.png",mark:"RM"},{name:"Booster Robotics",logo:"img/partners/booster.png",mark:"BTR"},{name:"PsiBot",logo:"img/partners/psibot.png",mark:"PSI"},{name:"DORA Community",logo:"img/partners/dora.png",mark:"DORA"}]}],host:{en:"Hosted at BAAI · Beijing",zh:"由 BAAI 支持 · 北京"},source:{en:"Names and logos compiled from the HumanCOIN and RoboCOIN project pages.",zh:"名单与 logo 整理自 HumanCOIN、RoboCOIN 项目页。"}},j={tagline:{en:"Human and robot manipulation data, made observable.",zh:"让人类与机器人的操作数据变得可观测。"},linksLabel:{en:"Elsewhere",zh:"其他"},links:[{label:{en:"HumanCOIN",zh:"HumanCOIN"},href:v.humancoin,external:!0},{label:{en:"RoboCOIN",zh:"RoboCOIN"},href:v.robocoin,external:!0},{label:{en:"GitHub",zh:"GitHub"},href:v.github,external:!0}],rights:{en:"Human intent, robot action.",zh:"人的意图，机器人的动作。"}};function gc(t){const r=N(""),d=N(0),o=N(!0);let a=!1;function y(){a=!1;const x=window.scrollY+window.innerHeight*.35;let g="";for(const M of t){const f=document.getElementById(M);if(!f)continue;f.getBoundingClientRect().top+window.scrollY<=x&&(g=M)}r.value=g;const m=document.documentElement.scrollHeight-window.innerHeight;d.value=m>0?Math.min(1,Math.max(0,window.scrollY/m)):0,o.value=window.scrollY<8}function p(){a||(a=!0,requestAnimationFrame(y))}return ec(()=>{y(),window.addEventListener("scroll",p,{passive:!0}),window.addEventListener("resize",p)}),rc(()=>{window.removeEventListener("scroll",p),window.removeEventListener("resize",p)}),{active:r,progress:d,atTop:o}}const hc={class:"nav__inner"},_c=["aria-label"],vc=["aria-label"],bc=["href","aria-current"],kc={class:"nav__actions"},fc=["href","aria-label"],Ac=["aria-label","title"],$c={key:0,viewBox:"0 0 16 16",width:"15",height:"15",fill:"none",stroke:"currentColor","stroke-width":"1.1","aria-hidden":"true"},wc={key:1,viewBox:"0 0 16 16",width:"15",height:"15",fill:"none",stroke:"currentColor","stroke-width":"1.1","aria-hidden":"true"},Ic=["aria-label"],Mc=["aria-label","aria-expanded"],zc={key:0,viewBox:"0 0 24 24",width:"19",height:"19",fill:"none",stroke:"currentColor","stroke-width":"1.4","aria-hidden":"true"},Cc={key:1,viewBox:"0 0 24 24",width:"19",height:"19",fill:"none",stroke:"currentColor","stroke-width":"1.4","aria-hidden":"true"},Sc={key:0,id:"mobile-menu",class:"nav__mobile"},Rc=["href","aria-current"],Tc="img/baai-mark.png",Hc=S({__name:"SiteNav",setup(t){const{t:r,isZh:d,toggle:o}=R(),{resolved:a,toggle:y}=ac(),{active:p,progress:x,atTop:g}=gc(Z.map(T=>T.id)),h=v.github,m=N(!1),M=C(()=>r(a.value==="dark"?O.themeToLight:O.themeToDark)),f=C(()=>d.value?"EN":"中文");function b(){m.value=!1}function s(T){T.key==="Escape"&&b()}return ec(()=>document.addEventListener("keydown",s)),rc(()=>document.removeEventListener("keydown",s)),(T,u)=>(i(),l("header",{class:F(["nav",{"is-scrolled":!e(g)}])},[c("div",hc,[c("a",{class:"nav__brand",href:"#top","aria-label":`${e(v).group} home`},[c("img",{class:"nav__logo",src:Tc,alt:"BAAI"}),u[3]||(u[3]=c("span",{class:"nav__rule","aria-hidden":"true"},null,-1)),u[4]||(u[4]=c("span",{class:"nav__name"},"AhaData",-1)),u[5]||(u[5]=c("span",{class:"nav__group"},"GROUP",-1))],8,_c),c("nav",{class:"nav__links","aria-label":e(r)(e(O).sections)},[(i(!0),l(_,null,I(e(Z),A=>(i(),l("a",{key:A.id,href:`#${A.id}`,class:F({"is-active":e(p)===A.id}),"aria-current":e(p)===A.id?"true":void 0},n(e(r)(A.label)),11,bc))),128))],8,vc),c("div",kc,[c("a",{class:"nav__icon nav__icon--github",href:e(h),target:"_blank",rel:"noopener noreferrer","aria-label":e(r)(e(O).github)},[...u[6]||(u[6]=[c("svg",{viewBox:"0 0 16 16",width:"17",height:"17",fill:"currentColor","aria-hidden":"true"},[c("path",{d:"M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z"})],-1)])],8,fc),c("button",{class:"nav__icon",type:"button","aria-label":M.value,title:M.value,onClick:u[0]||(u[0]=(...A)=>e(y)&&e(y)(...A))},[e(a)==="dark"?(i(),l("svg",$c,[...u[7]||(u[7]=[c("circle",{cx:"8",cy:"8",r:"3.1"},null,-1),c("path",{d:"M8 1.4v1.7M8 12.9v1.7M1.4 8h1.7M12.9 8h1.7M3.3 3.3l1.2 1.2M11.5 11.5l1.2 1.2M3.3 12.7l1.2-1.2M11.5 4.5l1.2-1.2"},null,-1)])])):(i(),l("svg",wc,[...u[8]||(u[8]=[c("path",{d:"M13.2 9.8A5.6 5.6 0 0 1 6.2 2.8a5.6 5.6 0 1 0 7 7z"},null,-1)])]))],8,Ac),c("button",{class:"nav__lang",type:"button","aria-label":e(r)(e(O).language),onClick:u[1]||(u[1]=(...A)=>e(o)&&e(o)(...A))},n(f.value),9,Ic),c("button",{class:"nav__icon nav__menu",type:"button","aria-label":m.value?e(r)(e(O).closeMenu):e(r)(e(O).menu),"aria-expanded":m.value,"aria-controls":"mobile-menu",onClick:u[2]||(u[2]=A=>m.value=!m.value)},[m.value?(i(),l("svg",Cc,[...u[10]||(u[10]=[c("path",{d:"M6 6l12 12M18 6 6 18","stroke-linecap":"round"},null,-1)])])):(i(),l("svg",zc,[...u[9]||(u[9]=[c("path",{d:"M4 7h16M4 12h16M4 17h16","stroke-linecap":"round"},null,-1)])]))],8,Mc)])]),k(lc,{name:"menu"},{default:tc(()=>[m.value?(i(),l("div",Sc,[(i(!0),l(_,null,I(e(Z),A=>(i(),l("a",{key:A.id,href:`#${A.id}`,"aria-current":e(p)===A.id?"true":void 0,onClick:b},n(e(r)(A.label)),9,Rc))),128))])):B("",!0)]),_:1}),c("div",{class:"nav__progress",style:X({transform:`scaleX(${e(x)})`}),"aria-hidden":"true"},null,4)],2))}}),Oc=H(Hc,[["__scopeId","data-v-eb4617a8"]]),Nc={id:"top",class:"hero"},Bc={class:"shell hero__inner"},Lc={class:"kicker"},Dc={class:"hero__head"},Pc={class:"hero__title"},Ec={class:"hero__lede"},Gc={class:"compare__labels"},Uc={class:"compare__label compare__label--human"},Vc={class:"compare__label compare__label--robot"},Fc={class:"axis"},Wc={class:"axis__label"},jc={class:"compare__panels"},Kc=["href"],Jc=["src","poster"],Xc={class:"panel__content"},qc={class:"panel__top"},Yc={class:"panel__index"},Zc={class:"panel__name"},Qc={class:"panel__stat"},ce={class:"panel__note"},ee={class:"panel__link"},re={class:"panel__hint","aria-hidden":"true"},ne={class:"panel__film","aria-hidden":"true"},ie=["href"],le=["src","poster"],te={class:"panel__content"},ae={class:"panel__top"},oe={class:"panel__index"},se={class:"panel__name"},ye={class:"panel__stat"},xe={class:"panel__note"},pe={class:"panel__link"},de={class:"panel__hint","aria-hidden":"true"},me={class:"panel__film","aria-hidden":"true"},ue={class:"compare__philosophy"},ge=S({__name:"HeroSection",setup(t){const{t:r}=R(),d=N(null),o=N(null),a=N(null),y=N(!1);let p;const x=$.ends.human,g=$.ends.robot;function h(){o.value?.pause(),a.value?.pause()}function m(b){if(d.value=b,y.value){h();return}const s=b==="human"?o.value:a.value;if((b==="human"?a.value:o.value)?.pause(),!!s){try{s.currentTime=0}catch{}s.play().catch(()=>{})}}function M(){d.value=null,h()}function f(b){y.value=b.matches,b.matches&&h()}return ec(()=>{p=window.matchMedia("(prefers-reduced-motion: reduce)"),y.value=p.matches,p.addEventListener("change",f)}),rc(()=>{p?.removeEventListener("change",f),h()}),(b,s)=>{const T=nc("reveal");return i(),l("section",Nc,[c("div",Bc,[c("p",Lc,n(e($).kicker),1),c("div",Dc,[G((i(),l("h1",Pc,[w(n(e(r)(e($).title)),1)])),[[T]]),G((i(),l("p",Ec,[w(n(e(r)(e($).lede)),1)])),[[T,90]])]),G((i(),l("div",{class:F(["compare",{"is-human":d.value==="human","is-robot":d.value==="robot"}]),onMouseleave:M},[c("div",Gc,[c("span",Uc,n(e(r)(e($).axis.left)),1),c("span",Vc,n(e(r)(e($).axis.right)),1)]),c("div",Fc,[s[4]||(s[4]=c("span",{class:"axis__line","aria-hidden":"true"},null,-1)),s[5]||(s[5]=c("span",{class:"axis__dot axis__dot--human","aria-hidden":"true"},null,-1)),s[6]||(s[6]=c("span",{class:"axis__dot axis__dot--robot","aria-hidden":"true"},null,-1)),c("span",Wc,n(e(r)(e($).axis.center)),1)]),c("div",jc,[c("a",{class:"panel panel--human",href:e(x).href,target:"_blank",rel:"noopener noreferrer",onMouseenter:s[0]||(s[0]=u=>m("human")),onMouseleave:M,onFocus:s[1]||(s[1]=u=>m("human")),onBlur:M},[c("span",{class:"panel__media","aria-hidden":"true",style:X({backgroundImage:`url(${e(x).media.poster})`})},[c("video",{ref_key:"humanVideo",ref:o,class:"panel__video",src:e(x).media.src,poster:e(x).media.poster,muted:"",loop:"",playsinline:"",preload:"none",tabindex:"-1","aria-hidden":"true"},null,8,Jc),s[7]||(s[7]=c("span",{class:"panel__scrim"},null,-1))],4),c("span",Xc,[c("span",qc,[c("span",Yc,n(e(x).index),1),c("span",Zc,n(e(x).name),1),c("span",Qc,n(e(x).stat),1)]),c("span",ce,n(e(r)(e(x).note)),1),c("span",ee,[w(n(e(r)(e($).visit))+" ",1),s[8]||(s[8]=c("span",{"aria-hidden":"true"},"↗",-1))])]),s[10]||(s[10]=c("span",{class:"panel__play","aria-hidden":"true"},null,-1)),c("span",re,n(e(r)(e($).hoverHint)),1),c("span",ne,[s[9]||(s[9]=c("span",{class:"panel__pulse"},null,-1)),w(n(e(r)(e($).filmLabel)),1)])],40,Kc),c("a",{class:"panel panel--robot",href:e(g).href,target:"_blank",rel:"noopener noreferrer",onMouseenter:s[2]||(s[2]=u=>m("robot")),onMouseleave:M,onFocus:s[3]||(s[3]=u=>m("robot")),onBlur:M},[c("span",{class:"panel__media","aria-hidden":"true",style:X({backgroundImage:`url(${e(g).media.poster})`})},[c("video",{ref_key:"robotVideo",ref:a,class:"panel__video",src:e(g).media.src,poster:e(g).media.poster,muted:"",loop:"",playsinline:"",preload:"none",tabindex:"-1","aria-hidden":"true"},null,8,le),s[11]||(s[11]=c("span",{class:"panel__scrim"},null,-1))],4),c("span",te,[c("span",ae,[c("span",oe,n(e(g).index),1),c("span",se,n(e(g).name),1),c("span",ye,n(e(g).stat),1)]),c("span",xe,n(e(r)(e(g).note)),1),c("span",pe,[w(n(e(r)(e($).visit))+" ",1),s[12]||(s[12]=c("span",{"aria-hidden":"true"},"↗",-1))])]),s[14]||(s[14]=c("span",{class:"panel__play","aria-hidden":"true"},null,-1)),c("span",de,n(e(r)(e($).hoverHint)),1),c("span",me,[s[13]||(s[13]=c("span",{class:"panel__pulse"},null,-1)),w(n(e(r)(e($).filmLabel)),1)])],40,ie)]),c("p",ue,n(e(r)(e($).philosophy)),1)],34)),[[T,160]])])])}}}),he=H(ge,[["__scopeId","data-v-41580c01"]]),_e={class:"section__head"},ve={class:"kicker section__kicker"},be={key:0,class:"section__num"},ke={class:"section__title"},fe={key:0,class:"section__aside"},Ae={key:0},$e=S({__name:"SectionHead",props:{num:{},kicker:{},title:{},aside:{}},setup(t){const{t:r}=R();return(d,o)=>(i(),l("header",_e,[c("p",ve,[t.num?(i(),l("span",be,n(t.num)+" /",1)):B("",!0),c("span",null,n(e(r)(t.kicker)),1)]),c("h2",ke,n(e(r)(t.title)),1),t.aside||d.$slots.aside?(i(),l("div",fe,[oc(d.$slots,"aside",{},()=>[t.aside?(i(),l("p",Ae,n(e(r)(t.aside)),1)):B("",!0)])])):B("",!0)]))}}),Y=H($e,[["__scopeId","data-v-b4dd4d0b"]]),we={class:"corpus__text"},Ie={class:"corpus__kicker"},Me={class:"corpus__name"},ze={class:"corpus__lede"},Ce={class:"corpus__stats"},Se={class:"corpus__links"},Re=["href","target","rel"],Te=["href","target","rel"],He=S({__name:"CorpusText",props:{corpus:{}},setup(t){const{t:r}=R();return(d,o)=>(i(),l("div",we,[c("p",Ie,n(e(r)(t.corpus.kicker)),1),c("h3",Me,n(t.corpus.name),1),c("p",ze,n(e(r)(t.corpus.lede)),1),c("dl",Ce,[(i(!0),l(_,null,I(t.corpus.stats,a=>(i(),l("div",{key:a.value,class:"corpus__stat"},[c("dt",null,n(e(r)(a.label)),1),c("dd",null,n(a.value),1)]))),128))]),c("div",Se,[(i(!0),l(_,null,I(t.corpus.links,a=>(i(),l(_,{key:a.href},[a.primary?(i(),l("a",{key:0,class:"btn btn--sm btn--primary",href:a.href,target:a.external?"_blank":void 0,rel:a.external?"noopener noreferrer":void 0},[w(n(e(r)(a.label)),1),o[0]||(o[0]=c("span",{class:"btn__arrow","aria-hidden":"true"},"↗",-1))],8,Re)):(i(),l("a",{key:1,class:"tlink",href:a.href,target:a.external?"_blank":void 0,rel:a.external?"noopener noreferrer":void 0},[w(n(e(r)(a.label)),1),o[1]||(o[1]=c("span",{"aria-hidden":"true"},"↗",-1))],8,Te))],64))),128))])]))}}),ic=H(He,[["__scopeId","data-v-8abdbab1"]]),Oe={class:"plate"},Ne={class:"plate__top"},Be=["src","alt"],Le={class:"plate__label"},De={class:"plate__bottom"},Pe={class:"plate__big"},Ee={class:"plate__rows"},Ge=S({__name:"RobotPlate",props:{plate:{}},setup(t){const{t:r}=R();return(d,o)=>(i(),l("div",Oe,[o[0]||(o[0]=c("span",{class:"plate__dots","aria-hidden":"true"},null,-1)),c("div",Ne,[c("img",{class:"plate__logo",src:t.plate.logo,alt:t.plate.logoAlt},null,8,Be),c("p",Le,n(e(r)(t.plate.label)),1)]),c("div",De,[c("p",Pe,[w(n(t.plate.big),1),c("span",null,n(e(r)(t.plate.small)),1)]),c("p",Ee,[(i(!0),l(_,null,I(t.plate.rows,a=>(i(),l("span",{key:a.en},n(e(r)(a)),1))),128))])])]))}}),Ue=H(Ge,[["__scopeId","data-v-6bf6f112"]]),Ve={id:"data",class:"section data"},Fe={class:"shell"},We={class:"corpus"},je={class:"corpus__figure"},Ke={class:"corpus__img"},Je=["src","alt"],Xe={class:"corpus corpus--reverse"},qe={class:"corpus__figure"},Ye=S({__name:"CorporaSection",setup(t){const{t:r}=R();return(d,o)=>{const a=nc("reveal");return i(),l("section",Ve,[c("div",Fe,[k(Y,sc(yc(e(uc))),null,16),G((i(),l("article",We,[k(ic,{corpus:e(U)},null,8,["corpus"]),c("figure",je,[c("div",Ke,[c("img",{src:e(U).src,alt:e(r)(e(U).figure.alt),width:"1200",height:"630",loading:"lazy"},null,8,Je)]),c("figcaption",null,[c("span",null,n(e(r)(e(U).figure.caption)),1),c("span",null,n(e(U).figure.meta),1)])])])),[[a]]),G((i(),l("article",Xe,[c("figure",qe,[k(Ue,{plate:e(W).plate},null,8,["plate"]),c("figcaption",null,[c("span",null,n(e(r)(e(W).figure.caption)),1),c("span",null,n(e(W).figure.meta),1)])]),k(ic,{corpus:e(W)},null,8,["corpus"])])),[[a]])])])}}}),Ze=H(Ye,[["__scopeId","data-v-d45539e2"]]),Qe=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 720 300" role="img" aria-labelledby="usage-map-title">
<title id="usage-map-title">RoboCOIN registrations by country: 63 countries and regions. Hover a point for its country code and registration count.</title>
<g class="map-grid">
<line x1="0" y1="235.0" x2="720" y2="235.0" />
<line x1="0" y1="175.0" x2="720" y2="175.0" />
<line x1="0" y1="115.0" x2="720" y2="115.0" />
<line x1="0" y1="55.0" x2="720" y2="55.0" />
<line x1="120.0" y1="0" x2="120.0" y2="290" />
<line x1="240.0" y1="0" x2="240.0" y2="290" />
<line x1="360.0" y1="0" x2="360.0" y2="290" />
<line x1="480.0" y1="0" x2="480.0" y2="290" />
<line x1="600.0" y1="0" x2="600.0" y2="290" />
</g>
<g class="map-land">
<circle cx="196" cy="9" r="1.35" />
<circle cx="204" cy="9" r="1.35" />
<circle cx="212" cy="9" r="1.35" />
<circle cx="220" cy="9" r="1.35" />
<circle cx="228" cy="9" r="1.35" />
<circle cx="236" cy="9" r="1.35" />
<circle cx="268" cy="9" r="1.35" />
<circle cx="276" cy="9" r="1.35" />
<circle cx="284" cy="9" r="1.35" />
<circle cx="292" cy="9" r="1.35" />
<circle cx="300" cy="9" r="1.35" />
<circle cx="308" cy="9" r="1.35" />
<circle cx="316" cy="9" r="1.35" />
<circle cx="140" cy="17" r="1.35" />
<circle cx="156" cy="17" r="1.35" />
<circle cx="164" cy="17" r="1.35" />
<circle cx="172" cy="17" r="1.35" />
<circle cx="180" cy="17" r="1.35" />
<circle cx="188" cy="17" r="1.35" />
<circle cx="196" cy="17" r="1.35" />
<circle cx="204" cy="17" r="1.35" />
<circle cx="228" cy="17" r="1.35" />
<circle cx="236" cy="17" r="1.35" />
<circle cx="244" cy="17" r="1.35" />
<circle cx="252" cy="17" r="1.35" />
<circle cx="260" cy="17" r="1.35" />
<circle cx="268" cy="17" r="1.35" />
<circle cx="276" cy="17" r="1.35" />
<circle cx="284" cy="17" r="1.35" />
<circle cx="292" cy="17" r="1.35" />
<circle cx="300" cy="17" r="1.35" />
<circle cx="308" cy="17" r="1.35" />
<circle cx="316" cy="17" r="1.35" />
<circle cx="388" cy="17" r="1.35" />
<circle cx="396" cy="17" r="1.35" />
<circle cx="556" cy="17" r="1.35" />
<circle cx="564" cy="17" r="1.35" />
<circle cx="132" cy="25" r="1.35" />
<circle cx="140" cy="25" r="1.35" />
<circle cx="172" cy="25" r="1.35" />
<circle cx="180" cy="25" r="1.35" />
<circle cx="188" cy="25" r="1.35" />
<circle cx="196" cy="25" r="1.35" />
<circle cx="252" cy="25" r="1.35" />
<circle cx="260" cy="25" r="1.35" />
<circle cx="268" cy="25" r="1.35" />
<circle cx="276" cy="25" r="1.35" />
<circle cx="284" cy="25" r="1.35" />
<circle cx="292" cy="25" r="1.35" />
<circle cx="300" cy="25" r="1.35" />
<circle cx="308" cy="25" r="1.35" />
<circle cx="316" cy="25" r="1.35" />
<circle cx="476" cy="25" r="1.35" />
<circle cx="540" cy="25" r="1.35" />
<circle cx="548" cy="25" r="1.35" />
<circle cx="556" cy="25" r="1.35" />
<circle cx="564" cy="25" r="1.35" />
<circle cx="572" cy="25" r="1.35" />
<circle cx="580" cy="25" r="1.35" />
<circle cx="644" cy="25" r="1.35" />
<circle cx="44" cy="33" r="1.35" />
<circle cx="52" cy="33" r="1.35" />
<circle cx="60" cy="33" r="1.35" />
<circle cx="124" cy="33" r="1.35" />
<circle cx="132" cy="33" r="1.35" />
<circle cx="140" cy="33" r="1.35" />
<circle cx="148" cy="33" r="1.35" />
<circle cx="172" cy="33" r="1.35" />
<circle cx="180" cy="33" r="1.35" />
<circle cx="188" cy="33" r="1.35" />
<circle cx="196" cy="33" r="1.35" />
<circle cx="204" cy="33" r="1.35" />
<circle cx="212" cy="33" r="1.35" />
<circle cx="220" cy="33" r="1.35" />
<circle cx="252" cy="33" r="1.35" />
<circle cx="260" cy="33" r="1.35" />
<circle cx="268" cy="33" r="1.35" />
<circle cx="276" cy="33" r="1.35" />
<circle cx="284" cy="33" r="1.35" />
<circle cx="292" cy="33" r="1.35" />
<circle cx="300" cy="33" r="1.35" />
<circle cx="308" cy="33" r="1.35" />
<circle cx="316" cy="33" r="1.35" />
<circle cx="412" cy="33" r="1.35" />
<circle cx="468" cy="33" r="1.35" />
<circle cx="500" cy="33" r="1.35" />
<circle cx="508" cy="33" r="1.35" />
<circle cx="516" cy="33" r="1.35" />
<circle cx="524" cy="33" r="1.35" />
<circle cx="532" cy="33" r="1.35" />
<circle cx="540" cy="33" r="1.35" />
<circle cx="548" cy="33" r="1.35" />
<circle cx="556" cy="33" r="1.35" />
<circle cx="564" cy="33" r="1.35" />
<circle cx="572" cy="33" r="1.35" />
<circle cx="580" cy="33" r="1.35" />
<circle cx="588" cy="33" r="1.35" />
<circle cx="596" cy="33" r="1.35" />
<circle cx="604" cy="33" r="1.35" />
<circle cx="612" cy="33" r="1.35" />
<circle cx="620" cy="33" r="1.35" />
<circle cx="628" cy="33" r="1.35" />
<circle cx="636" cy="33" r="1.35" />
<circle cx="644" cy="33" r="1.35" />
<circle cx="652" cy="33" r="1.35" />
<circle cx="660" cy="33" r="1.35" />
<circle cx="668" cy="33" r="1.35" />
<circle cx="676" cy="33" r="1.35" />
<circle cx="4" cy="41" r="1.35" />
<circle cx="12" cy="41" r="1.35" />
<circle cx="36" cy="41" r="1.35" />
<circle cx="44" cy="41" r="1.35" />
<circle cx="52" cy="41" r="1.35" />
<circle cx="60" cy="41" r="1.35" />
<circle cx="68" cy="41" r="1.35" />
<circle cx="76" cy="41" r="1.35" />
<circle cx="84" cy="41" r="1.35" />
<circle cx="92" cy="41" r="1.35" />
<circle cx="100" cy="41" r="1.35" />
<circle cx="108" cy="41" r="1.35" />
<circle cx="116" cy="41" r="1.35" />
<circle cx="124" cy="41" r="1.35" />
<circle cx="132" cy="41" r="1.35" />
<circle cx="140" cy="41" r="1.35" />
<circle cx="148" cy="41" r="1.35" />
<circle cx="156" cy="41" r="1.35" />
<circle cx="164" cy="41" r="1.35" />
<circle cx="172" cy="41" r="1.35" />
<circle cx="180" cy="41" r="1.35" />
<circle cx="188" cy="41" r="1.35" />
<circle cx="220" cy="41" r="1.35" />
<circle cx="228" cy="41" r="1.35" />
<circle cx="236" cy="41" r="1.35" />
<circle cx="260" cy="41" r="1.35" />
<circle cx="268" cy="41" r="1.35" />
<circle cx="276" cy="41" r="1.35" />
<circle cx="284" cy="41" r="1.35" />
<circle cx="388" cy="41" r="1.35" />
<circle cx="396" cy="41" r="1.35" />
<circle cx="404" cy="41" r="1.35" />
<circle cx="412" cy="41" r="1.35" />
<circle cx="420" cy="41" r="1.35" />
<circle cx="428" cy="41" r="1.35" />
<circle cx="436" cy="41" r="1.35" />
<circle cx="452" cy="41" r="1.35" />
<circle cx="460" cy="41" r="1.35" />
<circle cx="468" cy="41" r="1.35" />
<circle cx="476" cy="41" r="1.35" />
<circle cx="484" cy="41" r="1.35" />
<circle cx="492" cy="41" r="1.35" />
<circle cx="500" cy="41" r="1.35" />
<circle cx="508" cy="41" r="1.35" />
<circle cx="516" cy="41" r="1.35" />
<circle cx="524" cy="41" r="1.35" />
<circle cx="532" cy="41" r="1.35" />
<circle cx="540" cy="41" r="1.35" />
<circle cx="548" cy="41" r="1.35" />
<circle cx="556" cy="41" r="1.35" />
<circle cx="564" cy="41" r="1.35" />
<circle cx="572" cy="41" r="1.35" />
<circle cx="580" cy="41" r="1.35" />
<circle cx="588" cy="41" r="1.35" />
<circle cx="596" cy="41" r="1.35" />
<circle cx="604" cy="41" r="1.35" />
<circle cx="612" cy="41" r="1.35" />
<circle cx="620" cy="41" r="1.35" />
<circle cx="628" cy="41" r="1.35" />
<circle cx="636" cy="41" r="1.35" />
<circle cx="644" cy="41" r="1.35" />
<circle cx="652" cy="41" r="1.35" />
<circle cx="660" cy="41" r="1.35" />
<circle cx="668" cy="41" r="1.35" />
<circle cx="676" cy="41" r="1.35" />
<circle cx="684" cy="41" r="1.35" />
<circle cx="692" cy="41" r="1.35" />
<circle cx="700" cy="41" r="1.35" />
<circle cx="708" cy="41" r="1.35" />
<circle cx="716" cy="41" r="1.35" />
<circle cx="20" cy="49" r="1.35" />
<circle cx="36" cy="49" r="1.35" />
<circle cx="44" cy="49" r="1.35" />
<circle cx="52" cy="49" r="1.35" />
<circle cx="60" cy="49" r="1.35" />
<circle cx="68" cy="49" r="1.35" />
<circle cx="76" cy="49" r="1.35" />
<circle cx="84" cy="49" r="1.35" />
<circle cx="92" cy="49" r="1.35" />
<circle cx="100" cy="49" r="1.35" />
<circle cx="108" cy="49" r="1.35" />
<circle cx="116" cy="49" r="1.35" />
<circle cx="124" cy="49" r="1.35" />
<circle cx="132" cy="49" r="1.35" />
<circle cx="140" cy="49" r="1.35" />
<circle cx="148" cy="49" r="1.35" />
<circle cx="156" cy="49" r="1.35" />
<circle cx="164" cy="49" r="1.35" />
<circle cx="172" cy="49" r="1.35" />
<circle cx="196" cy="49" r="1.35" />
<circle cx="220" cy="49" r="1.35" />
<circle cx="228" cy="49" r="1.35" />
<circle cx="260" cy="49" r="1.35" />
<circle cx="268" cy="49" r="1.35" />
<circle cx="372" cy="49" r="1.35" />
<circle cx="380" cy="49" r="1.35" />
<circle cx="388" cy="49" r="1.35" />
<circle cx="404" cy="49" r="1.35" />
<circle cx="412" cy="49" r="1.35" />
<circle cx="420" cy="49" r="1.35" />
<circle cx="428" cy="49" r="1.35" />
<circle cx="436" cy="49" r="1.35" />
<circle cx="444" cy="49" r="1.35" />
<circle cx="452" cy="49" r="1.35" />
<circle cx="460" cy="49" r="1.35" />
<circle cx="468" cy="49" r="1.35" />
<circle cx="476" cy="49" r="1.35" />
<circle cx="484" cy="49" r="1.35" />
<circle cx="492" cy="49" r="1.35" />
<circle cx="500" cy="49" r="1.35" />
<circle cx="508" cy="49" r="1.35" />
<circle cx="516" cy="49" r="1.35" />
<circle cx="524" cy="49" r="1.35" />
<circle cx="532" cy="49" r="1.35" />
<circle cx="540" cy="49" r="1.35" />
<circle cx="548" cy="49" r="1.35" />
<circle cx="556" cy="49" r="1.35" />
<circle cx="564" cy="49" r="1.35" />
<circle cx="572" cy="49" r="1.35" />
<circle cx="580" cy="49" r="1.35" />
<circle cx="588" cy="49" r="1.35" />
<circle cx="596" cy="49" r="1.35" />
<circle cx="604" cy="49" r="1.35" />
<circle cx="612" cy="49" r="1.35" />
<circle cx="620" cy="49" r="1.35" />
<circle cx="628" cy="49" r="1.35" />
<circle cx="636" cy="49" r="1.35" />
<circle cx="644" cy="49" r="1.35" />
<circle cx="652" cy="49" r="1.35" />
<circle cx="660" cy="49" r="1.35" />
<circle cx="668" cy="49" r="1.35" />
<circle cx="676" cy="49" r="1.35" />
<circle cx="684" cy="49" r="1.35" />
<circle cx="692" cy="49" r="1.35" />
<circle cx="700" cy="49" r="1.35" />
<circle cx="708" cy="49" r="1.35" />
<circle cx="716" cy="49" r="1.35" />
<circle cx="36" cy="57" r="1.35" />
<circle cx="44" cy="57" r="1.35" />
<circle cx="52" cy="57" r="1.35" />
<circle cx="84" cy="57" r="1.35" />
<circle cx="92" cy="57" r="1.35" />
<circle cx="100" cy="57" r="1.35" />
<circle cx="108" cy="57" r="1.35" />
<circle cx="116" cy="57" r="1.35" />
<circle cx="124" cy="57" r="1.35" />
<circle cx="132" cy="57" r="1.35" />
<circle cx="140" cy="57" r="1.35" />
<circle cx="148" cy="57" r="1.35" />
<circle cx="156" cy="57" r="1.35" />
<circle cx="164" cy="57" r="1.35" />
<circle cx="172" cy="57" r="1.35" />
<circle cx="204" cy="57" r="1.35" />
<circle cx="212" cy="57" r="1.35" />
<circle cx="220" cy="57" r="1.35" />
<circle cx="228" cy="57" r="1.35" />
<circle cx="372" cy="57" r="1.35" />
<circle cx="388" cy="57" r="1.35" />
<circle cx="412" cy="57" r="1.35" />
<circle cx="420" cy="57" r="1.35" />
<circle cx="428" cy="57" r="1.35" />
<circle cx="436" cy="57" r="1.35" />
<circle cx="444" cy="57" r="1.35" />
<circle cx="452" cy="57" r="1.35" />
<circle cx="460" cy="57" r="1.35" />
<circle cx="468" cy="57" r="1.35" />
<circle cx="476" cy="57" r="1.35" />
<circle cx="484" cy="57" r="1.35" />
<circle cx="492" cy="57" r="1.35" />
<circle cx="500" cy="57" r="1.35" />
<circle cx="508" cy="57" r="1.35" />
<circle cx="516" cy="57" r="1.35" />
<circle cx="524" cy="57" r="1.35" />
<circle cx="532" cy="57" r="1.35" />
<circle cx="540" cy="57" r="1.35" />
<circle cx="548" cy="57" r="1.35" />
<circle cx="556" cy="57" r="1.35" />
<circle cx="564" cy="57" r="1.35" />
<circle cx="572" cy="57" r="1.35" />
<circle cx="580" cy="57" r="1.35" />
<circle cx="588" cy="57" r="1.35" />
<circle cx="596" cy="57" r="1.35" />
<circle cx="604" cy="57" r="1.35" />
<circle cx="612" cy="57" r="1.35" />
<circle cx="620" cy="57" r="1.35" />
<circle cx="628" cy="57" r="1.35" />
<circle cx="636" cy="57" r="1.35" />
<circle cx="684" cy="57" r="1.35" />
<circle cx="100" cy="65" r="1.35" />
<circle cx="108" cy="65" r="1.35" />
<circle cx="116" cy="65" r="1.35" />
<circle cx="124" cy="65" r="1.35" />
<circle cx="132" cy="65" r="1.35" />
<circle cx="140" cy="65" r="1.35" />
<circle cx="148" cy="65" r="1.35" />
<circle cx="156" cy="65" r="1.35" />
<circle cx="164" cy="65" r="1.35" />
<circle cx="172" cy="65" r="1.35" />
<circle cx="180" cy="65" r="1.35" />
<circle cx="188" cy="65" r="1.35" />
<circle cx="204" cy="65" r="1.35" />
<circle cx="212" cy="65" r="1.35" />
<circle cx="220" cy="65" r="1.35" />
<circle cx="228" cy="65" r="1.35" />
<circle cx="236" cy="65" r="1.35" />
<circle cx="244" cy="65" r="1.35" />
<circle cx="348" cy="65" r="1.35" />
<circle cx="356" cy="65" r="1.35" />
<circle cx="396" cy="65" r="1.35" />
<circle cx="404" cy="65" r="1.35" />
<circle cx="412" cy="65" r="1.35" />
<circle cx="420" cy="65" r="1.35" />
<circle cx="428" cy="65" r="1.35" />
<circle cx="436" cy="65" r="1.35" />
<circle cx="444" cy="65" r="1.35" />
<circle cx="452" cy="65" r="1.35" />
<circle cx="460" cy="65" r="1.35" />
<circle cx="468" cy="65" r="1.35" />
<circle cx="476" cy="65" r="1.35" />
<circle cx="484" cy="65" r="1.35" />
<circle cx="492" cy="65" r="1.35" />
<circle cx="500" cy="65" r="1.35" />
<circle cx="508" cy="65" r="1.35" />
<circle cx="516" cy="65" r="1.35" />
<circle cx="524" cy="65" r="1.35" />
<circle cx="532" cy="65" r="1.35" />
<circle cx="540" cy="65" r="1.35" />
<circle cx="548" cy="65" r="1.35" />
<circle cx="556" cy="65" r="1.35" />
<circle cx="564" cy="65" r="1.35" />
<circle cx="572" cy="65" r="1.35" />
<circle cx="580" cy="65" r="1.35" />
<circle cx="588" cy="65" r="1.35" />
<circle cx="596" cy="65" r="1.35" />
<circle cx="604" cy="65" r="1.35" />
<circle cx="612" cy="65" r="1.35" />
<circle cx="620" cy="65" r="1.35" />
<circle cx="628" cy="65" r="1.35" />
<circle cx="676" cy="65" r="1.35" />
<circle cx="684" cy="65" r="1.35" />
<circle cx="108" cy="73" r="1.35" />
<circle cx="116" cy="73" r="1.35" />
<circle cx="124" cy="73" r="1.35" />
<circle cx="132" cy="73" r="1.35" />
<circle cx="140" cy="73" r="1.35" />
<circle cx="148" cy="73" r="1.35" />
<circle cx="156" cy="73" r="1.35" />
<circle cx="164" cy="73" r="1.35" />
<circle cx="172" cy="73" r="1.35" />
<circle cx="180" cy="73" r="1.35" />
<circle cx="188" cy="73" r="1.35" />
<circle cx="196" cy="73" r="1.35" />
<circle cx="204" cy="73" r="1.35" />
<circle cx="212" cy="73" r="1.35" />
<circle cx="220" cy="73" r="1.35" />
<circle cx="228" cy="73" r="1.35" />
<circle cx="236" cy="73" r="1.35" />
<circle cx="356" cy="73" r="1.35" />
<circle cx="364" cy="73" r="1.35" />
<circle cx="372" cy="73" r="1.35" />
<circle cx="380" cy="73" r="1.35" />
<circle cx="388" cy="73" r="1.35" />
<circle cx="396" cy="73" r="1.35" />
<circle cx="404" cy="73" r="1.35" />
<circle cx="412" cy="73" r="1.35" />
<circle cx="420" cy="73" r="1.35" />
<circle cx="428" cy="73" r="1.35" />
<circle cx="436" cy="73" r="1.35" />
<circle cx="444" cy="73" r="1.35" />
<circle cx="452" cy="73" r="1.35" />
<circle cx="460" cy="73" r="1.35" />
<circle cx="468" cy="73" r="1.35" />
<circle cx="476" cy="73" r="1.35" />
<circle cx="484" cy="73" r="1.35" />
<circle cx="492" cy="73" r="1.35" />
<circle cx="500" cy="73" r="1.35" />
<circle cx="508" cy="73" r="1.35" />
<circle cx="516" cy="73" r="1.35" />
<circle cx="524" cy="73" r="1.35" />
<circle cx="532" cy="73" r="1.35" />
<circle cx="540" cy="73" r="1.35" />
<circle cx="548" cy="73" r="1.35" />
<circle cx="556" cy="73" r="1.35" />
<circle cx="564" cy="73" r="1.35" />
<circle cx="572" cy="73" r="1.35" />
<circle cx="580" cy="73" r="1.35" />
<circle cx="588" cy="73" r="1.35" />
<circle cx="596" cy="73" r="1.35" />
<circle cx="604" cy="73" r="1.35" />
<circle cx="612" cy="73" r="1.35" />
<circle cx="620" cy="73" r="1.35" />
<circle cx="628" cy="73" r="1.35" />
<circle cx="636" cy="73" r="1.35" />
<circle cx="644" cy="73" r="1.35" />
<circle cx="116" cy="81" r="1.35" />
<circle cx="124" cy="81" r="1.35" />
<circle cx="132" cy="81" r="1.35" />
<circle cx="140" cy="81" r="1.35" />
<circle cx="148" cy="81" r="1.35" />
<circle cx="156" cy="81" r="1.35" />
<circle cx="164" cy="81" r="1.35" />
<circle cx="172" cy="81" r="1.35" />
<circle cx="180" cy="81" r="1.35" />
<circle cx="188" cy="81" r="1.35" />
<circle cx="196" cy="81" r="1.35" />
<circle cx="204" cy="81" r="1.35" />
<circle cx="212" cy="81" r="1.35" />
<circle cx="220" cy="81" r="1.35" />
<circle cx="228" cy="81" r="1.35" />
<circle cx="252" cy="81" r="1.35" />
<circle cx="356" cy="81" r="1.35" />
<circle cx="364" cy="81" r="1.35" />
<circle cx="372" cy="81" r="1.35" />
<circle cx="380" cy="81" r="1.35" />
<circle cx="388" cy="81" r="1.35" />
<circle cx="396" cy="81" r="1.35" />
<circle cx="404" cy="81" r="1.35" />
<circle cx="412" cy="81" r="1.35" />
<circle cx="420" cy="81" r="1.35" />
<circle cx="428" cy="81" r="1.35" />
<circle cx="436" cy="81" r="1.35" />
<circle cx="444" cy="81" r="1.35" />
<circle cx="452" cy="81" r="1.35" />
<circle cx="460" cy="81" r="1.35" />
<circle cx="468" cy="81" r="1.35" />
<circle cx="476" cy="81" r="1.35" />
<circle cx="484" cy="81" r="1.35" />
<circle cx="492" cy="81" r="1.35" />
<circle cx="500" cy="81" r="1.35" />
<circle cx="508" cy="81" r="1.35" />
<circle cx="516" cy="81" r="1.35" />
<circle cx="524" cy="81" r="1.35" />
<circle cx="532" cy="81" r="1.35" />
<circle cx="540" cy="81" r="1.35" />
<circle cx="548" cy="81" r="1.35" />
<circle cx="556" cy="81" r="1.35" />
<circle cx="564" cy="81" r="1.35" />
<circle cx="572" cy="81" r="1.35" />
<circle cx="580" cy="81" r="1.35" />
<circle cx="588" cy="81" r="1.35" />
<circle cx="596" cy="81" r="1.35" />
<circle cx="604" cy="81" r="1.35" />
<circle cx="612" cy="81" r="1.35" />
<circle cx="620" cy="81" r="1.35" />
<circle cx="628" cy="81" r="1.35" />
<circle cx="636" cy="81" r="1.35" />
<circle cx="644" cy="81" r="1.35" />
<circle cx="116" cy="89" r="1.35" />
<circle cx="124" cy="89" r="1.35" />
<circle cx="132" cy="89" r="1.35" />
<circle cx="140" cy="89" r="1.35" />
<circle cx="148" cy="89" r="1.35" />
<circle cx="156" cy="89" r="1.35" />
<circle cx="164" cy="89" r="1.35" />
<circle cx="172" cy="89" r="1.35" />
<circle cx="180" cy="89" r="1.35" />
<circle cx="188" cy="89" r="1.35" />
<circle cx="196" cy="89" r="1.35" />
<circle cx="204" cy="89" r="1.35" />
<circle cx="212" cy="89" r="1.35" />
<circle cx="348" cy="89" r="1.35" />
<circle cx="356" cy="89" r="1.35" />
<circle cx="364" cy="89" r="1.35" />
<circle cx="388" cy="89" r="1.35" />
<circle cx="396" cy="89" r="1.35" />
<circle cx="404" cy="89" r="1.35" />
<circle cx="412" cy="89" r="1.35" />
<circle cx="444" cy="89" r="1.35" />
<circle cx="452" cy="89" r="1.35" />
<circle cx="460" cy="89" r="1.35" />
<circle cx="468" cy="89" r="1.35" />
<circle cx="476" cy="89" r="1.35" />
<circle cx="484" cy="89" r="1.35" />
<circle cx="492" cy="89" r="1.35" />
<circle cx="500" cy="89" r="1.35" />
<circle cx="508" cy="89" r="1.35" />
<circle cx="516" cy="89" r="1.35" />
<circle cx="524" cy="89" r="1.35" />
<circle cx="532" cy="89" r="1.35" />
<circle cx="540" cy="89" r="1.35" />
<circle cx="548" cy="89" r="1.35" />
<circle cx="556" cy="89" r="1.35" />
<circle cx="564" cy="89" r="1.35" />
<circle cx="572" cy="89" r="1.35" />
<circle cx="580" cy="89" r="1.35" />
<circle cx="588" cy="89" r="1.35" />
<circle cx="596" cy="89" r="1.35" />
<circle cx="604" cy="89" r="1.35" />
<circle cx="612" cy="89" r="1.35" />
<circle cx="620" cy="89" r="1.35" />
<circle cx="644" cy="89" r="1.35" />
<circle cx="116" cy="97" r="1.35" />
<circle cx="124" cy="97" r="1.35" />
<circle cx="132" cy="97" r="1.35" />
<circle cx="140" cy="97" r="1.35" />
<circle cx="148" cy="97" r="1.35" />
<circle cx="156" cy="97" r="1.35" />
<circle cx="164" cy="97" r="1.35" />
<circle cx="172" cy="97" r="1.35" />
<circle cx="180" cy="97" r="1.35" />
<circle cx="188" cy="97" r="1.35" />
<circle cx="196" cy="97" r="1.35" />
<circle cx="204" cy="97" r="1.35" />
<circle cx="340" cy="97" r="1.35" />
<circle cx="348" cy="97" r="1.35" />
<circle cx="356" cy="97" r="1.35" />
<circle cx="404" cy="97" r="1.35" />
<circle cx="420" cy="97" r="1.35" />
<circle cx="428" cy="97" r="1.35" />
<circle cx="436" cy="97" r="1.35" />
<circle cx="444" cy="97" r="1.35" />
<circle cx="452" cy="97" r="1.35" />
<circle cx="460" cy="97" r="1.35" />
<circle cx="468" cy="97" r="1.35" />
<circle cx="476" cy="97" r="1.35" />
<circle cx="484" cy="97" r="1.35" />
<circle cx="492" cy="97" r="1.35" />
<circle cx="500" cy="97" r="1.35" />
<circle cx="508" cy="97" r="1.35" />
<circle cx="516" cy="97" r="1.35" />
<circle cx="524" cy="97" r="1.35" />
<circle cx="532" cy="97" r="1.35" />
<circle cx="540" cy="97" r="1.35" />
<circle cx="548" cy="97" r="1.35" />
<circle cx="556" cy="97" r="1.35" />
<circle cx="564" cy="97" r="1.35" />
<circle cx="572" cy="97" r="1.35" />
<circle cx="580" cy="97" r="1.35" />
<circle cx="588" cy="97" r="1.35" />
<circle cx="612" cy="97" r="1.35" />
<circle cx="124" cy="105" r="1.35" />
<circle cx="132" cy="105" r="1.35" />
<circle cx="140" cy="105" r="1.35" />
<circle cx="148" cy="105" r="1.35" />
<circle cx="156" cy="105" r="1.35" />
<circle cx="164" cy="105" r="1.35" />
<circle cx="172" cy="105" r="1.35" />
<circle cx="180" cy="105" r="1.35" />
<circle cx="188" cy="105" r="1.35" />
<circle cx="196" cy="105" r="1.35" />
<circle cx="204" cy="105" r="1.35" />
<circle cx="348" cy="105" r="1.35" />
<circle cx="356" cy="105" r="1.35" />
<circle cx="364" cy="105" r="1.35" />
<circle cx="372" cy="105" r="1.35" />
<circle cx="380" cy="105" r="1.35" />
<circle cx="428" cy="105" r="1.35" />
<circle cx="436" cy="105" r="1.35" />
<circle cx="444" cy="105" r="1.35" />
<circle cx="452" cy="105" r="1.35" />
<circle cx="460" cy="105" r="1.35" />
<circle cx="468" cy="105" r="1.35" />
<circle cx="476" cy="105" r="1.35" />
<circle cx="484" cy="105" r="1.35" />
<circle cx="492" cy="105" r="1.35" />
<circle cx="500" cy="105" r="1.35" />
<circle cx="508" cy="105" r="1.35" />
<circle cx="516" cy="105" r="1.35" />
<circle cx="524" cy="105" r="1.35" />
<circle cx="532" cy="105" r="1.35" />
<circle cx="540" cy="105" r="1.35" />
<circle cx="548" cy="105" r="1.35" />
<circle cx="556" cy="105" r="1.35" />
<circle cx="564" cy="105" r="1.35" />
<circle cx="572" cy="105" r="1.35" />
<circle cx="580" cy="105" r="1.35" />
<circle cx="588" cy="105" r="1.35" />
<circle cx="596" cy="105" r="1.35" />
<circle cx="612" cy="105" r="1.35" />
<circle cx="628" cy="105" r="1.35" />
<circle cx="636" cy="105" r="1.35" />
<circle cx="140" cy="113" r="1.35" />
<circle cx="148" cy="113" r="1.35" />
<circle cx="156" cy="113" r="1.35" />
<circle cx="164" cy="113" r="1.35" />
<circle cx="172" cy="113" r="1.35" />
<circle cx="180" cy="113" r="1.35" />
<circle cx="188" cy="113" r="1.35" />
<circle cx="196" cy="113" r="1.35" />
<circle cx="340" cy="113" r="1.35" />
<circle cx="348" cy="113" r="1.35" />
<circle cx="356" cy="113" r="1.35" />
<circle cx="364" cy="113" r="1.35" />
<circle cx="372" cy="113" r="1.35" />
<circle cx="380" cy="113" r="1.35" />
<circle cx="388" cy="113" r="1.35" />
<circle cx="396" cy="113" r="1.35" />
<circle cx="404" cy="113" r="1.35" />
<circle cx="412" cy="113" r="1.35" />
<circle cx="420" cy="113" r="1.35" />
<circle cx="428" cy="113" r="1.35" />
<circle cx="436" cy="113" r="1.35" />
<circle cx="444" cy="113" r="1.35" />
<circle cx="452" cy="113" r="1.35" />
<circle cx="460" cy="113" r="1.35" />
<circle cx="468" cy="113" r="1.35" />
<circle cx="476" cy="113" r="1.35" />
<circle cx="484" cy="113" r="1.35" />
<circle cx="492" cy="113" r="1.35" />
<circle cx="500" cy="113" r="1.35" />
<circle cx="508" cy="113" r="1.35" />
<circle cx="516" cy="113" r="1.35" />
<circle cx="524" cy="113" r="1.35" />
<circle cx="532" cy="113" r="1.35" />
<circle cx="540" cy="113" r="1.35" />
<circle cx="548" cy="113" r="1.35" />
<circle cx="556" cy="113" r="1.35" />
<circle cx="564" cy="113" r="1.35" />
<circle cx="572" cy="113" r="1.35" />
<circle cx="580" cy="113" r="1.35" />
<circle cx="588" cy="113" r="1.35" />
<circle cx="596" cy="113" r="1.35" />
<circle cx="132" cy="121" r="1.35" />
<circle cx="140" cy="121" r="1.35" />
<circle cx="148" cy="121" r="1.35" />
<circle cx="156" cy="121" r="1.35" />
<circle cx="164" cy="121" r="1.35" />
<circle cx="196" cy="121" r="1.35" />
<circle cx="204" cy="121" r="1.35" />
<circle cx="332" cy="121" r="1.35" />
<circle cx="340" cy="121" r="1.35" />
<circle cx="348" cy="121" r="1.35" />
<circle cx="356" cy="121" r="1.35" />
<circle cx="364" cy="121" r="1.35" />
<circle cx="372" cy="121" r="1.35" />
<circle cx="380" cy="121" r="1.35" />
<circle cx="388" cy="121" r="1.35" />
<circle cx="396" cy="121" r="1.35" />
<circle cx="404" cy="121" r="1.35" />
<circle cx="412" cy="121" r="1.35" />
<circle cx="420" cy="121" r="1.35" />
<circle cx="436" cy="121" r="1.35" />
<circle cx="444" cy="121" r="1.35" />
<circle cx="452" cy="121" r="1.35" />
<circle cx="460" cy="121" r="1.35" />
<circle cx="468" cy="121" r="1.35" />
<circle cx="476" cy="121" r="1.35" />
<circle cx="484" cy="121" r="1.35" />
<circle cx="492" cy="121" r="1.35" />
<circle cx="500" cy="121" r="1.35" />
<circle cx="508" cy="121" r="1.35" />
<circle cx="516" cy="121" r="1.35" />
<circle cx="524" cy="121" r="1.35" />
<circle cx="532" cy="121" r="1.35" />
<circle cx="540" cy="121" r="1.35" />
<circle cx="548" cy="121" r="1.35" />
<circle cx="556" cy="121" r="1.35" />
<circle cx="564" cy="121" r="1.35" />
<circle cx="572" cy="121" r="1.35" />
<circle cx="580" cy="121" r="1.35" />
<circle cx="588" cy="121" r="1.35" />
<circle cx="596" cy="121" r="1.35" />
<circle cx="140" cy="129" r="1.35" />
<circle cx="148" cy="129" r="1.35" />
<circle cx="156" cy="129" r="1.35" />
<circle cx="164" cy="129" r="1.35" />
<circle cx="196" cy="129" r="1.35" />
<circle cx="332" cy="129" r="1.35" />
<circle cx="340" cy="129" r="1.35" />
<circle cx="348" cy="129" r="1.35" />
<circle cx="356" cy="129" r="1.35" />
<circle cx="364" cy="129" r="1.35" />
<circle cx="372" cy="129" r="1.35" />
<circle cx="380" cy="129" r="1.35" />
<circle cx="388" cy="129" r="1.35" />
<circle cx="396" cy="129" r="1.35" />
<circle cx="404" cy="129" r="1.35" />
<circle cx="412" cy="129" r="1.35" />
<circle cx="420" cy="129" r="1.35" />
<circle cx="428" cy="129" r="1.35" />
<circle cx="444" cy="129" r="1.35" />
<circle cx="452" cy="129" r="1.35" />
<circle cx="460" cy="129" r="1.35" />
<circle cx="468" cy="129" r="1.35" />
<circle cx="476" cy="129" r="1.35" />
<circle cx="500" cy="129" r="1.35" />
<circle cx="508" cy="129" r="1.35" />
<circle cx="516" cy="129" r="1.35" />
<circle cx="524" cy="129" r="1.35" />
<circle cx="532" cy="129" r="1.35" />
<circle cx="540" cy="129" r="1.35" />
<circle cx="548" cy="129" r="1.35" />
<circle cx="556" cy="129" r="1.35" />
<circle cx="564" cy="129" r="1.35" />
<circle cx="572" cy="129" r="1.35" />
<circle cx="580" cy="129" r="1.35" />
<circle cx="588" cy="129" r="1.35" />
<circle cx="156" cy="137" r="1.35" />
<circle cx="164" cy="137" r="1.35" />
<circle cx="180" cy="137" r="1.35" />
<circle cx="204" cy="137" r="1.35" />
<circle cx="212" cy="137" r="1.35" />
<circle cx="220" cy="137" r="1.35" />
<circle cx="332" cy="137" r="1.35" />
<circle cx="340" cy="137" r="1.35" />
<circle cx="348" cy="137" r="1.35" />
<circle cx="356" cy="137" r="1.35" />
<circle cx="364" cy="137" r="1.35" />
<circle cx="372" cy="137" r="1.35" />
<circle cx="380" cy="137" r="1.35" />
<circle cx="388" cy="137" r="1.35" />
<circle cx="396" cy="137" r="1.35" />
<circle cx="404" cy="137" r="1.35" />
<circle cx="412" cy="137" r="1.35" />
<circle cx="420" cy="137" r="1.35" />
<circle cx="428" cy="137" r="1.35" />
<circle cx="444" cy="137" r="1.35" />
<circle cx="452" cy="137" r="1.35" />
<circle cx="460" cy="137" r="1.35" />
<circle cx="468" cy="137" r="1.35" />
<circle cx="508" cy="137" r="1.35" />
<circle cx="516" cy="137" r="1.35" />
<circle cx="524" cy="137" r="1.35" />
<circle cx="548" cy="137" r="1.35" />
<circle cx="556" cy="137" r="1.35" />
<circle cx="564" cy="137" r="1.35" />
<circle cx="580" cy="137" r="1.35" />
<circle cx="180" cy="145" r="1.35" />
<circle cx="188" cy="145" r="1.35" />
<circle cx="324" cy="145" r="1.35" />
<circle cx="332" cy="145" r="1.35" />
<circle cx="340" cy="145" r="1.35" />
<circle cx="348" cy="145" r="1.35" />
<circle cx="356" cy="145" r="1.35" />
<circle cx="364" cy="145" r="1.35" />
<circle cx="372" cy="145" r="1.35" />
<circle cx="380" cy="145" r="1.35" />
<circle cx="388" cy="145" r="1.35" />
<circle cx="396" cy="145" r="1.35" />
<circle cx="404" cy="145" r="1.35" />
<circle cx="412" cy="145" r="1.35" />
<circle cx="420" cy="145" r="1.35" />
<circle cx="428" cy="145" r="1.35" />
<circle cx="436" cy="145" r="1.35" />
<circle cx="452" cy="145" r="1.35" />
<circle cx="508" cy="145" r="1.35" />
<circle cx="516" cy="145" r="1.35" />
<circle cx="556" cy="145" r="1.35" />
<circle cx="564" cy="145" r="1.35" />
<circle cx="572" cy="145" r="1.35" />
<circle cx="188" cy="153" r="1.35" />
<circle cx="212" cy="153" r="1.35" />
<circle cx="220" cy="153" r="1.35" />
<circle cx="236" cy="153" r="1.35" />
<circle cx="332" cy="153" r="1.35" />
<circle cx="340" cy="153" r="1.35" />
<circle cx="348" cy="153" r="1.35" />
<circle cx="356" cy="153" r="1.35" />
<circle cx="364" cy="153" r="1.35" />
<circle cx="372" cy="153" r="1.35" />
<circle cx="380" cy="153" r="1.35" />
<circle cx="388" cy="153" r="1.35" />
<circle cx="396" cy="153" r="1.35" />
<circle cx="404" cy="153" r="1.35" />
<circle cx="412" cy="153" r="1.35" />
<circle cx="420" cy="153" r="1.35" />
<circle cx="428" cy="153" r="1.35" />
<circle cx="436" cy="153" r="1.35" />
<circle cx="444" cy="153" r="1.35" />
<circle cx="452" cy="153" r="1.35" />
<circle cx="460" cy="153" r="1.35" />
<circle cx="516" cy="153" r="1.35" />
<circle cx="556" cy="153" r="1.35" />
<circle cx="572" cy="153" r="1.35" />
<circle cx="604" cy="153" r="1.35" />
<circle cx="212" cy="161" r="1.35" />
<circle cx="220" cy="161" r="1.35" />
<circle cx="228" cy="161" r="1.35" />
<circle cx="236" cy="161" r="1.35" />
<circle cx="340" cy="161" r="1.35" />
<circle cx="348" cy="161" r="1.35" />
<circle cx="356" cy="161" r="1.35" />
<circle cx="364" cy="161" r="1.35" />
<circle cx="372" cy="161" r="1.35" />
<circle cx="380" cy="161" r="1.35" />
<circle cx="388" cy="161" r="1.35" />
<circle cx="396" cy="161" r="1.35" />
<circle cx="404" cy="161" r="1.35" />
<circle cx="412" cy="161" r="1.35" />
<circle cx="420" cy="161" r="1.35" />
<circle cx="428" cy="161" r="1.35" />
<circle cx="436" cy="161" r="1.35" />
<circle cx="444" cy="161" r="1.35" />
<circle cx="452" cy="161" r="1.35" />
<circle cx="604" cy="161" r="1.35" />
<circle cx="612" cy="161" r="1.35" />
<circle cx="204" cy="169" r="1.35" />
<circle cx="212" cy="169" r="1.35" />
<circle cx="220" cy="169" r="1.35" />
<circle cx="228" cy="169" r="1.35" />
<circle cx="236" cy="169" r="1.35" />
<circle cx="244" cy="169" r="1.35" />
<circle cx="252" cy="169" r="1.35" />
<circle cx="380" cy="169" r="1.35" />
<circle cx="388" cy="169" r="1.35" />
<circle cx="396" cy="169" r="1.35" />
<circle cx="404" cy="169" r="1.35" />
<circle cx="412" cy="169" r="1.35" />
<circle cx="420" cy="169" r="1.35" />
<circle cx="428" cy="169" r="1.35" />
<circle cx="436" cy="169" r="1.35" />
<circle cx="444" cy="169" r="1.35" />
<circle cx="452" cy="169" r="1.35" />
<circle cx="556" cy="169" r="1.35" />
<circle cx="564" cy="169" r="1.35" />
<circle cx="588" cy="169" r="1.35" />
<circle cx="204" cy="177" r="1.35" />
<circle cx="212" cy="177" r="1.35" />
<circle cx="220" cy="177" r="1.35" />
<circle cx="228" cy="177" r="1.35" />
<circle cx="236" cy="177" r="1.35" />
<circle cx="244" cy="177" r="1.35" />
<circle cx="252" cy="177" r="1.35" />
<circle cx="260" cy="177" r="1.35" />
<circle cx="268" cy="177" r="1.35" />
<circle cx="380" cy="177" r="1.35" />
<circle cx="388" cy="177" r="1.35" />
<circle cx="396" cy="177" r="1.35" />
<circle cx="404" cy="177" r="1.35" />
<circle cx="412" cy="177" r="1.35" />
<circle cx="420" cy="177" r="1.35" />
<circle cx="428" cy="177" r="1.35" />
<circle cx="436" cy="177" r="1.35" />
<circle cx="564" cy="177" r="1.35" />
<circle cx="580" cy="177" r="1.35" />
<circle cx="588" cy="177" r="1.35" />
<circle cx="604" cy="177" r="1.35" />
<circle cx="628" cy="177" r="1.35" />
<circle cx="204" cy="185" r="1.35" />
<circle cx="212" cy="185" r="1.35" />
<circle cx="220" cy="185" r="1.35" />
<circle cx="228" cy="185" r="1.35" />
<circle cx="236" cy="185" r="1.35" />
<circle cx="244" cy="185" r="1.35" />
<circle cx="252" cy="185" r="1.35" />
<circle cx="260" cy="185" r="1.35" />
<circle cx="268" cy="185" r="1.35" />
<circle cx="276" cy="185" r="1.35" />
<circle cx="284" cy="185" r="1.35" />
<circle cx="388" cy="185" r="1.35" />
<circle cx="396" cy="185" r="1.35" />
<circle cx="404" cy="185" r="1.35" />
<circle cx="412" cy="185" r="1.35" />
<circle cx="420" cy="185" r="1.35" />
<circle cx="428" cy="185" r="1.35" />
<circle cx="436" cy="185" r="1.35" />
<circle cx="604" cy="185" r="1.35" />
<circle cx="628" cy="185" r="1.35" />
<circle cx="636" cy="185" r="1.35" />
<circle cx="644" cy="185" r="1.35" />
<circle cx="660" cy="185" r="1.35" />
<circle cx="204" cy="193" r="1.35" />
<circle cx="212" cy="193" r="1.35" />
<circle cx="220" cy="193" r="1.35" />
<circle cx="228" cy="193" r="1.35" />
<circle cx="236" cy="193" r="1.35" />
<circle cx="244" cy="193" r="1.35" />
<circle cx="252" cy="193" r="1.35" />
<circle cx="260" cy="193" r="1.35" />
<circle cx="268" cy="193" r="1.35" />
<circle cx="276" cy="193" r="1.35" />
<circle cx="284" cy="193" r="1.35" />
<circle cx="388" cy="193" r="1.35" />
<circle cx="396" cy="193" r="1.35" />
<circle cx="404" cy="193" r="1.35" />
<circle cx="412" cy="193" r="1.35" />
<circle cx="420" cy="193" r="1.35" />
<circle cx="428" cy="193" r="1.35" />
<circle cx="436" cy="193" r="1.35" />
<circle cx="644" cy="193" r="1.35" />
<circle cx="212" cy="201" r="1.35" />
<circle cx="220" cy="201" r="1.35" />
<circle cx="228" cy="201" r="1.35" />
<circle cx="236" cy="201" r="1.35" />
<circle cx="244" cy="201" r="1.35" />
<circle cx="252" cy="201" r="1.35" />
<circle cx="260" cy="201" r="1.35" />
<circle cx="268" cy="201" r="1.35" />
<circle cx="276" cy="201" r="1.35" />
<circle cx="388" cy="201" r="1.35" />
<circle cx="396" cy="201" r="1.35" />
<circle cx="404" cy="201" r="1.35" />
<circle cx="412" cy="201" r="1.35" />
<circle cx="420" cy="201" r="1.35" />
<circle cx="428" cy="201" r="1.35" />
<circle cx="436" cy="201" r="1.35" />
<circle cx="620" cy="201" r="1.35" />
<circle cx="628" cy="201" r="1.35" />
<circle cx="644" cy="201" r="1.35" />
<circle cx="220" cy="209" r="1.35" />
<circle cx="228" cy="209" r="1.35" />
<circle cx="236" cy="209" r="1.35" />
<circle cx="244" cy="209" r="1.35" />
<circle cx="252" cy="209" r="1.35" />
<circle cx="260" cy="209" r="1.35" />
<circle cx="268" cy="209" r="1.35" />
<circle cx="276" cy="209" r="1.35" />
<circle cx="388" cy="209" r="1.35" />
<circle cx="396" cy="209" r="1.35" />
<circle cx="404" cy="209" r="1.35" />
<circle cx="412" cy="209" r="1.35" />
<circle cx="420" cy="209" r="1.35" />
<circle cx="428" cy="209" r="1.35" />
<circle cx="436" cy="209" r="1.35" />
<circle cx="452" cy="209" r="1.35" />
<circle cx="604" cy="209" r="1.35" />
<circle cx="612" cy="209" r="1.35" />
<circle cx="620" cy="209" r="1.35" />
<circle cx="628" cy="209" r="1.35" />
<circle cx="636" cy="209" r="1.35" />
<circle cx="644" cy="209" r="1.35" />
<circle cx="716" cy="209" r="1.35" />
<circle cx="220" cy="217" r="1.35" />
<circle cx="228" cy="217" r="1.35" />
<circle cx="236" cy="217" r="1.35" />
<circle cx="244" cy="217" r="1.35" />
<circle cx="252" cy="217" r="1.35" />
<circle cx="260" cy="217" r="1.35" />
<circle cx="268" cy="217" r="1.35" />
<circle cx="276" cy="217" r="1.35" />
<circle cx="388" cy="217" r="1.35" />
<circle cx="396" cy="217" r="1.35" />
<circle cx="404" cy="217" r="1.35" />
<circle cx="412" cy="217" r="1.35" />
<circle cx="420" cy="217" r="1.35" />
<circle cx="428" cy="217" r="1.35" />
<circle cx="452" cy="217" r="1.35" />
<circle cx="596" cy="217" r="1.35" />
<circle cx="604" cy="217" r="1.35" />
<circle cx="612" cy="217" r="1.35" />
<circle cx="620" cy="217" r="1.35" />
<circle cx="628" cy="217" r="1.35" />
<circle cx="636" cy="217" r="1.35" />
<circle cx="644" cy="217" r="1.35" />
<circle cx="652" cy="217" r="1.35" />
<circle cx="220" cy="225" r="1.35" />
<circle cx="228" cy="225" r="1.35" />
<circle cx="236" cy="225" r="1.35" />
<circle cx="244" cy="225" r="1.35" />
<circle cx="252" cy="225" r="1.35" />
<circle cx="260" cy="225" r="1.35" />
<circle cx="396" cy="225" r="1.35" />
<circle cx="404" cy="225" r="1.35" />
<circle cx="412" cy="225" r="1.35" />
<circle cx="420" cy="225" r="1.35" />
<circle cx="452" cy="225" r="1.35" />
<circle cx="588" cy="225" r="1.35" />
<circle cx="596" cy="225" r="1.35" />
<circle cx="604" cy="225" r="1.35" />
<circle cx="612" cy="225" r="1.35" />
<circle cx="620" cy="225" r="1.35" />
<circle cx="628" cy="225" r="1.35" />
<circle cx="636" cy="225" r="1.35" />
<circle cx="644" cy="225" r="1.35" />
<circle cx="652" cy="225" r="1.35" />
<circle cx="660" cy="225" r="1.35" />
<circle cx="220" cy="233" r="1.35" />
<circle cx="228" cy="233" r="1.35" />
<circle cx="236" cy="233" r="1.35" />
<circle cx="244" cy="233" r="1.35" />
<circle cx="252" cy="233" r="1.35" />
<circle cx="260" cy="233" r="1.35" />
<circle cx="396" cy="233" r="1.35" />
<circle cx="404" cy="233" r="1.35" />
<circle cx="412" cy="233" r="1.35" />
<circle cx="420" cy="233" r="1.35" />
<circle cx="596" cy="233" r="1.35" />
<circle cx="604" cy="233" r="1.35" />
<circle cx="612" cy="233" r="1.35" />
<circle cx="620" cy="233" r="1.35" />
<circle cx="628" cy="233" r="1.35" />
<circle cx="636" cy="233" r="1.35" />
<circle cx="644" cy="233" r="1.35" />
<circle cx="652" cy="233" r="1.35" />
<circle cx="660" cy="233" r="1.35" />
<circle cx="220" cy="241" r="1.35" />
<circle cx="228" cy="241" r="1.35" />
<circle cx="236" cy="241" r="1.35" />
<circle cx="244" cy="241" r="1.35" />
<circle cx="252" cy="241" r="1.35" />
<circle cx="396" cy="241" r="1.35" />
<circle cx="404" cy="241" r="1.35" />
<circle cx="412" cy="241" r="1.35" />
<circle cx="596" cy="241" r="1.35" />
<circle cx="604" cy="241" r="1.35" />
<circle cx="636" cy="241" r="1.35" />
<circle cx="644" cy="241" r="1.35" />
<circle cx="652" cy="241" r="1.35" />
<circle cx="660" cy="241" r="1.35" />
<circle cx="212" cy="249" r="1.35" />
<circle cx="220" cy="249" r="1.35" />
<circle cx="228" cy="249" r="1.35" />
<circle cx="236" cy="249" r="1.35" />
<circle cx="244" cy="249" r="1.35" />
<circle cx="644" cy="249" r="1.35" />
<circle cx="652" cy="249" r="1.35" />
<circle cx="212" cy="257" r="1.35" />
<circle cx="220" cy="257" r="1.35" />
<circle cx="228" cy="257" r="1.35" />
<circle cx="652" cy="257" r="1.35" />
<circle cx="708" cy="257" r="1.35" />
<circle cx="212" cy="265" r="1.35" />
<circle cx="220" cy="265" r="1.35" />
<circle cx="228" cy="265" r="1.35" />
<circle cx="700" cy="265" r="1.35" />
<circle cx="212" cy="273" r="1.35" />
<circle cx="220" cy="273" r="1.35" />
<circle cx="500" cy="273" r="1.35" />
<circle cx="212" cy="281" r="1.35" />
<circle cx="220" cy="281" r="1.35" />
</g>
<g class="map-points">
  <g class="map-point-group" data-code="CN" data-count="515">
    <circle class="map-point-hit" pointer-events="all" cx="570.0" cy="105.0" r="16.2" />
    <circle class="map-point map-point--primary" pointer-events="none" cx="570.0" cy="105.0" r="14.68" />
    <title>CN · 515</title>
  </g>
  <g class="map-point-group" data-code="US" data-count="113">
    <circle class="map-point-hit" pointer-events="all" cx="166.0" cy="99.0" r="9.6" />
    <circle class="map-point" pointer-events="none" cx="166.0" cy="99.0" r="8.05" />
    <title>US · 113</title>
  </g>
  <g class="map-point-group" data-code="KR" data-count="26">
    <circle class="map-point-hit" pointer-events="all" cx="615.0" cy="101.0" r="7" />
    <circle class="map-point" pointer-events="none" cx="615.0" cy="101.0" r="5.0" />
    <title>KR · 26</title>
  </g>
  <g class="map-point-group" data-code="SG" data-count="23">
    <circle class="map-point-hit" pointer-events="all" cx="567.6" cy="172.6" r="7" />
    <circle class="map-point" pointer-events="none" cx="567.6" cy="172.6" r="4.84" />
    <title>SG · 23</title>
  </g>
  <g class="map-point-group" data-code="DE" data-count="22">
    <circle class="map-point-hit" pointer-events="all" cx="378.0" cy="72.8" r="7" />
    <circle class="map-point" pointer-events="none" cx="378.0" cy="72.8" r="4.78" />
    <title>DE · 22</title>
  </g>
  <g class="map-point-group" data-code="JP" data-count="20">
    <circle class="map-point-hit" pointer-events="all" cx="636.0" cy="103.0" r="7" />
    <circle class="map-point" pointer-events="none" cx="636.0" cy="103.0" r="4.66" />
    <title>JP · 20</title>
  </g>
  <g class="map-point-group" data-code="HK" data-count="18">
    <circle class="map-point-hit" pointer-events="all" cx="588.4" cy="130.6" r="7" />
    <circle class="map-point" pointer-events="none" cx="588.4" cy="130.6" r="4.53" />
    <title>HK · 18</title>
  </g>
  <g class="map-point-group" data-code="AF" data-count="17">
    <circle class="map-point-hit" pointer-events="all" cx="490.0" cy="109.0" r="7" />
    <circle class="map-point" pointer-events="none" cx="490.0" cy="109.0" r="4.47" />
    <title>AF · 17</title>
  </g>
  <g class="map-point-group" data-code="GB" data-count="16">
    <circle class="map-point-hit" pointer-events="all" cx="356.0" cy="66.8" r="7" />
    <circle class="map-point" pointer-events="none" cx="356.0" cy="66.8" r="4.4" />
    <title>GB · 16</title>
  </g>
  <g class="map-point-group" data-code="IN" data-count="16">
    <circle class="map-point-hit" pointer-events="all" cx="514.0" cy="135.2" r="7" />
    <circle class="map-point" pointer-events="none" cx="514.0" cy="135.2" r="4.4" />
    <title>IN · 16</title>
  </g>
  <g class="map-point-group" data-code="AL" data-count="12">
    <circle class="map-point-hit" pointer-events="all" cx="400.0" cy="92.9" r="7" />
    <circle class="map-point" pointer-events="none" cx="400.0" cy="92.9" r="4.11" />
    <title>AL · 12</title>
  </g>
  <g class="map-point-group" data-code="AU" data-count="11">
    <circle class="map-point-hit" pointer-events="all" cx="626.0" cy="229.6" r="7" />
    <circle class="map-point" pointer-events="none" cx="626.0" cy="229.6" r="4.02" />
    <title>AU · 11</title>
  </g>
  <g class="map-point-group" data-code="VN" data-count="11">
    <circle class="map-point-hit" pointer-events="all" cx="575.7" cy="142.9" r="7" />
    <circle class="map-point" pointer-events="none" cx="575.7" cy="142.9" r="4.02" />
    <title>VN · 11</title>
  </g>
  <g class="map-point-group" data-code="CA" data-count="6">
    <circle class="map-point-hit" pointer-events="all" cx="170.0" cy="54.8" r="7" />
    <circle class="map-point" pointer-events="none" cx="170.0" cy="54.8" r="3.55" />
    <title>CA · 6</title>
  </g>
  <g class="map-point-group" data-code="RU" data-count="6">
    <circle class="map-point-hit" pointer-events="all" cx="560.0" cy="54.8" r="7" />
    <circle class="map-point" pointer-events="none" cx="560.0" cy="54.8" r="3.55" />
    <title>RU · 6</title>
  </g>
  <g class="map-point-group" data-code="FR" data-count="5">
    <circle class="map-point-hit" pointer-events="all" cx="364.0" cy="82.9" r="7" />
    <circle class="map-point" pointer-events="none" cx="364.0" cy="82.9" r="3.43" />
    <title>FR · 5</title>
  </g>
  <g class="map-point-group" data-code="TW" data-count="5">
    <circle class="map-point-hit" pointer-events="all" cx="602.0" cy="128.1" r="7" />
    <circle class="map-point" pointer-events="none" cx="602.0" cy="128.1" r="3.43" />
    <title>TW · 5</title>
  </g>
  <g class="map-point-group" data-code="AE" data-count="4">
    <circle class="map-point-hit" pointer-events="all" cx="468.0" cy="127.1" r="7" />
    <circle class="map-point" pointer-events="none" cx="468.0" cy="127.1" r="3.3" />
    <title>AE · 4</title>
  </g>
  <g class="map-point-group" data-code="AM" data-count="3">
    <circle class="map-point-hit" pointer-events="all" cx="450.0" cy="95.0" r="7" />
    <circle class="map-point" pointer-events="none" cx="450.0" cy="95.0" r="3.15" />
    <title>AM · 3</title>
  </g>
  <g class="map-point-group" data-code="AR" data-count="3">
    <circle class="map-point-hit" pointer-events="all" cx="232.0" cy="243.7" r="7" />
    <circle class="map-point" pointer-events="none" cx="232.0" cy="243.7" r="3.15" />
    <title>AR · 3</title>
  </g>
  <g class="map-point-group" data-code="AS" data-count="3">
    <circle class="map-point-hit" pointer-events="all" cx="20.0" cy="204.2" r="7" />
    <circle class="map-point" pointer-events="none" cx="20.0" cy="204.2" r="3.15" />
    <title>AS · 3</title>
  </g>
  <g class="map-point-group" data-code="AT" data-count="3">
    <circle class="map-point-hit" pointer-events="all" cx="386.7" cy="80.2" r="7" />
    <circle class="map-point" pointer-events="none" cx="386.7" cy="80.2" r="3.15" />
    <title>AT · 3</title>
  </g>
  <g class="map-point-group" data-code="CH" data-count="3">
    <circle class="map-point-hit" pointer-events="all" cx="376.0" cy="80.9" r="7" />
    <circle class="map-point" pointer-events="none" cx="376.0" cy="80.9" r="3.15" />
    <title>CH · 3</title>
  </g>
  <g class="map-point-group" data-code="AG" data-count="2">
    <circle class="map-point-hit" pointer-events="all" cx="236.4" cy="141.1" r="7" />
    <circle class="map-point" pointer-events="none" cx="236.4" cy="141.1" r="2.98" />
    <title>AG · 2</title>
  </g>
  <g class="map-point-group" data-code="AI" data-count="2">
    <circle class="map-point-hit" pointer-events="all" cx="229.7" cy="145.6" r="7" />
    <circle class="map-point" pointer-events="none" cx="229.7" cy="145.6" r="2.98" />
    <title>AI · 2</title>
  </g>
  <g class="map-point-group" data-code="BR" data-count="2">
    <circle class="map-point-hit" pointer-events="all" cx="250.0" cy="195.4" r="7" />
    <circle class="map-point" pointer-events="none" cx="250.0" cy="195.4" r="2.98" />
    <title>BR · 2</title>
  </g>
  <g class="map-point-group" data-code="DK" data-count="2">
    <circle class="map-point-hit" pointer-events="all" cx="380.0" cy="62.8" r="7" />
    <circle class="map-point" pointer-events="none" cx="380.0" cy="62.8" r="2.98" />
    <title>DK · 2</title>
  </g>
  <g class="map-point-group" data-code="MO" data-count="2">
    <circle class="map-point-hit" pointer-events="all" cx="587.1" cy="138.8" r="7" />
    <circle class="map-point" pointer-events="none" cx="587.1" cy="138.8" r="2.98" />
    <title>MO · 2</title>
  </g>
  <g class="map-point-group" data-code="PK" data-count="2">
    <circle class="map-point-hit" pointer-events="all" cx="500.0" cy="115.0" r="7" />
    <circle class="map-point" pointer-events="none" cx="500.0" cy="115.0" r="2.98" />
    <title>PK · 2</title>
  </g>
  <g class="map-point-group" data-code="RW" data-count="2">
    <circle class="map-point-hit" pointer-events="all" cx="420.0" cy="179.4" r="7" />
    <circle class="map-point" pointer-events="none" cx="420.0" cy="179.4" r="2.98" />
    <title>RW · 2</title>
  </g>
  <g class="map-point-group" data-code="TR" data-count="2">
    <circle class="map-point-hit" pointer-events="all" cx="430.0" cy="97.0" r="7" />
    <circle class="map-point" pointer-events="none" cx="430.0" cy="97.0" r="2.98" />
    <title>TR · 2</title>
  </g>
  <g class="map-point-group" data-code="AO" data-count="1">
    <circle class="map-point-hit" pointer-events="all" cx="397.0" cy="200.5" r="7" />
    <circle class="map-point" pointer-events="none" cx="397.0" cy="200.5" r="2.75" />
    <title>AO · 1</title>
  </g>
  <g class="map-point-group" data-code="AZ" data-count="1">
    <circle class="map-point-hit" pointer-events="all" cx="463.0" cy="93.9" r="7" />
    <circle class="map-point" pointer-events="none" cx="463.0" cy="93.9" r="2.75" />
    <title>AZ · 1</title>
  </g>
  <g class="map-point-group" data-code="BB" data-count="1">
    <circle class="map-point-hit" pointer-events="all" cx="240.9" cy="148.9" r="7" />
    <circle class="map-point" pointer-events="none" cx="240.9" cy="148.9" r="2.75" />
    <title>BB · 1</title>
  </g>
  <g class="map-point-group" data-code="BG" data-count="1">
    <circle class="map-point-hit" pointer-events="all" cx="410.0" cy="88.9" r="7" />
    <circle class="map-point" pointer-events="none" cx="410.0" cy="88.9" r="2.75" />
    <title>BG · 1</title>
  </g>
  <g class="map-point-group" data-code="BH" data-count="1">
    <circle class="map-point-hit" pointer-events="all" cx="457.1" cy="130.0" r="7" />
    <circle class="map-point" pointer-events="none" cx="457.1" cy="130.0" r="2.75" />
    <title>BH · 1</title>
  </g>
  <g class="map-point-group" data-code="BS" data-count="1">
    <circle class="map-point-hit" pointer-events="all" cx="208.0" cy="126.6" r="7" />
    <circle class="map-point" pointer-events="none" cx="208.0" cy="126.6" r="2.75" />
    <title>BS · 1</title>
  </g>
  <g class="map-point-group" data-code="CL" data-count="1">
    <circle class="map-point-hit" pointer-events="all" cx="218.0" cy="235.6" r="7" />
    <circle class="map-point" pointer-events="none" cx="218.0" cy="235.6" r="2.75" />
    <title>CL · 1</title>
  </g>
  <g class="map-point-group" data-code="CX" data-count="1">
    <circle class="map-point-hit" pointer-events="all" cx="571.3" cy="196.5" r="7" />
    <circle class="map-point" pointer-events="none" cx="571.3" cy="196.5" r="2.75" />
    <title>CX · 1</title>
  </g>
  <g class="map-point-group" data-code="DZ" data-count="1">
    <circle class="map-point-hit" pointer-events="all" cx="366.0" cy="119.1" r="7" />
    <circle class="map-point" pointer-events="none" cx="366.0" cy="119.1" r="2.75" />
    <title>DZ · 1</title>
  </g>
  <g class="map-point-group" data-code="EG" data-count="1">
    <circle class="map-point-hit" pointer-events="all" cx="420.0" cy="121.1" r="7" />
    <circle class="map-point" pointer-events="none" cx="420.0" cy="121.1" r="2.75" />
    <title>EG · 1</title>
  </g>
  <g class="map-point-group" data-code="EH" data-count="1">
    <circle class="map-point-hit" pointer-events="all" cx="334.0" cy="126.1" r="7" />
    <circle class="map-point" pointer-events="none" cx="334.0" cy="126.1" r="2.75" />
    <title>EH · 1</title>
  </g>
  <g class="map-point-group" data-code="ES" data-count="1">
    <circle class="map-point-hit" pointer-events="all" cx="352.0" cy="95.0" r="7" />
    <circle class="map-point" pointer-events="none" cx="352.0" cy="95.0" r="2.75" />
    <title>ES · 1</title>
  </g>
  <g class="map-point-group" data-code="GR" data-count="1">
    <circle class="map-point-hit" pointer-events="all" cx="412.0" cy="97.0" r="7" />
    <circle class="map-point" pointer-events="none" cx="412.0" cy="97.0" r="2.75" />
    <title>GR · 1</title>
  </g>
  <g class="map-point-group" data-code="HU" data-count="1">
    <circle class="map-point-hit" pointer-events="all" cx="400.0" cy="80.9" r="7" />
    <circle class="map-point" pointer-events="none" cx="400.0" cy="80.9" r="2.75" />
    <title>HU · 1</title>
  </g>
  <g class="map-point-group" data-code="IL" data-count="1">
    <circle class="map-point-hit" pointer-events="all" cx="430.3" cy="112.1" r="7" />
    <circle class="map-point" pointer-events="none" cx="430.3" cy="112.1" r="2.75" />
    <title>IL · 1</title>
  </g>
  <g class="map-point-group" data-code="IO" data-count="1">
    <circle class="map-point-hit" pointer-events="all" cx="503.0" cy="187.4" r="7" />
    <circle class="map-point" pointer-events="none" cx="503.0" cy="187.4" r="2.75" />
    <title>IO · 1</title>
  </g>
  <g class="map-point-group" data-code="JO" data-count="1">
    <circle class="map-point-hit" pointer-events="all" cx="440.0" cy="113.0" r="7" />
    <circle class="map-point" pointer-events="none" cx="440.0" cy="113.0" r="2.75" />
    <title>JO · 1</title>
  </g>
  <g class="map-point-group" data-code="LV" data-count="1">
    <circle class="map-point-hit" pointer-events="all" cx="410.0" cy="60.8" r="7" />
    <circle class="map-point" pointer-events="none" cx="410.0" cy="60.8" r="2.75" />
    <title>LV · 1</title>
  </g>
  <g class="map-point-group" data-code="MA" data-count="1">
    <circle class="map-point-hit" pointer-events="all" cx="350.0" cy="111.0" r="7" />
    <circle class="map-point" pointer-events="none" cx="350.0" cy="111.0" r="2.75" />
    <title>MA · 1</title>
  </g>
  <g class="map-point-group" data-code="MX" data-count="1">
    <circle class="map-point-hit" pointer-events="all" cx="156.0" cy="129.1" r="7" />
    <circle class="map-point" pointer-events="none" cx="156.0" cy="129.1" r="2.75" />
    <title>MX · 1</title>
  </g>
  <g class="map-point-group" data-code="NP" data-count="1">
    <circle class="map-point-hit" pointer-events="all" cx="528.0" cy="119.1" r="7" />
    <circle class="map-point" pointer-events="none" cx="528.0" cy="119.1" r="2.75" />
    <title>NP · 1</title>
  </g>
  <g class="map-point-group" data-code="PH" data-count="1">
    <circle class="map-point-hit" pointer-events="all" cx="604.0" cy="149.2" r="7" />
    <circle class="map-point" pointer-events="none" cx="604.0" cy="149.2" r="2.75" />
    <title>PH · 1</title>
  </g>
  <g class="map-point-group" data-code="PL" data-count="1">
    <circle class="map-point-hit" pointer-events="all" cx="400.0" cy="70.8" r="7" />
    <circle class="map-point" pointer-events="none" cx="400.0" cy="70.8" r="2.75" />
    <title>PL · 1</title>
  </g>
  <g class="map-point-group" data-code="PT" data-count="1">
    <circle class="map-point-hit" pointer-events="all" cx="344.0" cy="96.0" r="7" />
    <circle class="map-point" pointer-events="none" cx="344.0" cy="96.0" r="2.75" />
    <title>PT · 1</title>
  </g>
  <g class="map-point-group" data-code="RO" data-count="1">
    <circle class="map-point-hit" pointer-events="all" cx="418.0" cy="82.9" r="7" />
    <circle class="map-point" pointer-events="none" cx="418.0" cy="82.9" r="2.75" />
    <title>RO · 1</title>
  </g>
  <g class="map-point-group" data-code="SA" data-count="1">
    <circle class="map-point-hit" pointer-events="all" cx="450.0" cy="125.1" r="7" />
    <circle class="map-point" pointer-events="none" cx="450.0" cy="125.1" r="2.75" />
    <title>SA · 1</title>
  </g>
  <g class="map-point-group" data-code="SE" data-count="1">
    <circle class="map-point-hit" pointer-events="all" cx="390.0" cy="50.7" r="7" />
    <circle class="map-point" pointer-events="none" cx="390.0" cy="50.7" r="2.75" />
    <title>SE · 1</title>
  </g>
  <g class="map-point-group" data-code="SH" data-count="1">
    <circle class="map-point-hit" pointer-events="all" cx="348.6" cy="207.4" r="7" />
    <circle class="map-point" pointer-events="none" cx="348.6" cy="207.4" r="2.75" />
    <title>SH · 1</title>
  </g>
  <g class="map-point-group" data-code="TH" data-count="1">
    <circle class="map-point-hit" pointer-events="all" cx="560.0" cy="145.2" r="7" />
    <circle class="map-point" pointer-events="none" cx="560.0" cy="145.2" r="2.75" />
    <title>TH · 1</title>
  </g>
  <g class="map-point-group" data-code="TM" data-count="1">
    <circle class="map-point-hit" pointer-events="all" cx="480.0" cy="95.0" r="7" />
    <circle class="map-point" pointer-events="none" cx="480.0" cy="95.0" r="2.75" />
    <title>TM · 1</title>
  </g>
  <g class="map-point-group" data-code="TN" data-count="1">
    <circle class="map-point-hit" pointer-events="all" cx="378.0" cy="107.0" r="7" />
    <circle class="map-point" pointer-events="none" cx="378.0" cy="107.0" r="2.75" />
    <title>TN · 1</title>
  </g>
  <g class="map-point-group" data-code="VE" data-count="1">
    <circle class="map-point-hit" pointer-events="all" cx="228.0" cy="159.3" r="7" />
    <circle class="map-point" pointer-events="none" cx="228.0" cy="159.3" r="2.75" />
    <title>VE · 1</title>
  </g>
</g>
<g class="map-labels">
<text x="553.0" y="98.0" text-anchor="end">CN 515</text>
<text x="152.0" y="84.0" text-anchor="end">US 113</text>
</g>
</svg>`,cr={class:"trend-line"},er=["viewBox","aria-label"],rr=["id"],nr=["stop-color"],ir=["stop-color"],lr={class:"trend-line__grid","aria-hidden":"true"},tr=["x2","y1","y2"],ar=["d","fill"],or=["d","stroke"],sr=["cx","cy","fill"],yr={class:"trend-line__axis","aria-hidden":"true"},Q=320,D=88,K=4,E=8,xr=S({__name:"TrendLine",props:{points:{},labels:{},color:{},title:{}},setup(t){const r=t,d=xc(),o=C(()=>Math.max(...r.points,1)),a=C(()=>{const f=r.points.length,b=Math.max(f-1,1);return r.points.map((s,T)=>({x:K+T/b*(Q-K*2),y:D-E-s/o.value*(D-E*2),value:s}))}),y=C(()=>a.value.map((f,b)=>`${b===0?"M":"L"}${f.x.toFixed(2)},${f.y.toFixed(2)}`).join(" ")),p=C(()=>`${y.value} L${a.value.at(-1)?.x.toFixed(2)},${D-E} L${a.value[0]?.x.toFixed(2)},${D-E} Z`),x=C(()=>[.25,.5,.75].map(f=>D-E-f*(D-E*2))),g=C(()=>a.value.at(-1)),h=C(()=>r.color==="teal"?"var(--c-teal)":"var(--c-blue)"),m=C(()=>r.labels[0]??""),M=C(()=>r.labels.at(-1)??"");return(f,b)=>(i(),l("figure",cr,[(i(),l("svg",{viewBox:`0 0 ${Q} ${D}`,role:"img","aria-label":`${t.title}: cumulative download trend`,preserveAspectRatio:"xMidYMid meet"},[c("defs",null,[c("linearGradient",{id:`trend-fill-${e(d)}`,x1:"0",y1:"0",x2:"0",y2:"1"},[c("stop",{offset:"0%","stop-color":h.value,"stop-opacity":"0.16"},null,8,nr),c("stop",{offset:"100%","stop-color":h.value,"stop-opacity":"0"},null,8,ir)],8,rr)]),c("g",lr,[(i(!0),l(_,null,I(x.value,s=>(i(),l("line",{key:s,x1:K,x2:Q-K,y1:s,y2:s},null,8,tr))),128))]),c("path",{class:"trend-line__area",d:p.value,fill:`url(#trend-fill-${e(d)})`},null,8,ar),c("path",{class:"trend-line__stroke",d:y.value,stroke:h.value},null,8,or),g.value?(i(),l("circle",{key:0,class:"trend-line__dot",cx:g.value.x,cy:g.value.y,r:"3.1",fill:h.value},null,8,sr)):B("",!0)],8,er)),c("figcaption",yr,[c("span",null,n(m.value),1),c("span",null,n(M.value),1)])]))}}),pr=H(xr,[["__scopeId","data-v-ea9092d5"]]),dr=[{name:"RoboCOIN",value:"98.98M",note:"6.87M HF · 92.11M MS",tag:"NOV 2026",points:[45.454404,49.180568,49.194287,50.501784,51.183149,51.458879,51.501662,52.253976,54.672219,55.495406,55.94475,56.811995,57.434043,57.750932,58.535734,59.156433,59.808472,60.237995,60.295079,60.316792,60.657695,62.33582,62.464055,64.116892,64.315356,64.581917,66.741445,66.894636,67.120732,67.243966,67.480212,68.220526,69.290501,69.71825,70.444841,71.742377,73.120442,73.528838,73.537532,73.728035,73.728035,74.403406,74.517566,74.903819,75.088008,76.540763,77.4305,77.669468,78.14417,78.31492,78.532068,79.638815,80.809477,81.735026,82.45444,83.43977,84.567314,85.335862,85.335862,85.335862,85.335862,85.335862,85.335862,85.335862,85.335862,85.335862,85.335862,85.591948,86.067334,86.312253,87.2688,87.891345,89.052455,89.422306,89.452816,89.453438,89.5429,89.924651,90.938727,91.724661,91.940508,92.025693,92.025693,98.818648,98.853112,98.853112,98.908219,98.981433],labels:["SEP 01","NOV 27"],color:"blue"},{name:"HumanCOIN",value:"508.5K",note:"439.4K HF · 69.2K MS",tag:"NOV 2026",points:[.353655,.508529,.508549],labels:["NOV 25","NOV 27"],color:"teal"}],mr=dr.map(t=>({...t,color:t.color})),ur=[{code:"CN",count:515,primary:!0},{code:"US",count:113},{code:"KR",count:26},{code:"SG",count:23},{code:"DE",count:22},{code:"JP",count:20}],cc=[{key:"vla",label:{en:"VLA",zh:"VLA"},allHref:"usage/?direction=vla",items:[{work:"Qwen-RobotManip",org:"Qwen Team, Alibaba",logo:"img/companies/qwen.svg",mark:"QW"},{work:"H-VLA",org:"Samsung",logo:"img/companies/samsung.png",mark:"SS"},{work:"CHAMP",org:"D-Robotics · CASIA",logo:"img/companies/d-robotics.png",mark:"DR"},{work:"One Policy, Many Embodiments",org:"Xiaomi · University of Macau",logo:"img/companies/xiaomi.svg",mark:"MI"},{work:"JoyAI-RA 0.5",org:"JD · Joy Future Academy",logo:"img/companies/jd.png",mark:"JD"},{work:"Wall-OSS-0.5",org:"X Square Robot",logo:"img/companies/x-square.png",mark:"XS"},{work:"RoboAtom",org:"Shanghai AI Lab",logo:"img/companies/shanghai-ai-lab-square.png",mark:"SAIL"},{work:"NAT",org:"UT Dallas · Stanford",logo:"img/companies/stanford.png",mark:"SU"}]},{key:"wam",label:{en:"WAM",zh:"WAM"},allHref:"usage/?direction=wam",items:[{work:"ABot-M0.5",org:"AMAP CV Lab, Alibaba",logo:"img/companies/alibaba.png",mark:"AL"},{work:"LDA-1B",org:"Galbot · Peking University",logo:"img/companies/galbot.png",mark:"G"},{work:"AHA-WAM",org:"SJTU · Baidu · Shanghai AI Lab",logo:"img/companies/baidu.svg",mark:"BD"},{work:"OpenWAM",org:"Stanford University",logo:"img/companies/stanford.png",mark:"SU"},{work:"ABot-PhysWorld",org:"AMAP CV Lab, Alibaba",logo:"img/companies/alibaba.png",mark:"AL"},{work:"Video Prediction Policy 2",org:"UC Berkeley",logo:"img/partners/berkeley.png",mark:"UCB"},{work:"RxBrain",org:"Tencent Robotics X · Hunyuan",logo:"img/companies/tencent.png",mark:"TX"},{work:"ThinkWorld",org:"NVIDIA · KAIST",logo:"img/companies/nvidia.svg",mark:"NV",href:"https://thinkworld-project.github.io/"}]},{key:"wm",label:{en:"World models",zh:"世界模型"},allHref:"usage/?direction=wm",items:[{work:"Causal World Modeling",org:"Robbyant · Ant Group",logo:"img/companies/ant.png",mark:"AN"},{work:"ViewDreamer",org:"Meta AI · Imperial College",logo:"img/companies/meta.svg",mark:"ME"},{work:"ProWorld",org:"Meituan · Sun Yat-sen",logo:"img/companies/meituan.svg",mark:"MT"},{work:"World Value Models",org:"ByteDance Seed · PKU · Tsinghua",logo:"img/companies/bytedance.svg",mark:"BD"},{work:"World Models as Native LAM",org:"SenseTime · NTU · ACE Robotics",logo:"img/companies/sensetime.png",mark:"ST"}]},{key:"benchmark",label:{en:"Benchmarks",zh:"评测基准"},allHref:"usage/?direction=benchmark",items:[{work:"LARY",org:"Meituan",logo:"img/companies/meituan.svg",mark:"MT"},{work:"VERDI",org:"Tsinghua · BAAI · Macau",logo:"img/companies/tsinghua.svg",mark:"TH"}]}],gr={id:"impact",class:"section"},hr={class:"shell"},_r={class:"impact-board"},vr={class:"band band--top"},br={class:"downloads"},kr={class:"band__head"},fr={class:"band__label"},Ar={class:"band__note"},$r={class:"trends"},wr={class:"trend__top"},Ir={class:"trend__name"},Mr={class:"trend__tag"},zr={class:"trend__value"},Cr={class:"trend__note"},Sr={class:"usage"},Rr={class:"band__head"},Tr={class:"band__label"},Hr={class:"band__note"},Or=["innerHTML"],Nr={class:"map-tip__code"},Br={class:"map-tip__count"},Lr={class:"map-hint"},Dr={class:"map-legend"},Pr={class:"map-legend__count"},Er={class:"band band--branches"},Gr={class:"band__head"},Ur={class:"band__label"},Vr={class:"band__note"},Fr={class:"branches"},Wr={class:"branch__head"},jr={class:"branch__title"},Kr=["href"],Jr={class:"branch__list"},Xr=["href","target","rel"],qr={class:"branch__logo","aria-hidden":"true"},Yr=["src"],Zr={key:1,class:"branch__monogram"},Qr={class:"branch__copy"},cn={class:"branch__work"},en={class:"branch__org"},rn={class:"impact__all"},nn={class:"impact__all-link",href:"usage/"},ln=S({__name:"ImpactSection",setup(t){const{t:r}=R(),d=C(()=>[[cc[0]],[cc[1]],cc.slice(2)]),o=N(null);function a(y){const x=y.target?.closest?.(".map-point-group");if(!x){o.value=null;return}const g=x.dataset.code,h=Number(x.dataset.count);if(!g||!Number.isFinite(h)){o.value=null;return}const m=y.currentTarget.getBoundingClientRect();o.value={code:g,count:h,x:Math.min(Math.max(y.clientX-m.left,38),m.width-38),y:y.clientY-m.top}}return(y,p)=>(i(),l("section",gr,[c("div",hr,[k(Y,{num:e(z).num,kicker:e(z).kicker,title:e(z).title,aside:e(z).aside},null,8,["num","kicker","title","aside"]),c("div",_r,[c("section",vr,[c("div",br,[c("header",kr,[c("p",fr,n(e(r)(e(z).cards.downloads.label)),1),c("p",Ar,n(e(r)(e(z).cards.downloads.note)),1)]),c("div",$r,[(i(!0),l(_,null,I(e(mr),x=>(i(),l("article",{key:x.name,class:"trend"},[c("div",wr,[c("p",Ir,n(x.name),1),c("span",Mr,n(x.tag),1)]),c("p",zr,n(x.value),1),k(pr,{points:x.points,labels:x.labels,color:x.color,title:x.name},null,8,["points","labels","color","title"]),c("p",Cr,n(x.note),1)]))),128))])]),c("div",Sr,[c("header",Rr,[c("p",Tr,n(e(r)(e(z).cards.map.label)),1),c("p",Hr,n(e(r)(e(z).cards.map.note)),1)]),c("div",{class:"map-frame",onMouseover:a,onMousemove:a,onMouseleave:p[0]||(p[0]=x=>o.value=null)},[c("div",{class:"usage-map",innerHTML:e(Qe)},null,8,Or),o.value?(i(),l("div",{key:0,class:"map-tip",style:X({left:`${o.value.x}px`,top:`${o.value.y}px`})},[c("span",Nr,n(o.value.code),1),c("span",Br,n(o.value.count),1)],4)):B("",!0)],32),c("p",Lr,n(e(r)(e(z).cards.map.hint)),1),c("ul",Dr,[(i(!0),l(_,null,I(e(ur),x=>(i(),l("li",{key:x.code},[c("span",{class:F(["map-legend__dot",{"is-primary":x.primary}])},null,2),c("span",null,n(x.code),1),c("span",Pr,n(x.count),1)]))),128))])])]),c("section",Er,[c("header",Gr,[c("p",Ur,n(e(r)(e(z).cards.branches.label)),1),c("p",Vr,n(e(r)(e(z).cards.branches.note)),1)]),c("div",Fr,[(i(!0),l(_,null,I(d.value,(x,g)=>(i(),l("div",{key:g,class:F(["branch-column",{"branch-column--stacked":x.length>1}])},[(i(!0),l(_,null,I(x,h=>(i(),l("section",{key:h.key,class:"branch"},[c("header",Wr,[c("h3",jr,n(e(r)(h.label)),1),c("a",{class:"branch__all",href:h.allHref},[w(n(e(r)(e(z).branchLink))+" ",1),p[1]||(p[1]=c("span",{"aria-hidden":"true"},"↗",-1))],8,Kr)]),c("ul",Jr,[(i(!0),l(_,null,I(h.items,m=>(i(),l("li",{key:m.work},[c("a",{class:"branch__item",href:m.href??h.allHref,target:m.href?"_blank":void 0,rel:m.href?"noopener noreferrer":void 0},[c("span",qr,[m.logo?(i(),l("img",{key:0,src:m.logo,alt:""},null,8,Yr)):(i(),l("span",Zr,n(m.mark),1))]),c("span",Qr,[c("span",cn,n(m.work),1),c("span",en,n(m.org),1)]),p[2]||(p[2]=c("span",{class:"branch__arrow","aria-hidden":"true"},"↗",-1))],8,Xr)]))),128))])]))),128))],2))),128))])])]),c("div",rn,[c("a",nn,[w(n(e(r)(e(z).allLink))+" ",1),p[3]||(p[3]=c("span",{"aria-hidden":"true"},"↗",-1))])])])]))}}),tn=H(ln,[["__scopeId","data-v-637a2849"]]),an={id:"member",class:"section"},on={class:"shell"},sn={class:"members"},yn={class:"member__head"},xn={class:"member__index"},pn={class:"member__name"},dn=["href"],mn={class:"member__role"},un={class:"member__bio"},gn={class:"member__links"},hn=["href"],_n=["href"],vn=S({__name:"PeopleSection",setup(t){const{t:r}=R();return(d,o)=>{const a=nc("reveal");return i(),l("section",an,[c("div",on,[k(Y,{num:e(P).num,kicker:e(P).kicker,title:e(P).title,aside:e(P).lede},null,8,["num","kicker","title","aside"]),c("div",sn,[(i(!0),l(_,null,I(e(P).members,(y,p)=>G((i(),l("article",{key:y.name,class:"member"},[c("div",yn,[c("span",xn,n(String(p+1).padStart(2,"0")),1),c("h3",pn,[y.home?(i(),l("a",{key:0,href:y.home,target:"_blank",rel:"noopener noreferrer"},[w(n(y.name)+" ",1),o[0]||(o[0]=c("span",{class:"member__arrow","aria-hidden":"true"},"↗",-1))],8,dn)):(i(),l(_,{key:1},[w(n(y.name),1)],64))])]),c("p",mn,n(e(r)(y.role)),1),c("p",un,n(e(r)(y.bio)),1),c("div",gn,[y.email?(i(),l("a",{key:0,href:`mailto:${y.email}`},n(y.email),9,hn)):B("",!0),y.home?(i(),l("a",{key:1,href:y.home,target:"_blank",rel:"noopener noreferrer"},[w(n(e(r)(e(P).homeLabel))+" ",1),o[1]||(o[1]=c("span",{"aria-hidden":"true"},"↗",-1))],8,_n)):B("",!0)])])),[[a]])),128))])])])}}}),bn=H(vn,[["__scopeId","data-v-27acdc7b"]]),kn={id:"partners",class:"section"},fn={class:"shell"},An={class:"partners"},$n={class:"partners__head"},wn={class:"partners__label"},In={class:"partners__count"},Mn={class:"partner-grid"},zn={class:"partner__logo","aria-hidden":"true"},Cn=["src"],Sn={key:1,class:"partner__mark"},Rn={class:"partner__name"},Tn={class:"partners__foot"},Hn=S({__name:"PartnersSection",setup(t){const{t:r}=R();return(d,o)=>(i(),l("section",kn,[c("div",fn,[k(Y,{num:e(L).num,kicker:e(L).kicker,title:e(L).title,aside:e(L).lede},null,8,["num","kicker","title","aside"]),c("div",An,[(i(!0),l(_,null,I(e(L).groups,a=>(i(),l("section",{key:a.id,class:"partners__group"},[c("header",$n,[c("h3",wn,n(e(r)(a.label)),1),c("span",In,n(a.items.length),1)]),c("ul",Mn,[(i(!0),l(_,null,I(a.items,y=>(i(),l("li",{key:y.name,class:"partner"},[c("span",zn,[y.logo?(i(),l("img",{key:0,src:y.logo,alt:""},null,8,Cn)):(i(),l("span",Sn,n(y.mark),1))]),c("span",Rn,n(y.name),1)]))),128))])]))),128))]),c("div",Tn,[c("span",null,n(e(r)(e(L).host)),1),c("span",null,n(e(r)(e(L).source)),1)])])]))}}),On=H(Hn,[["__scopeId","data-v-2ed7a423"]]),Nn={class:"footer"},Bn={class:"shell"},Ln={class:"footer__main"},Dn={class:"footer__brand-col"},Pn={class:"footer__tagline"},En=["aria-label"],Gn=["href","target","rel"],Un={key:0,"aria-hidden":"true"},Vn={class:"footer__bottom"},Fn="img/baai-mark.png",Wn=S({__name:"SiteFooter",setup(t){const{t:r}=R(),d=new Date().getFullYear();function o(){window.scrollTo({top:0,behavior:"smooth"})}return(a,y)=>(i(),l("footer",Nn,[c("div",Bn,[c("div",Ln,[c("div",Dn,[c("div",{class:"footer__brand"},[c("img",{src:Fn,alt:"BAAI"}),y[0]||(y[0]=c("span",null,"AhaData",-1))]),c("p",Pn,n(e(r)(e(j).tagline)),1)]),c("nav",{class:"footer__links","aria-label":e(r)(e(j).linksLabel)},[(i(!0),l(_,null,I(e(j).links,p=>(i(),l("a",{key:p.href,href:p.href,target:p.external?"_blank":void 0,rel:p.external?"noopener noreferrer":void 0},[w(n(e(r)(p.label)),1),p.external?(i(),l("span",Un," ↗")):B("",!0)],8,Gn))),128))],8,En)]),c("div",Vn,[c("span",null,"© "+n(e(d))+" "+n(e(v).group)+" · BAAI",1),c("span",null,n(e(r)(e(j).rights)),1),c("button",{class:"footer__top",type:"button",onClick:o},n(e(r)(e(O).toTop))+" ↑",1)])])]))}}),jn=H(Wn,[["__scopeId","data-v-3ffc04c6"]]),Kn={class:"skip-link",href:"#main"},Jn={id:"main"},Xn=S({__name:"App",setup(t){const{t:r}=R();return(d,o)=>(i(),l(_,null,[c("a",Kn,n(e(r)(e(O).skip)),1),k(Oc),c("main",Jn,[k(he),k(Ze),k(tn),k(bn),k(On)]),k(jn)],64))}}),q=new WeakMap;let V=null;function qn(){return typeof window<"u"&&window.matchMedia("(prefers-reduced-motion: reduce)").matches}function Yn(){return V||(V=new IntersectionObserver(t=>{for(const r of t)r.isIntersecting&&(q.get(r.target)?.(!0),q.delete(r.target),V?.unobserve(r.target))},{rootMargin:"0px 0px -10% 0px",threshold:.06})),V}const Zn={mounted(t,r){if(t.classList.add("reveal"),typeof r.value=="number"&&t.style.setProperty("--reveal-delay",`${r.value}ms`),qn()||!("IntersectionObserver"in window)){t.classList.add("is-in");return}q.set(t,()=>t.classList.add("is-in")),Yn().observe(t)},unmounted(t){q.delete(t),V?.unobserve(t)}},Qn={en:{title:"AhaData Group — A team for human and robot data",description:"AhaData Group is a research team at BAAI. We build HumanCOIN and RoboCOIN, the physiological and physical sides of manipulation, with capture and annotation around them.",social:"A research team at BAAI, building the data layer for human and robot manipulation.",locale:"en_US"},zh:{title:"AhaData Group — 做人类与机器人数据的团队",description:"AhaData Group 是 BAAI 的一支研究团队，构建 HumanCOIN 与 RoboCOIN 两个人类与机器人操作数据集，并延伸到采集、标注与评测。",social:"BAAI 的一支研究团队，做人类与机器人操作数据的底层设施。",locale:"zh_CN"}};function J(t,r,d){const o=document.querySelector(t);o&&o.setAttribute(r,d)}function ci(){const{lang:t}=R();pc(t,r=>{const d=Qn[r];document.title=d.title,J('meta[name="description"]',"content",d.description),J('meta[property="og:title"]',"content",d.title),J('meta[property="og:description"]',"content",d.social),J('meta[property="og:locale"]',"content",d.locale)},{immediate:!0})}dc();ci();mc(Xn).directive("reveal",Zn).mount("#app");
