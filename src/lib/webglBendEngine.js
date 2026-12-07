var rg=`#version 300 es
precision highp float;
layout(location = 0) in vec2 aPos;
out vec2 vUv;
void main () {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}`,ig=`#version 300 es
precision highp float;
in vec2 vUv;
out vec4 outColor;
uniform sampler2D uContent;
uniform float uZone;      // fold zone, as a fraction of the width
uniform float uAngle;     // fold angle, radians
uniform float uPersp;     // perspective distance / width
uniform float uDir;       // -1 folds toward the viewer, +1 away
uniform float uLeftAmt;   // 0..1 how folded the left edge is
uniform float uRightAmt;  // 0..1 how folded the right edge is
uniform float uPxF;       // ~1.5px along the fold axis, in uv units
uniform float uPxC;       // ~1.5px along the cross axis, in uv units
uniform float uRound;     // hinge radius / width
uniform float uEdgeBlur;  // mip LOD bias applied inside the fold
uniform vec3 uBg;

// For a screen coordinate s (0..1, folding end at 1) and fold amount amt, returns
// (source coordinate, depth offset, coverage) — a rounded hinge followed by a
// flat flap, solved by marching along the flap and inverting the projection.
vec3 foldEdge (float s, float amt) {
  float hinge = 1.0 - uZone;
  if (amt < 1e-4) return vec3(s, 0.0, 1.0);
  float theta = uAngle * amt;
  if (uRound < 1e-4) {
    float sn = sin(theta) * uDir;
    float cs = cos(theta);
    float denom = max(cs * uPersp + sn * (0.5 - s), 1e-5);
    float tRaw = uPersp * (s - hinge) / denom;
    float t = clamp(tRaw, 0.0, uZone);
    float z = max(t * sn, -0.85 * uPersp);
    float alpha = 1.0 - smoothstep(uZone, uZone + 2.0 * uPxF, tRaw);
    return vec3(hinge + t, z, alpha);
  }
  if (s <= hinge) return vec3(s, 0.0, 1.0);
  float R = min(uRound, uZone);
  float r = R / theta;
  float ca = cos(theta);
  float sa = sin(theta);
  float yA = r * sa;
  float zA = r * (1.0 - ca);
  float prevS = hinge;
  float prevZ = 0.0;
  float prevU = 0.0;
  float bestU = -1.0;
  float bestZ = 0.0;
  float maxS = hinge;
  float du = uZone / 40.0;
  for (int i = 1; i <= 40; i++) {
    float u = du * float(i);
    float Y;
    float Zm;
    if (u <= R) {
      float a = u / r;
      Y = r * sin(a);
      Zm = r * (1.0 - cos(a));
    } else {
      Y = yA + (u - R) * ca;
      Zm = zA + (u - R) * sa;
    }
    Y += hinge;
    float Z = max(Zm * uDir, -0.85 * uPersp);
    float scr = 0.5 + (Y - 0.5) * uPersp / (uPersp + Z);
    if ((prevS - s) * (scr - s) <= 0.0 && abs(scr - prevS) > 1e-7) {
      float f = clamp((s - prevS) / (scr - prevS), 0.0, 1.0);
      bestU = mix(prevU, u, f);
      bestZ = mix(prevZ, Z, f);
      if (uDir > 0.0) break;
    }
    maxS = max(maxS, scr);
    prevS = scr;
    prevZ = Z;
    prevU = u;
  }
  if (bestU < 0.0) {
    float alpha = 1.0 - smoothstep(maxS - uPxF, maxS + uPxF, s);
    return vec3(1.0, prevZ, alpha);
  }
  return vec3(hinge + bestU, bestZ, 1.0);
}

void main () {
  float f = vUv.x;
  float c = vUv.y;
  float zSum = 0.0;

  float inRight = step(1.0 - uZone, f);
  float inLeft = step(f, uZone);

  vec3 right = foldEdge(f, uRightAmt);
  vec3 left = foldEdge(1.0 - f, uLeftAmt);

  float srcF = f;
  srcF = mix(srcF, right.x, inRight);
  srcF = mix(srcF, 1.0 - left.x, inLeft);

  zSum += inRight * right.y + inLeft * left.y;
  float alpha = mix(1.0, right.z, inRight) * mix(1.0, left.z, inLeft);

  float srcC = 0.5 + (c - 0.5) * (uPersp + zSum) / uPersp;

  alpha *= smoothstep(-2.0 * uPxC, 0.0, srcC);
  alpha *= 1.0 - smoothstep(1.0, 1.0 + 2.0 * uPxC, srcC);
  alpha *= smoothstep(-2.0 * uPxF, 0.0, srcF);
  alpha *= 1.0 - smoothstep(1.0, 1.0 + 2.0 * uPxF, srcF);

  vec2 p = vec2(clamp(srcF, 0.0005, 0.9995), clamp(srcC, 0.0005, 0.9995));
  vec2 sampleUv = vec2(p.x, 1.0 - p.y);

  float edgeDistance = min(f, 1.0 - f);
  float edgeRamp = 1.0 - smoothstep(0.0, uZone * 1.1, edgeDistance);
  float edgeFold = mix(uLeftAmt, uRightAmt, step(0.5, f));
  float blurLod = uEdgeBlur * edgeFold * edgeRamp * edgeRamp;
  vec4 base = textureLod(uContent, sampleUv, blurLod);

  outColor = vec4(mix(uBg, base.rgb, alpha * base.a), 1.0);
}`;function ag(e,t,n){let r=Math.max(0,Math.min(n,t.w/2,t.h/2));if(e.beginPath(),typeof e.roundRect==`function`){e.roundRect(t.x,t.y,t.w,t.h,r);return}e.moveTo(t.x+r,t.y),e.arcTo(t.x+t.w,t.y,t.x+t.w,t.y+t.h,r),e.arcTo(t.x+t.w,t.y+t.h,t.x,t.y+t.h,r),e.arcTo(t.x,t.y+t.h,t.x,t.y,r),e.arcTo(t.x,t.y,t.x+t.w,t.y,r),e.closePath()}function og(e){if(!e||e===`transparent`)return!1;let t=e.match(/rgba?\(([^)]+)\)/);if(!t)return!0;let n=t[1].split(/[\s,/]+/).filter(Boolean);return n.length<4||parseFloat(n[3])>0}function sg(e,t,n,r){let i=parseFloat(r.borderTopLeftRadius)||0;og(r.backgroundColor)&&(ag(e,n,i),e.fillStyle=r.backgroundColor,e.fill());let a=t.dataset.paintBox;(a===`dashed`||a===`solid`)&&(ag(e,{x:n.x+.5,y:n.y+.5,w:n.w-1,h:n.h-1},i),e.setLineDash(a===`dashed`?[3,3]:[]),e.lineWidth=1,e.strokeStyle=r.borderTopColor,e.stroke(),e.setLineDash([]))}function cg(e,t,n,r){let i=Math.max(r.w/n.w,r.h/n.h),a=n.w*i,o=n.h*i;e.drawImage(t,r.x+(r.w-a)/2,r.y+(r.h-o)/2,a,o)}var wpColors={servicedock:[`#ff7e5f`,`#feb47b`,`#3a1c71`],loopin:[`#11998e`,`#38ef7d`,`#0f2027`],"alan-core":[`#f7971e`,`#ffd200`,`#1a2a6c`],"apache-oss":[`#e52d27`,`#f09819`,`#1f1c2c`],"python-oss":[`#3a7bd5`,`#00d2ff`,`#134e5e`]};function lg(e,t,n,r){let i=parseFloat(r.borderTopLeftRadius)||0;e.save(),ag(e,n,i),e.clip();let cols=wpColors[t.dataset.projectId]||[`#ff7e5f`,`#feb47b`,`#3a1c71`],grad=e.createLinearGradient(n.x,n.y,n.x+n.w,n.y+n.h);grad.addColorStop(0,cols[0]),grad.addColorStop(.52,cols[1]),grad.addColorStop(1,cols[2]),e.fillStyle=grad,e.fillRect(n.x,n.y,n.w,n.h);let o=t.querySelector(`img`);try{o&&o.complete&&(o.naturalWidth>0||o.width>0)&&cg(e,o,{w:o.naturalWidth||1200,h:o.naturalHeight||640},n)}catch{}e.restore(),t.dataset.paintBox===`solid`&&(ag(e,{x:n.x+.5,y:n.y+.5,w:n.w-1,h:n.h-1},i),e.lineWidth=1,e.strokeStyle=`rgba(255,255,255,0.16)`,e.stroke())}function ug(e,t,n){let r=parseFloat(n.borderBottomWidth)||0;r<=0||!og(n.borderBottomColor)||(e.fillStyle=n.borderBottomColor,e.fillRect(t.x,t.y+t.h-r,t.w,r))}function dg(e,t,n,r){let i=t.getBoundingClientRect(),a=n.x-i.left,o=n.y-i.top,s=parseFloat(r.fontSize)||16;e.font=`${r.fontStyle} ${r.fontWeight} ${s}px ${r.fontFamily}`,e.fillStyle=r.color,e.textBaseline=`middle`,e.textAlign=`left`,e.letterSpacing=r.letterSpacing===`normal`?`0px`:r.letterSpacing;let c=document.createTreeWalker(t,NodeFilter.SHOW_TEXT),l=document.createRange(),u;for(;u=c.nextNode();){let t=u.textContent??``;for(let n of t.matchAll(/\S+/g)){l.setStart(u,n.index),l.setEnd(u,n.index+n[0].length);let t=l.getBoundingClientRect();if(!t.width||!t.height)continue;let i=r.textTransform===`uppercase`?n[0].toUpperCase():n[0];e.fillText(i,t.left+a,t.top+o+t.height/2)}}}function fg(e,t,n,r){sg(e,t,n,r);let i=t.querySelector(`img`);if(!i?.complete||!i.naturalWidth)return;let a=i.getBoundingClientRect(),o=t.getBoundingClientRect(),s=Math.min(a.width/i.naturalWidth,a.height/i.naturalHeight),c=i.naturalWidth*s,l=i.naturalHeight*s;e.save(),e.filter=getComputedStyle(i).filter,e.drawImage(i,n.x+a.left-o.left+(a.width-c)/2,n.y+a.top-o.top+(a.height-l)/2,c,l),e.restore()}function pg(e,t,n){let r=t.getBoundingClientRect(),i=t.clientWidth,a=t.clientHeight;e.setTransform(1,0,0,1,0,0),e.scale(n,n);let o=getComputedStyle(t);e.fillStyle=og(o.backgroundColor)?o.backgroundColor:`#141212`,e.fillRect(0,0,i,a);let s=t.querySelectorAll(`[data-paint]`);for(let t of s){let n=t.getBoundingClientRect();if(n.width===0||n.height===0||n.right<r.left||n.left>r.right||n.bottom<r.top||n.top>r.bottom)continue;let i={x:n.left-r.left,y:n.top-r.top,w:n.width,h:n.height},a=getComputedStyle(t);switch(t.dataset.paint){case`panel`:sg(e,t,i,a);break;case`media`:lg(e,t,i,a);break;case`image`:fg(e,t,i,a);break;case`rule`:ug(e,i,a);break;case`text`:t.dataset.paintBox&&sg(e,t,i,a),dg(e,t,i,a)}}}var mg={zone:240,angle:80,rounding:150,perspective:700,ease:240,smoothing:.1,edgeBlur:3.25,direction:`in`};function hg(){if(typeof document>`u`)return!1;try{let e=document.createElement(`canvas`),t=e.getContext(`2d`);return!!t&&typeof t.drawElementImage==`function`&&typeof e.requestPaint==`function`&&!!document.createElement(`canvas`).getContext(`webgl2`)}catch{return!1}}var gg=(e,t,n)=>Math.min(Math.max(e,t),n);function _g(e,t={},n){let r={...mg,...t},{content:i,output:a}=e,o=a.getContext(`webgl2`,{alpha:!1,depth:!1,stencil:!1,antialias:!1,premultipliedAlpha:!1});if(!o||o.isContextLost())return null;let s=e.source,c=s?s.getContext(`2d`):null,l=c?.drawElementImage,u=s?.requestPaint,d=!!s&&i.clientWidth>0&&i.clientHeight>0,f=s&&d&&c&&typeof l==`function`&&typeof u==`function`?`native`:`painter`,p=f===`native`?s:document.createElement(`canvas`),m=f===`native`?c:p.getContext(`2d`,{alpha:!1});if(!m)return null;function h(e,t){let n=o.createShader(e);return o.shaderSource(n,t),o.compileShader(n),o.getShaderParameter(n,o.COMPILE_STATUS)||console.error(`bend shader:`,o.getShaderInfoLog(n)),n}let g=h(o.VERTEX_SHADER,rg),_=h(o.FRAGMENT_SHADER,ig),v=o.createProgram();if(o.attachShader(v,g),o.attachShader(v,_),o.linkProgram(v),!o.getProgramParameter(v,o.LINK_STATUS))return console.error(`bend program:`,o.getProgramInfoLog(v)),null;let y={},b=o.getProgramParameter(v,o.ACTIVE_UNIFORMS);for(let e=0;e<b;e++){let t=o.getActiveUniform(v,e);t&&(y[t.name]=o.getUniformLocation(v,t.name))}let x=o.createBuffer();o.bindBuffer(o.ARRAY_BUFFER,x),o.bufferData(o.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),o.STATIC_DRAW),o.enableVertexAttribArray(0),o.vertexAttribPointer(0,2,o.FLOAT,!1,0,0);let S=o.createTexture();o.bindTexture(o.TEXTURE_2D,S),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR_MIPMAP_LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MAG_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,new Uint8Array([0,0,0,0])),o.generateMipmap(o.TEXTURE_2D);let C=!1,w=!1,T=!1,E=!0,D=0,O=performance.now(),k=0,A=0,j=0,M=0,N=[0,0,0],ee=!1,P=1,F=new Set,I=window.matchMedia(`(prefers-reduced-motion: reduce)`),te=I.matches,ne=document.createElement(`canvas`);ne.width=ne.height=1;let re=ne.getContext(`2d`,{willReadFrequently:!0});function L(){if(!re)return;let e=i;for(;e;){let t=getComputedStyle(e).backgroundColor;if(t&&t!==`transparent`){re.clearRect(0,0,1,1),re.fillStyle=t,re.fillRect(0,0,1,1);let[e,n,r,i]=re.getImageData(0,0,1,1).data;if(i>0){N=[e/255,n/255,r/255];return}}e=e.parentElement}N=[0,0,0]}function R(){C||(f===`native`?u.call(p):(ee=!0,le()))}if(f===`native`){let e=!1,t=0;p.onpaint=()=>{if(!C){try{m.reset(),l.call(m,i,0,0),w=!0,e=!0,t=0}catch(r){if(/paint record/i.test(String(r))){le();return}if(t++,n&&(!e||t>=3)){console.warn(`bend: native draw failed, switching to the painter`,r),n();return}}le()}}}function z(){if(ee){ee=!1;try{pg(m,i,P),w=!0}catch(e){console.error(`bend painter:`,e)}}}function ie(){P=Math.min(window.devicePixelRatio||1,2);let e=Math.max(1,Math.round(a.clientWidth*P)),t=Math.max(1,Math.round(a.clientHeight*P));(a.width!==e||a.height!==t)&&(a.width=e,a.height=t);let n=f===`native`?Math.max(1,Math.round(p.clientWidth*P)):e,r=f===`native`?Math.max(1,Math.round(p.clientHeight*P)):t;(p.width!==n||p.height!==r)&&(p.width=n,p.height=r),R()}function ae(){let e=i.scrollWidth-i.clientWidth,t=i.scrollLeft,n=Math.max(r.ease,1),a=e=>{let t=gg(e/n,0,1);return t*t*(3-2*t)};k=e>1?a(t):0,A=e>1?a(e-t):0}function oe(){w&&(w=!1,L(),o.bindTexture(o.TEXTURE_2D,S),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,o.RGBA,o.UNSIGNED_BYTE,p),o.generateMipmap(o.TEXTURE_2D))}function se(){let e=Math.max(a.clientWidth,1),t=Math.max(a.clientHeight,1),n=Math.min(Math.max(r.zone,8)/e,.49);o.useProgram(v),o.activeTexture(o.TEXTURE0),o.bindTexture(o.TEXTURE_2D,S),o.uniform1i(y.uContent,0),o.uniform1f(y.uZone,n),o.uniform1f(y.uAngle,gg(r.angle,1,160)*(Math.PI/180)),o.uniform1f(y.uPersp,Math.max(r.perspective,50)/e),o.uniform1f(y.uDir,r.direction===`in`?-1:1),o.uniform1f(y.uLeftAmt,j),o.uniform1f(y.uRightAmt,M),o.uniform1f(y.uPxF,1.5/e),o.uniform1f(y.uPxC,1.5/t),o.uniform1f(y.uRound,Math.min(Math.max(r.rounding,0)/e,n)),o.uniform1f(y.uEdgeBlur,gg(r.edgeBlur,0,5)),o.uniform3f(y.uBg,N[0],N[1],N[2]),o.bindFramebuffer(o.FRAMEBUFFER,null),o.viewport(0,0,a.width,a.height),o.drawArrays(o.TRIANGLE_STRIP,0,4)}function ce(e){if(D=0,C||!E){T=!1;return}let t=Math.min((e-O)/1e3,1/30);O=e;let n=te||r.smoothing<=0?1:1-Math.exp(-t/Math.max(r.smoothing,1e-4));if(j+=(k-j)*n,M+=(A-M)*n,Math.abs(k-j)<.001&&(j=k),Math.abs(A-M)<.001&&(M=A),F.size>0&&R(),z(),oe(),se(),!w&&!ee&&j===k&&M===A&&F.size===0){T=!1;return}D=requestAnimationFrame(ce)}function le(){T||C||!E||(T=!0,O=performance.now(),D=requestAnimationFrame(ce))}function ue(e,t){let n=Math.max(a.clientWidth,1),i=Math.max(a.clientHeight,1),o=Math.max(r.perspective,50)/n,s=Math.min(Math.max(r.zone,8)/n,.49),c=Math.min(Math.max(r.rounding,0)/n,s),l=gg(r.angle,1,160)*(Math.PI/180),u=r.direction===`in`?-1:1,d=1-t/i,f=e/n,p=(e,t)=>{let n=1-s;if(t<1e-4)return[e,0,1];let r=l*t;if(c<1e-4){let t=Math.sin(r)*u,i=Math.max(Math.cos(r)*o+t*(.5-e),1e-5),a=o*(e-n)/i,c=gg(a,0,s),l=Math.max(c*t,-.85*o);return[n+c,l,a>s?0:1]}if(e<=n)return[e,0,1];let i=Math.min(c,s),a=i/r,d=Math.cos(r),f=Math.sin(r),p=a*f,m=a*(1-d),h=n,g=0,_=0,v=-1,y=0,b=s/40;for(let t=1;t<=40;t++){let r=b*t,s,c;if(r<=i){let e=r/a;s=a*Math.sin(e),c=a*(1-Math.cos(e))}else s=p+(r-i)*d,c=m+(r-i)*f;let l=n+s,x=Math.max(c*u,-.85*o),S=.5+(l-.5)*o/(o+x);if((h-e)*(S-e)<=0&&Math.abs(S-h)>1e-7){let t=gg((e-h)/(S-h),0,1);if(v=_+(r-_)*t,y=g+(x-g)*t,u>0)break}h=S,g=x,_=r}return v<0?[1,g,0]:[n+v,y,1]},m=f,h=0,g=1;if(f>=1-s){let e=p(f,M);m=e[0],h+=e[1],g*=e[2]}else if(f<=s){let e=p(1-f,j);m=1-e[0],h+=e[1],g*=e[2]}let _=.5+(d-.5)*((o+h)/o);return(_<0||_>1||m<0||m>1)&&(g=0),{x:m*n,y:(1-_)*i,alpha:g}}let de=!1;function fe(e){if(de||e.button!==0)return;let t=a.getBoundingClientRect();if(t.width===0||t.height===0)return;let n=e.clientX-t.left,r=e.clientY-t.top,o=ue(n,r);if(o.alpha<.5){e.preventDefault(),e.stopPropagation();return}if(Math.hypot(o.x-n,o.y-r)<1.5)return;e.preventDefault(),e.stopPropagation();let s=document.elementFromPoint(t.left+o.x,t.top+o.y);if(s&&i.contains(s)){de=!0;try{s.dispatchEvent(new MouseEvent(`click`,{bubbles:!0,cancelable:!0,composed:!0,view:window,detail:e.detail,clientX:t.left+o.x,clientY:t.top+o.y,screenX:e.screenX,screenY:e.screenY,ctrlKey:e.ctrlKey,shiftKey:e.shiftKey,altKey:e.altKey,metaKey:e.metaKey,button:e.button}))}finally{de=!1}}}function pe(){ae(),R(),le()}function me(e){R();let t=e.target;if(f===`painter`&&t instanceof HTMLImageElement){let e=()=>window.setTimeout(R,250);typeof t.decode==`function`?t.decode().then(()=>{R(),e()},e):e()}}function he(e){e.target instanceof HTMLVideoElement&&F.add(e.target),R(),le()}function ge(e){e.target instanceof HTMLVideoElement&&F.delete(e.target),R()}let _e=0;function B(){_e||=requestAnimationFrame(()=>{_e=0,R()})}function ve(){te=I.matches,le()}let ye=new MutationObserver(()=>R());ye.observe(i,{attributes:!0,childList:!0,subtree:!0,characterData:!0});let be=new ResizeObserver(()=>{ie(),ae(),le()});be.observe(a),be.observe(i);let V=new IntersectionObserver(e=>{E=e[e.length-1]?.isIntersecting??!0,E&&(R(),le())});return V.observe(a),i.addEventListener(`scroll`,pe,{passive:!0}),i.addEventListener(`load`,me,!0),i.addEventListener(`loadeddata`,me,!0),i.addEventListener(`play`,he,!0),i.addEventListener(`playing`,he,!0),i.addEventListener(`pause`,ge,!0),i.addEventListener(`ended`,ge,!0),i.addEventListener(`pointermove`,B,{passive:!0}),i.addEventListener(`pointerleave`,B),i.addEventListener(`focusin`,B),i.addEventListener(`focusout`,B),i.addEventListener(`click`,fe,!0),I.addEventListener(`change`,ve),document.fonts?.ready.then(()=>R()).catch(()=>{}),ie(),ae(),j=k,M=A,L(),le(),{mode:f,requestPaint:R,resize(){ie(),ae(),le()},mapPoint:ue,destroy(){C=!0,cancelAnimationFrame(D),cancelAnimationFrame(_e),ye.disconnect(),be.disconnect(),V.disconnect(),i.removeEventListener(`scroll`,pe),i.removeEventListener(`load`,me,!0),i.removeEventListener(`loadeddata`,me,!0),i.removeEventListener(`play`,he,!0),i.removeEventListener(`playing`,he,!0),i.removeEventListener(`pause`,ge,!0),i.removeEventListener(`ended`,ge,!0),i.removeEventListener(`pointermove`,B),i.removeEventListener(`pointerleave`,B),i.removeEventListener(`focusin`,B),i.removeEventListener(`focusout`,B),i.removeEventListener(`click`,fe,!0),I.removeEventListener(`change`,ve),f===`native`&&(p.onpaint=null),o.deleteTexture(S),o.deleteProgram(v),o.deleteShader(g),o.deleteShader(_),o.deleteBuffer(x)}}}
export { hg as supportsNativeBend, _g as createBendEngine, mg as defaultBendOptions };
