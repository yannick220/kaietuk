/* Le livre imprimé, en volume : couverture, dos, tranche et feuilles souples. */
window.livre3d=function(o){
const T=THREE,cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,t)=>a+(b-a)*t,ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)};
const R=new T.WebGLRenderer({canvas:o.canvas,antialias:true,alpha:true});T.ColorManagement.enabled=false;R.outputColorSpace=T.LinearSRGBColorSpace;R.setClearColor(0,0);R.shadowMap.enabled=!o.leger;R.shadowMap.type=T.PCFSoftShadowMap;
const S=new T.Scene(),cam=new T.PerspectiveCamera(32,1,1,40),w=2,h=2.83,e=.36;let W=0,H=0;
function taille(){const r=o.canvas.getBoundingClientRect();if(!r.width||r.width===W&&r.height===H)return;W=r.width;H=r.height;R.setPixelRatio(Math.min(devicePixelRatio||1,o.leger?1.6:2));R.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix()}
S.add(new T.HemisphereLight(0xffffff,0xe9e3d5,2.62));const L=new T.DirectionalLight(0xffffff,1.05);L.position.set(-3,4.5,7);L.castShadow=true;L.shadow.mapSize.set(1024,1024);const c=L.shadow.camera;c.left=c.bottom=-3.4;c.right=c.top=3.4;c.far=16;L.shadow.radius=6;L.shadow.bias=-.004;S.add(L);
const TL=new T.TextureLoader(),tx=f=>{const t=TL.load(f);t.anisotropy=8;return t},M=(x)=>new T.MeshLambertMaterial(x),PAP=0xfaf5e8;
const G=new T.Group();S.add(G);const add=(g,m,p,x,y,z)=>{const q=new T.Mesh(g,m);q.position.set(x,y,z);q.castShadow=q.receiveShadow=true;p.add(q);return q};
/* tranche : lignes de pages */
const li=document.createElement('canvas');li.width=64;li.height=4;{const x=li.getContext('2d');for(let i=0;i<64;i++){x.fillStyle=i%2?'#efe7d6':'#fdf9ef';x.fillRect(i,0,1,4)}}
const tr=(rx,ry,rot)=>{const t=new T.CanvasTexture(li);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.rotation=rot;return M({map:t})};
const bl=M({color:PAP}),bloc=add(new T.BoxGeometry(w-.05,h-.07,e-.08),[tr(1,14,0),bl,tr(14,1,Math.PI/2),tr(14,1,Math.PI/2),bl.clone(),bl],G,-.01,0,-.018);
{const t=bloc.material[0].map;t.repeat.set(1.6,1);bloc.material[2].map.rotation=bloc.material[3].map.rotation=Math.PI/2;bloc.material[2].map.repeat.set(1.6,1);bloc.material[3].map.repeat.set(1.6,1)}
const rc=tx('img/recto.webp'),vs=tx('img/verso.webp'),ds=tx('img/dos.webp'),B=x=>new T.MeshBasicMaterial(x),cr=B({color:0xfcf7ed});
add(new T.BoxGeometry(w,h,.022),[cr,cr,cr,cr,cr,B({map:vs})],G,0,0,-e/2);add(new T.BoxGeometry(.022,h,e+.02),[cr,B({map:ds}),cr,cr,cr,cr],G,-w/2,0,0);
const CO=new T.Group();CO.position.set(-w/2,0,e/2);G.add(CO);add(new T.BoxGeometry(w,h,.022),[cr,cr,cr,cr,B({map:rc}),B({color:0xf3ecdd})],CO,w/2,0,.004);
/* ombre au sol */
{const k=document.createElement('canvas');k.width=k.height=128;const x=k.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'#121f2466');g.addColorStop(1,'#121f2400');x.fillStyle=g;x.fillRect(0,0,128,128);const m=new T.Mesh(new T.PlaneGeometry(3.5,1.4),new T.MeshBasicMaterial({map:new T.CanvasTexture(k),transparent:true,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.y=-1.86;S.add(m);var om=m}
/* il tourne, entier dans le cadre quel que soit l'écran */
return {rendre(a,t){taille();if(!W)return;G.rotation.set(.05,a*Math.PI/180,Math.sin(t*.7)*.012);G.position.y=Math.sin(t*.9)*.035;const v=Math.tan(16*Math.PI/180);cam.position.set(0,.2,Math.max(2.02/v,1.36/v/(W/H)));cam.lookAt(0,-.12,0);R.render(S,cam)}}};
