f=require('fs');A=new Float64Array(6e3);B=A.slice();F=A.slice();E=A.slice();U=6e5;
O=f.globSync('/input/*/*').sort().map(p=>([W,H,...L]=(f.readFileSync(p)+'').trim().split(/\n|(?<=^\d+) /),{p,W:+W,H:+H,K:L.map(l=>[...'0'+l.replace(/\d+ ?/g,n=>'1'.repeat(n)+0)].map(Number))}));
X=(l,x)=>l<H?l*W+x:l-H+x*W;
Q=(l,G,s,P=K[l],m=P.length,n=l<H?W:H,x=0,t,o,i,v,w,u,y,q=[])=>{if(--U<0)return;for(;x<n;x++)i=X(l,x),v=G[i],w=s?(l<H?C:R)[i]:.5,F[x]=v?2-v:w,E[x]=v?v-1:1-w;
A.fill(0,1,m)[0]=1;
for(x=0;x<n;x++)for(o=x*m,t=0;t<m;t++)A[o+m+t]=P[t]?F[x]*A[o+t-1]:E[x]*(A[o+t]+(t&&A[o+t-1]));
for(t=m;t--;)B[n*m+t]=t>m-3;
for(x=n;x--;)for(o=x*m,t=0;t<m;t++)B[o+t]=(1-P[t])*E[x]*B[o+m+t]+(P[t+1]?F[x]:P[t]*E[x])*B[o+m+t+1];
for(x=0;x<n;x++){for(u=w=0,o=x*m+m,t=0;t<m;t++)w+=y=A[o+t]*B[o+t],u+=P[t]*y;if(!w)return;q[x]=u/w}return q};
Z=(G,J)=>{for(l of J){J.delete(l);if(!(q=Q(l,G)))return;q.map((v,x)=>G[i=X(l,x)]||v%1||(G[i]=2-v,J.add(l<H?H+x:x)))}return 1};
Y=G=>{for(l in K)(q=Q(l,G,1))&&q.map((v,x)=>G[i=X(l,x)]||((l<H?R:C)[i]=(e=v*(1-(r=F[x])))/(e+(1-v)*r)*.999999998+1e-9))};
D=(G,d,J,j=-1,c=0,v)=>{if(--M<0||!Z(G,J))return;if(d%V<1)for(k=d?2:15;k--;)Y(G);G.map((g,i)=>g||(z=R[i]*C[i]/(1-R[i])/(1-C[i]),(y=z>1?z:1/z)>c&&(c=y,j=i,v=2-(z>1))));if(j<0)return G;for(t of[v,3-v])if(T=[...G],T[j]=t,T=D(T,d+1,new Set([j/W|0,H+j%W])))return T};
for([V,b]of[[8,1200],[2,1800],[1,1400]])for(_ of O)_.S||({W,H,K}=_,M=b,R=Array(N=W*H).fill(.5),C=[...R],f.mkdirSync(o='/out'+_.p.slice(3,12),{recursive:!0}),f.writeFileSync(o+'solution.txt',((_.S=D(g=Array(N).fill(0),0,new Set(K.keys())))||g).map(v=>'.#.'[v]).join('').replace(RegExp(`.{${W}}`,'g'),'$&\n')))
