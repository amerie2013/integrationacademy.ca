// Verifies every answer of the practice final (exact fractions).
const g=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b]}return a};
const F=(n,d=1n)=>{n=BigInt(n);d=BigInt(d);if(d<0n){n=-n;d=-d}const k=g(n,d)||1n;return{n:n/k,d:d/k}};
const add=(x,y)=>F(x.n*y.d+y.n*x.d,x.d*y.d),sub=(x,y)=>F(x.n*y.d-y.n*x.d,x.d*y.d),mul=(x,y)=>F(x.n*y.n,x.d*y.d),div=(x,y)=>F(x.n*y.d,x.d*y.n);
const s=x=>x.d===1n?`${x.n}`:`${x.n}/${x.d}`, Z=x=>x.n===0n;
const M=a=>a.map(r=>r.map(v=>typeof v==="object"?v:F(v)));
const show=A=>A.map(r=>"["+r.map(s).join(", ")+"]").join("\n");
function rref(A0,log){const A=A0.map(r=>r.slice());let r=0;const piv=[];for(let c=0;c<A[0].length&&r<A.length;c++){let p=A.findIndex((row,i)=>i>=r&&!Z(row[c]));if(p<0)continue;[A[r],A[p]]=[A[p],A[r]];const k=A[r][c];A[r]=A[r].map(v=>div(v,k));for(let i=0;i<A.length;i++)if(i!==r&&!Z(A[i][c])){const m=A[i][c];A[i]=A[i].map((v,j)=>sub(v,mul(m,A[r][j])))}piv.push(c);r++}return{A,piv}}
const mm=(A,B)=>A.map(r=>B[0].map((_,j)=>r.reduce((t,v,k)=>add(t,mul(v,B[k][j])),F(0))));
const mv=(A,x)=>A.map(r=>r.reduce((t,v,k)=>add(t,mul(v,x[k])),F(0)));
const det3=A=>{const[a,b,c]=A;return sub(add(mul(a[0],sub(mul(b[1],c[2]),mul(b[2],c[1]))),mul(a[2],sub(mul(b[0],c[1]),mul(b[1],c[0])))),mul(a[1],sub(mul(b[0],c[2]),mul(b[2],c[0]))))};
const dot=(u,v)=>u.reduce((t,x,i)=>add(t,mul(x,v[i])),F(0));
const must=(c,m)=>{if(!c){console.log("FAIL",m);process.exitCode=1}else console.log("ok ",m)};

console.log("== Q1");
const A1=M([[1,2,1,1],[2,4,1,0],[1,2,-1,-3],[3,6,2,1]]), b1=M([[2,3,0,5]])[0];
const aug=rref(A1.map((r,i)=>[...r,b1[i]]));console.log(show(aug.A),"piv",aug.piv);
const R1=rref(A1);console.log("rank",R1.piv.length);
const p=M([[1,0,1,0]])[0], n1=M([[-2,1,0,0]])[0], n2=M([[1,0,-2,1]])[0];
must(mv(A1,p).every((v,i)=>v.n===b1[i].n&&v.d===1n),"A p = b");must(mv(A1,n1).every(Z)&&mv(A1,n2).every(Z),"null vectors");

console.log("== Q3");
const A3=a=>M([[2,-1,a],[1,3,1],[3,1,3]]);
const d0=det3(A3(0)),d1=det3(A3(1));console.log("det(a) =",s(sub(d1,d0)),"a +",s(d0));
const cof=A=>A.map((_,i)=>A.map((_,j)=>{const m=A.filter((_,r)=>r!==i).map(r=>r.filter((_,c)=>c!==j));const v=sub(mul(m[0][0],m[1][1]),mul(m[0][1],m[1][0]));return (i+j)%2?F(-v.n,v.d):v}));
const C0=cof(A3(0)),C1=cof(A3(1));console.log("cofactors  C = C0 + a*(C1-C0):\nC0\n"+show(C0)+"\nslope\n"+show(C1.map((r,i)=>r.map((v,j)=>sub(v,C0[i][j])))));
for(const a of [0,2,7,-3]){const A=A3(a),C=cof(A),dt=det3(A);const adj=C[0].map((_,j)=>C.map(r=>r[j]));const P=mm(A,adj);must(P.every((r,i)=>r.every((v,j)=>i===j?(v.n===dt.n&&v.d===dt.d):Z(v))),`A adj(A) = det I at a=${a} (det ${s(dt)})`)}

console.log("== Q4");
for(const a of [3,-3,1,0]){const B=M([[0,0,0],[a,3,0],[3,a,0]]);console.log(`a=${a}: rank(A-2I)=${rref(B).piv.length}`)}

console.log("== Q5");
const w1=M([[2,-1,2,4]])[0],w2=M([[1,2,4,-2]])[0],u=M([[2,4,-2,1]])[0];
const v1=w1,v2=M([[3,1,6,2]])[0];
for(const sv of [1,2,-1,0]){const v3=M([[1+2*sv,-3+4*sv,-2-2*sv,6+sv]])[0];
 const W2=v2.map((x,i)=>sub(x,mul(div(dot(v2,w1),dot(w1,w1)),w1[i])));
 const c1=div(dot(v3,w1),dot(w1,w1)),c2=div(dot(v3,W2),dot(W2,W2));const W3=v3.map((x,i)=>sub(sub(x,mul(c1,w1[i])),mul(c2,W2[i])));
 console.log(`s=${sv}: w2=(${W2.map(s)}) coefs ${s(c1)}, ${s(c2)}  w3=(${W3.map(s)})`)}
must([dot(w1,w1),dot(w2,w2),dot(u,u)].every(x=>x.n===25n)&&[dot(w1,w2),dot(w1,u),dot(w2,u)].every(Z),"w1,w2,u orthogonal, length 5");

console.log("== Q6");
const A6=M([[5,2,-4],[2,2,-2],[-4,-2,5]]);
console.log("A v =",mv(A6,M([[2,1,-2]])[0]).map(s).join(","));
console.log("rref(A-I)\n"+show(rref(A6.map((r,i)=>r.map((v,j)=>i===j?sub(v,F(1)):v))).A));
const q=[M([[1,-2,0]])[0],M([[4,2,5]])[0],M([[2,1,-2]])[0]];
must(Z(dot(q[0],q[1]))&&Z(dot(q[0],q[2]))&&Z(dot(q[1],q[2])),"eigenvectors orthogonal");
console.log("lengths^2",q.map(v=>s(dot(v,v))).join(","));
for(const [v,l] of [[q[0],1],[q[1],1],[q[2],10]])must(mv(A6,v).every((x,i)=>x.n===BigInt(l)*v[i].n),`A v = ${l} v`);

console.log("== Q7");
const T=[[F(7,10),F(1,5)],[F(3,10),F(4,5)]];
for(const [v,l] of [[[2,3],"1"],[[-1,1],"1/2"]]){console.log(`T(${v}) =`,mv(T,M([v])[0]).map(s).join(","),"lambda",l)}
const Pm=M([[2,-1],[3,1]]),Pinv=[[F(1,5),F(1,5)],[F(-3,5),F(2,5)]];console.log("P Pinv\n"+show(mm(Pm,Pinv)));
const L=mm(mm(Pm,M([[1,0],[0,0]])),Pinv);console.log("limit\n"+show(L));console.log("x_inf =",mv(L,M([[3,1]])[0]).map(s).join(","));
console.log("x_1 =",mv(T,M([[3,1]])[0]).map(s).join(","));

console.log("== Q8");
const xs=[1,3,4,6,8,8],ys=[2,4,5,8,4,7];
const n=xs.length,Sx=xs.reduce((a,b)=>a+b),Sy=ys.reduce((a,b)=>a+b),Sxx=xs.reduce((a,b)=>a+b*b,0),Sxy=xs.reduce((a,b,i)=>a+b*ys[i],0);
console.log({n,Sx,Sy,Sxx,Sxy});const D=n*Sxx-Sx*Sx;const c0=F(Sxx*Sy-Sx*Sxy,D),c1=F(n*Sxy-Sx*Sy,D);console.log("det",D,"c0",s(c0),"c1",s(c1));
console.log("x for y=6:",s(div(sub(F(6),c0),c1)));
