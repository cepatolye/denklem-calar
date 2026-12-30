/* Dikey video: her kare şarkının o anından hesaplanır, ses aynı denklemden gelir. Telefonda, hızlandırıcıyla kodlanır. */
(()=>{'use strict';
const W=1080,H=1920,FPS=30,INK='#15171a',SOFT='#5a5f63',PAPER='#f7f8f5',TAU=Math.PI*2,M='"STIX Two Text",serif',A='"Albert Sans",sans-serif';
function FFT(n){const c=new Float32Array(n/2),s=new Float32Array(n/2),v=new Uint32Array(n),b=Math.log2(n);for(let i=0;i<n/2;i++){c[i]=Math.cos(TAU*i/n);s[i]=Math.sin(TAU*i/n)}for(let i=0;i<n;i++){let r=0;for(let j=0;j<b;j++)r|=((i>>j)&1)<<(b-1-j);v[i]=r>>>0}
  return(a,q)=>{for(let i=0;i<n;i++){const j=v[i];if(j>i){let t=a[i];a[i]=a[j];a[j]=t;t=q[i];q[i]=q[j];q[j]=t}}for(let z=2;z<=n;z<<=1){const h=z>>1,w=n/z;for(let i=0;i<n;i+=z)for(let j=0,k=0;j<h;j++,k+=w){const u=i+j,d=u+h,x=a[d]*c[k]+q[d]*s[k],y=q[d]*c[k]-a[d]*s[k];a[d]=a[u]-x;q[d]=q[u]-y;a[u]+=x;q[u]+=y}}}}
/* ---- sesin o anki çözümü ---- */
function cozucu(mono,sr){
  // tarayıcının çözümleyicisiyle aynı ölçek (Blackman, dB)
  const an=n=>{const f=FFT(n),a=new Float32Array(n),b=new Float32Array(n),w=Float32Array.from(a,(_,i)=>.42-.5*Math.cos(TAU*i/n)+.08*Math.cos(2*TAU*i/n));return{fftSize:n,frequencyBinCount:n/2,at:0,getFloatFrequencyData(o){const p=(this.at*sr|0)-(n>>1);for(let i=0;i<n;i++){a[i]=(mono[p+i]||0)*w[i];b[i]=0}f(a,b);for(let i=0;i<o.length;i++)o[i]=20*Math.log10(Math.hypot(a[i],b[i])/n+1e-9)}}};
  // en güçlü sinüsler: genlik, frekans, faz
  const N=4096,f=FFT(N),a=new Float32Array(N),b=new Float32Array(N),w=Float32Array.from(a,(_,i)=>.5-.5*Math.cos(TAU*i/N));
  const sin=(t,k)=>{const p=(t*sr|0)-N/2;for(let i=0;i<N;i++){a[i]=(mono[p+i]||0)*w[i];b[i]=0}f(a,b);const P=[],m=i=>Math.hypot(a[i],b[i]);
    for(let i=4;i<N/8;i++){const y=m(i);if(y<.5||y<m(i-1)||y<=m(i+1))continue;const l=Math.log(m(i-1)+1e-9),c=Math.log(y),r=Math.log(m(i+1)+1e-9),d=.5*(l-r)/(l-2*c+r);P.push({f:(i+d)*sr/N,A:y/N*4,i,d})}
    P.sort((x,y)=>y.A-x.A);P.length=Math.min(P.length,k);
    for(const q of P){let c=0,s=0;const g=TAU*q.f/sr;for(let i=0;i<N;i++){const x=(mono[p+i]||0)*w[i],h=g*(i-N/2);c+=x*Math.cos(h);s+=x*Math.sin(h)}q.p=Math.atan2(-s,c)} // faz doğrudan ölçülür
    return P};
  return{buyuk:an(16384),kucuk:an(4096),sin}}
/* ---- kare ---- */
function sahne(o){ // o: ad, alt, renk(f), nota(f), ciz(chart), ses{L,R,sr}, sure, dogus, sayi, sinus
  const cv=new OffscreenCanvas(W,H),c=cv.getContext('2d',{alpha:false,desynchronized:false}),{L,R,sr}=o.ses,mono=new Float32Array(L.length);for(let i=0;i<L.length;i++)mono[i]=(L[i]+R[i])/2;
  let mx=.05;for(let i=0;i<mono.length;i+=7)mx=Math.max(mx,Math.abs(mono[i]));
  const C=cozucu(mono,sr);let T0=null,tm=-1,ln;
  const sig=(fs,max)=>{let z=fs;c.font=`italic 600 ${z}px ${M}`;const K=o.ad.split(/[\s]+/),yap=()=>{const r=[''];for(const k of K){const y=r[r.length-1],q=y?y+' '+k:k;if(c.measureText(q).width>W-170&&y)r.push(k);else r[r.length-1]=q}return r};let r=yap();while((r.length>2||r.some(x=>c.measureText(x).width>W-150))&&z>44){z-=4;c.font=`italic 600 ${z}px ${M}`;r=yap()}return[r.slice(0,2),z]};
  ln=sig(92);
  const yaz=(t,x,y,f,k,al='center')=>{c.font=f;c.fillStyle=k;c.textAlign=al;c.fillText(t,x,y)};
  // Σ üstünde sayı, yanında A sin(2πft+φ)
  function formul(n,p,y){c.textBaseline='alphabetic';const E=[['x',1,64],['(',0,64],['t',1,64],[') = ',0,64],['Σ',0,112],[' A',1,64],[' sin(2π',0,64],['ft',1,64],[' + φ)',0,64]],F=(i,s)=>`${i?'italic ':''}400 ${s}px ${M}`;let w=0;for(const[t,i,s]of E){c.font=F(i,s);w+=c.measureText(t).width}
    let x=W/2-w/2;c.textAlign='left';c.fillStyle=INK;for(const[t,i,s]of E){c.font=F(i,s);const q=c.measureText(t).width;c.fillText(t,x,y+(s>100?16:0));if(s>100){const z=x+q/2;yaz('k = 1',z,y+58,`italic 400 30px ${M}`,INK);c.save();c.translate(z,y-88);const b=1+.16*p;c.scale(b,b);yaz(n,0,0,`600 46px ${A}`,'#bf2a1d');c.restore();c.textAlign='left';c.fillStyle=INK}x+=q}}
  const CW=400,CH=236,ch=new OffscreenCanvas(CW*2.45,CH*2.45),cg=ch.getContext('2d');let sonN=0,vur=0;
  return{cv,ciz(t){
    c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.fillStyle=PAPER;c.fillRect(0,0,W,H);c.textBaseline='alphabetic';
    const y0=ln[0].length>1?238:290;ln[0].forEach((x,i)=>yaz(x,W/2,y0+i*ln[1]*1.06,`italic 600 ${ln[1]}px ${M}`,INK));
    if(o.alt)yaz(o.alt,W/2,y0+(ln[0].length-1)*ln[1]*1.06+66,`600 36px ${A}`,'#0a5fc2');
    // formül
    const n=o.dogus?o.dogus.k(t):o.sinus?o.sayi:0,m=o.dogus?o.dogus.m(t):0;if(n>sonN){if(n<30)vur=1;sonN=n}else vur*=.8;
    if(n){c.globalAlpha=1;formul(m>=1?'tümü':n,vur,560);const s=m>0?'ve şarkının kendisi':n===1?'tek sinüs':n+' sinüs';yaz(s,W/2,690,`600 40px ${A}`,m>0?'#bf2a1d':SOFT)}
    else{c.textAlign='left';const E=[['f',1,72,0],['(',0,72,0],['y',1,72,0],[') = 440 · 2',0,72,0],['y',1,46,-30],['/12',0,46,-30]];let w=0;const F=(i,s)=>`${i?'italic ':''}400 ${s}px ${M}`;for(const[a,i,s]of E){c.font=F(i,s);w+=c.measureText(a).width}let x=W/2-w/2;c.fillStyle=INK;for(const[a,i,s,d]of E){c.font=F(i,s);c.fillText(a,x,570+d);x+=c.measureText(a).width}}
    // akan çizgiler
    C.buyuk.at=C.kucuk.at=t;o.ciz(cg,CW,CH,2.45,t,[C.buyuk,C.kucuk]);c.drawImage(ch,50,730);
    // dalga: toplam siyah, onu kuran en güçlü sinüsler renkli
    const Y=1438,AH=118,sp=.022,x0=80,x1=W-80,kk=n?Math.min(6,n):6,tw=Math.max(t,.3),S=C.sin(tw,kk);let z=tw*sr|0,b=z;for(let i=z;i<z+sr*.012&&i<mono.length-1;i++)if(mono[i]<=0&&mono[i+1]>0){b=i;break}
    let pk=.02;for(let i=0;i<sp*sr;i++)pk=Math.max(pk,Math.abs(mono[b-(sp*sr/2|0)+i]||0));T0=T0===null?pk:Math.max(pk,T0+(pk-T0)*.12);const g=AH/Math.max(T0,mx*.16);
    c.strokeStyle='#d9dcd6';c.lineWidth=2;c.beginPath();c.moveTo(x0,Y);c.lineTo(x1,Y);c.stroke();c.lineJoin=c.lineCap='round';
    c.lineWidth=5;c.globalAlpha=.55;for(const q of S){c.strokeStyle=o.renk(q.f);c.beginPath();for(let x=0;x<=x1-x0;x+=4){const u=(b-z)/sr+(x/(x1-x0)-.5)*sp;c.lineTo(x0+x,Y-g*q.A*Math.cos(TAU*q.f*u+q.p))}c.stroke()}
    c.globalAlpha=1;c.strokeStyle=INK;c.lineWidth=6;c.beginPath();for(let x=0;x<=x1-x0;x+=2){const i=b+(x/(x1-x0)-.5)*sp*sr,j=Math.floor(i),v=(mono[j]||0)+((mono[j+1]||0)-(mono[j]||0))*(i-j);c.lineTo(x0+x,Y-g*v)}c.stroke();
    // o anki terimler
    if(t-tm>.16||tm<0){tm=t;this.S=S.slice(0,3).sort((a,b)=>b.f-a.f)}
    (this.S||[]).forEach((q,i)=>{const y=1622+i*56,k=o.renk(q.f),z=(q.A).toFixed(2).replace('.',',')+' sin(2π · '+Math.round(q.f)+' t)';yaz(z,W/2+70,y,`italic 400 44px ${M}`,INK,'right');yaz(o.nota(q.f),W/2+110,y,`600 38px ${A}`,k,'left')});
    yaz('Denklem Çalar',W/2,1822,`italic 600 34px ${M}`,'#6b7074')}}}
/* ---- kodlama ---- */
async function sec(sr){const V=[['avc1.640028','avc'],['avc1.4d0028','avc'],['avc1.42E028','avc'],['vp09.00.40.08','vp9']],S=[['mp4a.40.2','aac'],['opus','opus']];if(!('VideoEncoder'in window&&'AudioEncoder'in window))throw Error('Bu telefonun tarayıcısı video hazırlayamıyor. Chrome’u güncelleyip tekrar dene.');
  let v,a;for(const[codec,ad]of V){const q={codec,width:W,height:H,bitrate:6500000,framerate:FPS,latencyMode:'quality',...(ad==='avc'?{avc:{format:'avc'}}:{})};if((await VideoEncoder.isConfigSupported(q).catch(()=>0)).supported){v=[q,ad];break}}
  for(const[codec,ad]of S){const q={codec,sampleRate:sr,numberOfChannels:2,bitrate:192000};if((await AudioEncoder.isConfigSupported(q).catch(()=>0)).supported){a=[q,ad];break}}
  if(!v||!a)throw Error('Bu telefon video sıkıştırmayı desteklemiyor.');return[v,a]}
async function yap(o,prog,dur){ // → Blob
  const{L,R,sr}=o.ses,[[vq,vc],[aq,ac]]=await sec(sr),n=Math.round(o.sure*FPS),target=new Mp4Muxer.ArrayBufferTarget(),mux=new Mp4Muxer.Muxer({target,video:{codec:vc,width:W,height:H,frameRate:FPS},audio:{codec:ac,sampleRate:sr,numberOfChannels:2},fastStart:'in-memory'});let hata;
  const ve=new VideoEncoder({output:(c,m)=>mux.addVideoChunk(c,m),error:e=>hata=e}),ae=new AudioEncoder({output:(c,m)=>mux.addAudioChunk(c,m),error:e=>hata=e});
  try{ve.configure(vq);ae.configure(aq);const B=sr/10|0,top=Math.min(L.length,Math.round(o.sure*sr));
    for(let i=0;i<top;i+=B){const k=Math.min(B,top-i),d=new Float32Array(k*2);d.set(L.subarray(i,i+k),0);d.set(R.subarray(i,i+k),k);const x=new AudioData({format:'f32-planar',sampleRate:sr,numberOfFrames:k,numberOfChannels:2,timestamp:Math.round(i/sr*1e6),data:d});ae.encode(x);x.close()}
    const s=sahne(o);let y=performance.now();
    for(let i=0;i<n;i++){if(hata)throw hata;if(dur?.())throw Error('stop');s.ciz(i/FPS);const f=new VideoFrame(s.cv,{timestamp:Math.round(i*1e6/FPS),duration:Math.round(1e6/FPS)});ve.encode(f,{keyFrame:i%60===0});f.close();
      while(ve.encodeQueueSize>5&&!hata)await new Promise(r=>setTimeout(r,4));if(performance.now()-y>60||i%15===0){prog(i/n,s.cv);await new Promise(r=>setTimeout(r,0));y=performance.now()}}
    await ve.flush();await ae.flush();if(hata)throw hata;mux.finalize();prog(1,s.cv);return new Blob([target.buffer],{type:'video/mp4'})
  }finally{for(const e of[ve,ae])if(e.state!=='closed')e.close()}}
window.DenklemVideo={yap,sahne,W,H,FPS};
})();
