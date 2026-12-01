/* Pure calculation and data validation for PHYSIS. */
function createAcademicCore(){
 const transform=(a,b,c,d,x,y)=>({x:a*x+b*y,y:c*x+d*y,det:a*d-b*c});
 const curve=(a,b,c,x)=>a*x*x+b*x+c;
 const slope=(a,b,x)=>2*a*x+b;
 const integral=(a,b,c,l,r)=>a*(r**3-l**3)/3+b*(r*r-l*l)/2+c*(r-l);
 const riemann=(a,b,c,l,r,n)=>{const dx=(r-l)/n;return Array.from({length:n},(_,i)=>curve(a,b,c,l+(i+.5)*dx)*dx).reduce((s,v)=>s+v,0)};
 const int=(rng,lo,hi)=>lo+Math.floor(rng()*(hi-lo+1));
 const generators={
 'Álgebra elemental':r=>{const a=int(r,2,8),x=int(r,-8,8),b=int(r,-9,9),c=a*x+b;return ['Básico',`Resolvé ${a}x + (${b}) = ${c}. Ingresá x.`,x,['Aislá el término con x.','Restá el término independiente y dividí por el coeficiente.'],`x=(${c}−(${b}))/${a}=${x}.`]},
 'Subespacios':r=>{const a=int(r,1,5),b=int(r,1,5),c=int(r,1,5);return ['Intermedio',`S={(x,y,z)∈ℝ³ : ${a}x+${b}y+${c}z=0}. ¿Cuál es dim S?`,2,['Es el núcleo de una aplicación lineal ℝ³→ℝ.','El rango es 1 porque la ecuación tiene al menos un coeficiente no nulo.'], 'Por rango-nulidad, dim S=3−1=2.']},
 'Cambio de base':r=>{const a=int(r,1,5),b=int(r,1,5),x=int(r,-4,6),y=int(r,-4,6);return ['Intermedio',`B=((${a},0),(0,${b})). Para v=(${a*x},${b*y}), ingresá la segunda coordenada de [v]ᴮ.`,y,['Buscá α,β tales que v=αb₁+βb₂.','La segunda componente satisface '+b+'β='+b*y+'.'],`β=${b*y}/${b}=${y}. [v]ᴮ=(${x},${y}).`]},
 'Matrices y determinantes':r=>{let a=int(r,-5,5),b=int(r,-5,5),c=int(r,-5,5),d=int(r,-5,5);return ['Básico',`Calculá det [[${a},${b}],[${c},${d}]].`,a*d-b*c,['Multiplicá las dos diagonales.','Restá el producto de la diagonal secundaria al de la principal.'],`${a}×${d}−(${b}×${c})=${a*d-b*c}.`]},
 'Transformaciones lineales':r=>{let a=int(r,-4,4),b=int(r,-4,4),x=int(r,-5,5),y=int(r,-5,5);return ['Básico',`T(x,y)=(${a}x+(${b})y,y). Calculá la primera componente de T(${x},${y}).`,a*x+b*y,['Sustituí ambas coordenadas.','Multiplicá cada componente por su coeficiente y sumá.'],`${a}(${x})+(${b})(${y})=${a*x+b*y}.`]},
 'Autovalores':r=>{let a=int(r,-4,8),b=int(r,1,5);return ['Intermedio',`Hallá el mayor autovalor de [[${a},${b}],[${b},${a}]].`,a+b,['La matriz es simétrica. Calculá det(A−λI).',`((${a}−λ)²−${b*b})=0.`],`λ=${a}±${b}; el mayor es ${a+b}.`]},
 'Límites':r=>{let a=int(r,-5,5),b=int(r,1,6);return ['Básico',`Calculá lim(x→${a}) (${b}x²−${b*a*a})/(x−(${a})).`,2*b*a,['Factorizá la diferencia de cuadrados.','Cancelá x−a solo para x≠a.'],`El cociente equivale a ${b}(x+(${a})) fuera del punto; límite=${2*b*a}.`]},
 'Continuidad':r=>{let a=int(r,1,6),b=int(r,-4,4);return ['Intermedio',`f(x)=${a}x+k si x<${b}, y x² si x≥${b}. Hallá k para continuidad.`,b*b-a*b,['Igualá el límite lateral izquierdo al valor de f.','Despejá k.'],`k=${b*b}−(${a}×${b})=${b*b-a*b}.`]},
 'Cálculo diferencial':r=>{let a=int(r,1,6),b=int(r,-5,5),x=int(r,-3,3);return ['Básico',`Si f(x)=${a}x²+(${b})x, calculá f′(${x}).`,2*a*x+b,['Derivá cada término.','f′(x)=2ax+b.'],`2×${a}×(${x})+(${b})=${2*a*x+b}.`]},
 'Cálculo integral':r=>{let a=int(r,1,6),b=int(r,-3,3),x=int(r,1,5);return ['Intermedio',`Calculá ∫₀^${x} (${a}x+(${b})) dx.`,a*x*x/2+b*x,['Buscá una primitiva de ax+b.','Evaluá ax²/2+bx en ambos extremos.'],`F(${x})−F(0)=${a}×${x}²/2+(${b})×${x}=${a*x*x/2+b*x}.`]},
 'Cinemática':r=>{let v=int(r,0,12),a=int(r,-3,5),t=int(r,1,8);return ['Básico',`Un cuerpo tiene v₀=${v} m/s, a=${a} m/s² constante durante ${t} s. Calculá su velocidad final con signo, en m/s.`,v+a*t,['Usá velocidad inicial, aceleración y tiempo.','v=v₀+at.'],`v=${v}+(${a})×${t}=${v+a*t} m/s.`]},
 'Dinámica':r=>{let m=int(r,1,10),a=int(r,1,8);return ['Básico',`Una masa de ${m} kg recibe una fuerza neta de ${m*a} N. Calculá a en m/s².`,a,['Aplicá la segunda ley de Newton.','Despejá a=F/m.'],`a=${m*a}/${m}=${a} m/s².`]},
 'Trabajo y energía':r=>{let m=int(r,1,8)*2,v=int(r,1,9);return ['Básico',`Calculá la energía cinética en J de una masa ${m} kg a ${v} m/s.`,m*v*v/2,['La energía cinética depende del cuadrado de la rapidez.','K=mv²/2.'],`K=${m}×${v}²/2=${m*v*v/2} J.`]},
 'Cantidad de movimiento':r=>{let m=int(r,1,5),n=int(r,1,5),v=int(r,2,12);return ['Intermedio',`Una masa ${m} kg a ${v} m/s se une a otra de ${n} kg en reposo, sin impulso externo. Hallá v final en m/s.`,m*v/(m+n),['Conservá la cantidad de movimiento total.','La masa final es la suma de ambas.'],`v_f=${m*v}/${m+n} m/s.`]},
 'Oscilaciones':r=>{let k=int(r,1,10)*2,A=int(r,1,5)/2;return ['Intermedio',`Un resorte ideal tiene k=${k} N/m y amplitud ${A} m. Calculá la energía total en J.`,k*A*A/2,['En el extremo la velocidad es cero.','E=kA²/2.'],`E=${k}×${A}²/2=${k*A*A/2} J.`]},
 'Ondas':r=>{let f=int(r,1,10),l=int(r,1,6);return ['Básico',`Una onda tiene f=${f} Hz y λ=${l} m. Hallá la velocidad de fase en m/s.`,f*l,['Relacioná distancia de una longitud de onda y período.','v=fλ.'],`v=${f}×${l}=${f*l} m/s.`]}
 };
 function exercise(topic,rng=Math.random){const [level,q,answer,hints,solution]=generators[topic](rng);return {topic,level,q,answer,hints,solution}}
 function validateBackup(o){
 if(!o||typeof o!=='object'||Array.isArray(o))throw Error('El respaldo no contiene un objeto válido.');
 const str=(v,max)=>{if(typeof v!=='string'||v.length>max)throw Error('Texto inválido o demasiado largo.');return v};
 const arr=v=>{if(!Array.isArray(v)||v.length>2000||v.some(x=>typeof x!=='string'||x.length>300))throw Error('Lista inválida.');return [...new Set(v)]};
 const count=v=>{if(!Number.isSafeInteger(v)||v<0)throw Error('Estadísticas inválidas.');return v};
 const out={done:arr(o.done),favorites:arr(o.favorites),notes:str(o.notes,1000000),goals:str(o.goals,1000000),attempts:count(o.attempts),correct:count(o.correct),byTopic:{}};
 if(out.correct>out.attempts)throw Error('Estadísticas inconsistentes.');
 if(o.byTopic!==undefined){if(!o.byTopic||typeof o.byTopic!=='object'||Array.isArray(o.byTopic)||Object.keys(o.byTopic).length>2000)throw Error('Estadísticas por tema inválidas.');for(const [k,v] of Object.entries(o.byTopic)){if(['__proto__','constructor','prototype'].includes(k)||k.length>300||!v||typeof v!=='object')throw Error('Tema inválido.');const a=count(v.attempts),c=count(v.correct);if(c>a)throw Error('Estadísticas por tema inconsistentes.');out.byTopic[k]={attempts:a,correct:c}}}
 return out
 }
 return {transform,curve,slope,integral,riemann,generators,exercise,validateBackup};
}
const AcademicCore=createAcademicCore();
if(typeof module!=='undefined')module.exports=AcademicCore;
