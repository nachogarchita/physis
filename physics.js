/* Pure scientific functions; SI unless explicitly stated. */
const Physics = (()=>{
 const g=9.80665, GM=3.986004418e14;
 const projectile=(v,deg,t)=>{let a=deg*Math.PI/180;return {x:v*Math.cos(a)*t,y:v*Math.sin(a)*t-g*t*t/2,vy:v*Math.sin(a)-g*t}};
 const flight=(v,deg)=>2*v*Math.sin(deg*Math.PI/180)/g;
 const oscillator=(m,k,A,t)=>{let w=Math.sqrt(k/m),x=A*Math.cos(w*t),v=-A*w*Math.sin(w*t);return {x,v,E:k*x*x/2+m*v*v/2,w}};
 const pendulum=(L,deg,t)=>{let w=Math.sqrt(g/L),a=deg*Math.PI/180;return {theta:a*Math.cos(w*t),w}};
 const wave=(A,f,lambda,x,t)=>A*Math.sin(2*Math.PI*(x/lambda-f*t));
 const orbit=(r,t)=>{let w=Math.sqrt(GM/r**3);return {x:r*Math.cos(w*t),y:r*Math.sin(w*t),v:Math.sqrt(GM/r),T:2*Math.PI/w}};
 const units={m:['L',1],km:['L',1000],cm:['L',.01],mm:['L',.001],s:['T',1],min:['T',60],h:['T',3600],kg:['M',1],g:['M',.001],'m/s':['V',1],'km/h':['V',1/3.6],N:['F',1],kN:['F',1000],J:['E',1],kJ:['E',1000],eV:['E',1.602176634e-19],Pa:['P',1],bar:['P',1e5],atm:['P',101325]};
 function convert(v,a,b){if(!units[a]||!units[b]||units[a][0]!==units[b][0])throw Error('Unidades incompatibles');return v*units[a][1]/units[b][1]}
 function matrix(a,b,c,d){const det=a*d-b*c,scale=Math.max(Math.abs(a),Math.abs(b),Math.abs(c),Math.abs(d));return {det,inv:scale&&Math.abs(det)>Number.EPSILON*scale*scale*8?[d/det,-b/det,-c/det,a/det]:null}}
 function stats(a){if(a.length<2||a.some(x=>!Number.isFinite(x)))throw Error('Ingresá al menos dos números finitos');let mean=a.reduce((s,x)=>s+x,0)/a.length,s=Math.sqrt(a.reduce((s,x)=>s+(x-mean)**2,0)/(a.length-1));return {mean,s,u:s/Math.sqrt(a.length)}}
 // Whitelisted recursive descent; no eval, no arbitrary code. Power right associative, unary below power.
 function expression(str){if(str.length>200)throw Error('Expresión demasiado larga');let tokens=[],i=0;while(i<str.length){if(/\s/.test(str[i])){i++;continue}let m=str.slice(i).match(/^(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?|^[A-Za-z]+|^[+\-*/^()]/);if(!m)throw Error('Símbolo inválido');tokens.push(m[0]);i+=m[0].length}let p=0;const funcs={sin:Math.sin,cos:Math.cos,tan:Math.tan,sqrt:Math.sqrt,abs:Math.abs,exp:Math.exp,ln:Math.log,log:Math.log10};function atom(){let t=tokens[p++];if(t==='('){let n=sum();if(tokens[p++]!==')')throw Error('Falta )');return n}if(t==='x')return x=>x;if(t==='pi')return ()=>Math.PI;if(t==='e')return ()=>Math.E;if(t&&Object.hasOwn(funcs,t)){if(tokens[p++]!=='(')throw Error('Usá paréntesis');let n=sum();if(tokens[p++]!==')')throw Error('Falta )');return x=>funcs[t](n(x))}if(t&&/^\d|^\./.test(t)&&Number.isFinite(Number(t)))return ()=>Number(t);throw Error('Expresión inválida')}
 function power(){let a=atom();if(tokens[p]==='^'){p++;let b=unary();return x=>a(x)**b(x)}return a}function unary(){if(tokens[p]==='-'){p++;let a=unary();return x=>-a(x)}if(tokens[p]==='+'){p++;return unary()}return power()}function prod(){let a=unary();while(['*','/'].includes(tokens[p])){let op=tokens[p++],b=unary(),prev=a;a=x=>op==='*'?prev(x)*b(x):prev(x)/b(x)}return a}function sum(){let a=prod();while(['+','-'].includes(tokens[p])){let op=tokens[p++],b=prod(),prev=a;a=x=>op==='+'?prev(x)+b(x):prev(x)-b(x)}return a}let f=sum();if(p!==tokens.length)throw Error('Usá * para multiplicar');return f}
 return {g,GM,projectile,flight,oscillator,pendulum,wave,orbit,units,convert,matrix,stats,expression};
})();
if(typeof module!=='undefined')module.exports=Physics;
