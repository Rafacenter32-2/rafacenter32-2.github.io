import{_ as S}from"../chunks/Cxlg6o2h.js";import{_ as k}from"../chunks/BJzCNrVG.js";import{a as h,f as x}from"../chunks/CtnFBxFW.js";import{G as z,K as p,J as D,M as q,i as B,O as t,$ as M,Q as o,T,m as l,R as P}from"../chunks/DWy9V7LJ.js";import{s as y}from"../chunks/BGTfESOo.js";import{e as R}from"../chunks/FZgVdTTV.js";import{h as G}from"../chunks/CE2o6xOs.js";import{s as w,p as J}from"../chunks/CpPGzrOz.js";import{r as K}from"../chunks/BtQry8Af.js";const Q=`---\r
title: welcome! :D\r
---\r
# welcome to my website :D\r
\r
### thank you for visiting my website :D, i hope you like it ^-^\r
\r
this website took 3 to 4 months to make and im going to continue to improve it, it serves as an hub for all things i do and etc.\r
\r
i will probably not update the blog that frequently because the way i made it, and i dont have much to talk so bye!`,A=Object.freeze(Object.defineProperty({__proto__:null,default:Q},Symbol.toStringTag,{value:"Module"})),C=`---\r
title: Bem vindo! :D\r
---\r
# Bem vindo ao meu website :D\r
\r
### muito obrigado por ter visitado meu website :D, eu espero que voce goste dele ^-^\r
\r
esse website demorou um 3 a 4 meses para fazer e ainda vou continuar a melhorar ele com o tempo, e ele serve como um hub para as coisas que faço e etc.\r
\r
eu provavelmente não vou atualizar o blog muito mas por causa do jeito que eu fiz o website e não tenho muito oq falar agora então é so!`,E=Object.freeze(Object.defineProperty({__proto__:null,default:C},Symbol.toStringTag,{value:"Module"}));async function F({params:u}){const m=u.lang??"pt",g=Object.assign({"/src/lib/posts/eng/bem vindo.md":S,"/src/lib/posts/pt/bem vindo.md":k}),c=Object.assign({"/src/lib/posts/eng/bem vindo.md":A,"/src/lib/posts/pt/bem vindo.md":E});return{posts:Object.entries(g).filter(([a])=>a.includes(`/posts/${m}`)).map(([a,r])=>{const e=c[a].default.replace(/^---[\s\S]*?---/,"").replace(/^---$/gm,"").replace(/!\[.*\]\(.*\)/g,"").replace(/\[(.*)\]\(.*\)/g,"$1").replace(/[*_~`#]/g,"").replace(/>+/g,"").replace(/\n+/g," ").replace(/\s+/g," ").trim(),i=e.length>60?`${e.substring(0,60)}...`:e,d=a.split("/").pop()?.replace(".md",""),n=r.metadata;return{title:n.title,img:n.img,slug:d,preview:i}})}}const te=Object.freeze(Object.defineProperty({__proto__:null,load:F},Symbol.toStringTag,{value:"Module"}));var H=x('<section class="box"><a><div class="flex flex-col"><img alt="" class="rounded-2xl"/> <div><h1 class=" font-semibold"> </h1> <p class="text-xs"> </p></div></div></a></section>'),I=x('<div id="enable_background_2"></div> <main class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"><section class="box"><h1>meu Blog ^-^</h1></section> <!></main>',1);function oe(u,m){z(m,!0);let g=P(()=>J.url.pathname);var c=I();G("pyn1lh",r=>{B(()=>{M.title="Rafacenter Blog"})});var v=p(D(c),2),a=p(t(v),2);R(a,17,()=>m.data.posts,r=>r.slug,(r,s)=>{var e=H(),i=t(e),d=t(i),n=t(d),_=p(n,2),b=t(_),j=t(b,!0);o(b);var f=p(b,2),O=t(f,!0);o(f),o(_),o(d),o(i),o(e),T($=>{w(i,"href",$),w(n,"src",l(s).img),y(j,l(s).title),y(O,l(s).preview)},[()=>K(`${l(g)}/${l(s).slug}`)]),h(r,e)}),o(v),h(u,c),q()}export{oe as component,te as universal};
