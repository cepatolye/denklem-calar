// Ses → MP3, ayrı iş parçacığında (ekran donmasın)
importScripts('lame.js');
onmessage=e=>{const{L,R,sr,title}=e.data,enc=new lamejs.Mp3Encoder(2,sr,192),out=[],N=1152*24,i16=f=>{const o=new Int16Array(f.length);for(let i=0;i<f.length;i++){const x=Math.max(-1,Math.min(1,f[i]));o[i]=x*32767}return o};
  const t=new Uint8Array(3+title.length*2);t[0]=1;t[1]=255;t[2]=254;for(let i=0;i<title.length;i++){const c=title.charCodeAt(i);t[3+i*2]=c&255;t[4+i*2]=c>>8}
  const n=t.length,z=v=>[v>>21&127,v>>14&127,v>>7&127,v&127];out.push(new Uint8Array([73,68,51,3,0,0,...z(n+10),84,73,84,50,n>>>24,n>>16&255,n>>8&255,n&255,0,0]),t);
  for(let i=0;i<L.length;i+=N){const b=enc.encodeBuffer(i16(L.subarray(i,i+N)),i16(R.subarray(i,i+N)));if(b.length)out.push(new Uint8Array(b));postMessage({p:Math.min(1,(i+N)/L.length)})}
  const b=enc.flush();if(b.length)out.push(new Uint8Array(b));postMessage({blob:new Blob(out,{type:'audio/mpeg'})})};
