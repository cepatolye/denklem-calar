// Kaydı her an en güçlü K sinüsünün toplamıyla yeniden kurar: x(t) = Σ A sin(2πft + φ). Gecikme tam N örnek.
const N=2048,H=512,CO=new Float32Array(N/2),SI=new Float32Array(N/2),RV=new Uint16Array(N),W=new Float32Array(N);
for(let i=0;i<N/2;i++){CO[i]=Math.cos(2*Math.PI*i/N);SI[i]=Math.sin(2*Math.PI*i/N)}
for(let i=0;i<N;i++){let r=0;for(let j=0;j<11;j++)r|=((i>>j)&1)<<(10-j);RV[i]=r;W[i]=.5-.5*Math.cos(2*Math.PI*i/N)}
function fft(a,b){for(let i=0;i<N;i++){const j=RV[i];if(j>i){let t=a[i];a[i]=a[j];a[j]=t;t=b[i];b[i]=b[j];b[j]=t}}
  for(let z=2;z<=N;z<<=1){const h=z>>1,q=N/z;for(let i=0;i<N;i+=z)for(let j=0,k=0;j<h;j++,k+=q){const u=i+j,v=u+h,x=a[v]*CO[k]+b[v]*SI[k],y=b[v]*CO[k]-a[v]*SI[k];a[v]=a[u]-x;b[v]=b[u]-y;a[u]+=x;b[u]+=y}}}
registerProcessor('sinus',class extends AudioWorkletProcessor{
  constructor(o){super();const p=o.processorOptions||{};this.k=p.k??130;this.m=this.mt=p.m??0;this.g=1;this.n=0;this.dg=p.dg;this.ez=p.ez;this.iL=new Float32Array(N);this.iR=new Float32Array(N);this.oL=new Float32Array(N);this.oR=new Float32Array(N);
    this.a=new Float32Array(N);this.b=new Float32Array(N);this.p=new Float32Array(N/2+1);this.keep=new Uint8Array(N/2+1);this.old=new Uint8Array(N/2+1);
    this.port.onmessage=e=>{if(e.data.k!==undefined)this.k=e.data.k;if(e.data.m!==undefined)this.mt=e.data.m;if(e.data.ez!==undefined)this.ez=e.data.ez}}
  ezgi(){const z=this.ez;if(!z)return 0;const t=z.pos+(currentTime-N/2/sampleRate-z.A)*z.hiz,f=z.f0[Math.round(t*z.R)];return f===f&&f!==undefined?440*2**((f+z.ton)/12)*N/sampleRate:0} // şarkıcının o anki perdesi, tayf gözü olarak
  dogus(){const d=this.dg,t=(this.n-N/2)/sampleRate-this.dg.b;this.k=t<d.s?1:t>=d.e?d.K:Math.max(1,Math.round(Math.exp(Math.log(d.K)*(t-d.s)/(d.e-d.s))));this.mt=Math.max(0,Math.min(1,(t-d.e)/(d.x-d.e)))}
  kare(){if(this.dg)this.dogus();const{a,b,p,keep,old,iL,iR,oL,oR}=this,s=this.n%N;let e=0;for(let i=0;i<N;i++){const j=(s+i)%N;a[i]=iL[j]*W[i];b[i]=iR[j]*W[i];e+=a[i]*a[i]+b[i]*b[i]}
    if(e<1e-9){old.fill(0);return}
    fft(a,b);let all=0,kept=0;for(let k=1;k<N/2;k++){const q=N-k;all+=p[k]=a[k]*a[k]+b[k]*b[k]+a[q]*a[q]+b[q]*b[q]}p[0]=p[N/2]=0;
    // az sinüste önce ezgi: şarkıcının perdesi, sonra onun katları, sonra en gür sesler. Sayı arttıkça tizlerin payı açılır
    const c=[],q0=this.ezgi(),us=Math.max(0,Math.min(1,(this.k-12)/40)),ust=this.k<12?1300*N/sampleRate:1e9;let ana=0;if(q0>3&&us<1){const x=Math.round(q0);ana=x;for(const j of[x-1,x+1])if(p[j]>p[ana])ana=j}
    for(let k=2;k<N/2-1;k++){const tepe=p[k]>p[k-1]&&p[k]>=p[k+1];if(k===ana){c.push(k,1e30);continue}if(!tepe||ana&&Math.abs(k-ana)<3)continue;let v=p[k]*k**us*(old[k]||old[k-1]||old[k+1]?2:1);
      if(ana){const h=Math.round(k/q0);if(h>1&&h<9&&Math.abs(k-h*q0)<1.2+h*.15)v*=1+30*(1-us)/h}if(k>ust)v*=.02;c.push(k,v)}
    const o=[];for(let i=0;i<c.length;i+=2)o.push(i);o.sort((x,y)=>c[y+1]-c[x+1]);keep.fill(0);old.fill(0);
    for(let i=0;i<Math.min(this.k,o.length);i++){const k=c[o[i]];old[k]=1;for(let j=Math.max(1,k-2);j<=Math.min(N/2-1,k+2);j++)keep[j]=1}
    a[0]=b[0]=a[N/2]=b[N/2]=0;for(let k=1;k<N/2;k++)if(keep[k])kept+=p[k];else{const q=N-k;a[k]=b[k]=a[q]=b[q]=0}
    this.g+=(Math.min(2,Math.sqrt(all/(kept+1e-9)))-this.g)*.05;
    for(let i=0;i<N;i++)b[i]=-b[i];fft(a,b);const z=this.g/N/1.5;for(let i=0;i<N;i++){const j=(s+i)%N;oL[j]+=a[i]*W[i]*z;oR[j]-=b[i]*W[i]*z}}
  process(I,O){const x=I[0],o=O[0],L=x[0],R=x[1]||x[0],M=o[0].length;
    for(let i=0;i<M;i++){const j=this.n%N;this.m+=(this.mt-this.m)*.002;const m=this.m,u=1-m;
      const l=this.iL[j],r=this.iR[j];o[0][i]=m*l+u*this.oL[j];if(o[1])o[1][i]=m*r+u*this.oR[j];this.oL[j]=this.oR[j]=0;
      this.iL[j]=L?L[i]:0;this.iR[j]=R?R[i]:0;this.n++;if(this.n%H===0)this.kare()}
    return true}
});
