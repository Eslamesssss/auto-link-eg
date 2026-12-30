(()=>{
'use strict';
const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s));
const film=$('#film'),canvas=$('#film canvas'),stage=$('#film .stage'),sections=all('#film .frame'),journey=$('#journey');
const clamp=t=>Math.max(0,Math.min(1,t)),ramp=(a,b,x)=>clamp((x-a)/(b-a)),smooth=t=>t*t*(3-2*t),ease=(a,b,x)=>smooth(ramp(a,b,x));
const still=matchMedia('(prefers-reduced-motion: reduce)');
let ww,hh,mobile,portrait,target=0,pos=0,last=0,raf=0,selected;

const pics=['cairo','showroom','suv','entry','cockpit','cairoM','suvM'];
const media=pics.map((n,i)=>{
  const img=new Image();
  img.decoding='async';
  img.onload=()=>{ try{warmTexture?.(i)}catch(e){console.warn(e)}; request() };
  return {img,n,i};
});
let renderer, warmTexture;
function fallback(){
  canvas.hidden=true;
  stage.style.background='#05080b';const layers=media.map(m=>{let el=document.createElement('div');el.style.opacity=0;el.style.backgroundImage='url(drive/'+m.n+'.webp)';stage.append(el);return el});
  return (list,blur)=>{
    layers.forEach(l=>l.style.opacity=0);
    list.forEach(({index,weight,x,y,zoom})=>{
      let el=layers[index];if(index===6||index===2)el.style.backgroundSize='contain';
      
      el.style.backgroundPosition=(100*x)+'% '+(100*y)+'%';
      el.style.transform='translate3d(0,0,0) scale('+zoom+')';
      el.style.opacity=weight;
      
      el.style.zIndex=selected.indexOf(index);
    })
  }
}
// A perspective mesh per scene. Inverse distances model the road, aisle,
// vehicle and cabin, so lateral travel and dolly motion have different parallax.
function cinema(){
 const gl=canvas.getContext('webgl',{antialias:false,alpha:false,powerPreference:'low-power'});
 if(!gl)return fallback();
 const program=gl.createProgram();
 function compile(type,body){
   const sh=gl.createShader(type);gl.shaderSource(sh,body);gl.compileShader(sh);
   if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));
   gl.attachShader(program,sh)
 }
 compile(gl.VERTEX_SHADER,`
 attribute vec2 uv;
 uniform vec2 framing, center, shift;
 uniform float travel, roll, aspect;
 uniform mediump int scene;
 varying mediump vec2 tex;
 void main(){
   tex=uv;
   vec2 p=uv-.5;
   float inv=.33;
   if(scene==0 || scene==5){
     float ground=smoothstep(.43,.97,uv.y);
     inv=.09+.87*ground+.12*max(0.,.4-uv.x);
   }else if(scene==1){
     inv=.115+max(abs(p.x)*1.36,abs(p.y)*1.78);
   }else if(scene==2 || scene==6){
     float height=scene==2?1.:2.95;
     float body=1.-smoothstep(.34,.53,length(vec2(p.x,p.y*height)));
     inv=.36+.32*body+.12*(1.-uv.x)+.15*uv.y;
   }else if(scene==3){
     inv=.25+.51*smoothstep(.1,.9,uv.y)+.45*smoothstep(.25,.47,abs(p.x));
   }else{
     inv=.09+.63*smoothstep(.32,.70,uv.y)+.18*smoothstep(.32,.5,abs(p.x));
   }
   float depth=1./inv;
   vec2 world=(uv-center)*depth-shift;
   float z=depth-travel;
   vec2 pt=world*framing*vec2(2.,-2.);
   float a=sin(roll),b=cos(roll);
   pt=mat2(b,a*aspect,-a/aspect,b)*pt;
   gl_Position=vec4(pt,0.,z);
 }`);
 compile(gl.FRAGMENT_SHADER,`
 precision mediump float;
 uniform sampler2D photo;
 uniform float opacity, speed, t;
 uniform mediump int scene;
 varying mediump vec2 tex;
 void main(){
   vec2 p=tex;
   vec3 c=texture2D(photo,p).rgb;
   if(speed>.004){
     vec2 ray=(p-vec2(.50,.50))*.034*speed;
     for(int j=1;j<5;j++)c+=texture2D(photo,p-ray*float(j)).rgb;
     c/=5.;
   }
   float red=smoothstep(.13,.48,c.r-max(c.g,c.b));
   if(scene==0 || scene==5 || scene==1){
     float lead=1.06-t*(scene==1?.64:.61);
     float pulse=1.-smoothstep(0.,.12,abs(lead-p.y));
     c+=red*pulse*vec3(.55,.19,.105);
   }
   if(scene==2 || scene==6){
     vec2 lamp=scene==2?vec2(.45,.443):vec2(.44,.49);
     vec2 rel=(p-lamp)*vec2(1.,scene==2?.56:1.78);
     float glow=exp(-14.*length(rel))+.24*exp(-63.*length(rel*vec2(.09,1.)));
     c+=vec3(.56,.77,1.)*glow*(1.-smoothstep(.0,.44,t));
     c+=red*.18*vec3(1.,.17,.09);
   }
   if(scene==4){
     float on=smoothstep(.16,.63,t);
     float dials=1.-smoothstep(.078,.103,length((p-vec2(.44,.60))*vec2(.65,1.)));
     c*=1.-(1.-on)*max(.90*dials,.86*red);
     c+=red*on*vec3(.18,.04,.04);
     c+=vec3(.15,.22,.33)*dials*(1.-smoothstep(0.,.12,abs(t-.56)));
   }
   if(scene==6 || scene==2){c*=smoothstep(0.,.08,min(p.y,1.-p.y));}
   gl_FragColor=vec4(c,opacity);
 }`);
 gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));
 gl.useProgram(program);
 const u={};for(const n of ['framing','center','shift','travel','roll','aspect','scene','opacity','speed','t'])u[n]=gl.getUniformLocation(program,n);
 const points=[],indices=[],W=82,H=56;
 for(let y=0;y<=H;y++)for(let x=0;x<=W;x++){
   points.push(x/W,y/H);
   let i=y*(W+1)+x;
   if(x<W&&y<H)indices.push(i,i+1,i+1+W,i+1,i+2+W,i+1+W);
 }
 gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(points),gl.STATIC_DRAW);
 gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(indices),gl.STATIC_DRAW);
 const loc=gl.getAttribLocation(program,'uv');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
 gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
 gl.clearColor(.015,.021,.028,1);
 function prepareTexture(index){
   const m=media[index], image=m.img;
   if(m.tex || !image.naturalWidth)return;
   m.tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,m.tex);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
   gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
   gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image);
 }
 warmTexture=prepareTexture;
 return (list,blur)=>{
   if(!list[0]?.image.naturalWidth)return;
   gl.viewport(0,0,canvas.width,canvas.height);
   gl.clear(gl.COLOR_BUFFER_BIT);
   for(let {index,image,weight,x,y,zoom,travel,dx,dy,roll,t} of list){
     if(!image.naturalWidth)continue;
     const m=media[index],ratio=ww/hh,ar=image.naturalWidth/image.naturalHeight;
     if(!m.tex)prepareTexture(index);
     gl.bindTexture(gl.TEXTURE_2D,m.tex);
     let fx=Math.max(1,ar/ratio)*zoom,fy=Math.max(1,ratio/ar)*zoom;
     if(index===6 || index===2){const fit=Math.min(1,zoom/fx);fx*=fit;fy*=fit;}
     const bound=(v,f)=>f<1?.5:Math.max(.5/f,Math.min(1-.5/f,v));
     gl.uniform2f(u.framing,fx,fy);
     gl.uniform2f(u.center,bound(x,fx),bound(y,fy));
     gl.uniform2f(u.shift,dx,dy);
     gl.uniform1f(u.travel,travel);gl.uniform1f(u.roll,roll);
     gl.uniform1f(u.aspect,ratio);gl.uniform1f(u.t,t);
     gl.uniform1f(u.speed,blur);gl.uniform1f(u.opacity,weight);
     gl.uniform1i(u.scene,index);gl.drawElements(gl.TRIANGLES,indices.length,gl.UNSIGNED_SHORT,0);
   }
 }
}
let isFallback=false;
function useFallback(){if(isFallback)return;isFallback=true;warmTexture=null;renderer=fallback();film.dataset.renderer='2d'}
try{renderer=cinema();isFallback=canvas.hidden;film.dataset.renderer=isFallback?'2d':'webgl'}catch(e){console.warn(e);useFallback()}
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();useFallback();paint(pos)});
function pose(i,t,weight){
 const index=selected[i], image=media[index].img;
 let x=.5,y=.5,zoom=1,travel=0,dx=0,dy=0,roll=0;
 if(still.matches)t=[0,.25,0,.32,1][i];
 if(i===0){
    zoom=1+.33*t+.65*t**3;
    x=(mobile?.466:Math.min(.5,.105+.395*ww/hh/1.78))+(mobile?.074:.056)*t;
    y=(mobile?.502:.46)+(mobile?.068:.056)*t;
    travel=.42*t;dx=.052*t;dy=.04*t;roll=.026*Math.sin(t*Math.PI);
 }else if(i===1){
    zoom=1+.16*t+.99*t**3;travel=.78*t;dx=-.031*Math.sin(t*Math.PI*2);dy=-.018*t;
    roll=-.015*Math.sin(t*6);y=.502;
 }else if(i===2){
    const push=ease(.555,1,t);
    zoom=1+.018*t+(mobile?1.54:1.16)*push;
    travel=.026*t+.14*push;dx=.105*push;dy=-.036*push;
    x=.5+(mobile?.116:.108)*push;y=.5-(mobile?.03:.148)*push;
    roll=.023*push;
 }else if(i===3){
    zoom=1.04+.55*t;travel=.39*t;dx=.048*(1-t);dy=-.008*t;
    x=.48+.044*t;y=.49-.036*t;roll=-.015*(1-t);
 }else{
    const q=1-smooth(t);
    x=portrait?.44:.57-.06*q;y=.48+.04*q;
    zoom=1+(portrait?.015:.13)*(1-q)+.21*q;
    dx=portrait?-.035*q:.058*(1-q);travel=.07+.08*q;dy=.012*q;
    roll=.012*q;
 }
 return {index,image,weight,x,y,zoom,travel,dx,dy,roll,t};
}
function paint(p){
 if(!selected)return;
 const cuts=[[.175,.248],[.404,.476],[.64,.714],[.797,.867]];
 const list=[];let blur=0;
 for(let i=0;i<5;i++){
   let a=cuts[i-1]||[-1,0],b=cuts[i]||[1,2];
   if(p<a[0]||p>=b[1])continue;
   let mix=ease(...a,p);
   if(still.matches)mix=+(mix>.5);
   if(mix===0)continue;
   list.push(pose(i,ramp(Math.max(0,a[0]),Math.min(.966,b[1]),p),mix));
   blur=Math.max(blur,4*mix*(1-mix)*(i===4?.44:1));
 }
 if(list.length){try{renderer(list,blur)}catch(e){console.warn(e);useFallback();renderer(list,blur)}}
 const v=[1-ease(.045,.145,p),ease(.228,.28,p)*(1-ease(.345,.415,p)),ease(.47,.524,p)*(1-ease(.57,.635,p)),ease(.865,.956,p)];
 sections.forEach((s,i)=>{
   s.style.opacity=v[i];s.inert=v[i]<.7;
   s.style.translate='0 '+(still.matches?0:(1-v[i])*(i?22:-27))+'px';
 });
 film.style.setProperty('--mask',Math.max(v[0],v[3]));
 film.classList.toggle('finished',p>.9);
 film.style.setProperty('--progress',p);
}
let distance=1, initialized=false, viewportW=0, viewportH=0;
const getScroll=()=>window.pageYOffset||document.documentElement.scrollTop||0;
function draw(now){
 raf=0;
 const dt=Math.min(65,now-(last||now-16));last=now;
 pos=still.matches?target:pos+(target-pos)*(1-Math.exp(-dt/82));
 if(Math.abs(target-pos)<.00018)pos=target;
 paint(pos);
 if(pos!==target)request();
}
function request(){if(!raf)raf=requestAnimationFrame(draw)}
function sync(){
 const t=clamp(getScroll()/distance);
 if(t===target)return;
 target=t;request();
}
function size(){
 ww=film.clientWidth;hh=film.clientHeight;if(!ww||!hh)return;
 const unchanged=initialized&&Math.abs(ww-viewportW)<2&&Math.abs(hh-viewportH)<2;
 if(unchanged){sync();return}
 viewportW=ww;viewportH=hh;mobile=ww/hh<=.8;portrait=ww<=hh;
 distance=Math.max(1,journey.offsetHeight-hh);
 const res=Math.min(devicePixelRatio,mobile?1.45:1.75,Math.sqrt((mobile?800000:1350000)/ww/hh));
 let w=Math.round(ww*res),h=Math.round(hh*res);
 if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
 selected=[mobile?5:0,1,mobile?6:2,3,4];
 for(let i of selected){
    const {img,n}=media[i];if(!img.src){img.fetchPriority=i===selected[0]?'high':'auto';img.src='drive/'+n+'.webp'}
 }
 target=clamp(getScroll()/distance);if(!initialized){pos=target;initialized=true}paint(pos);if(pos!==target)request();
}
addEventListener('scroll',sync,{passive:true});
addEventListener('resize',size);
addEventListener('pageshow',size);
still.addEventListener?.('change',size);
size();

})();