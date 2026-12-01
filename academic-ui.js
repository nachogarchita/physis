/* PHYSIS 0.2 — UI extensions, preserving v0.1 data keys. */
function installAcademicUI(){
 const C=AcademicCore,oldLesson=lesson,oldSpace=space,oldHome=home;
 home=function(){oldHome();const panel=document.createElement('section');panel.className='section grid two';panel.innerHTML='<a class="tile" href="#carrera"><span class="num">NUEVO · 0.2</span><h2>Mi carrera</h2><p>Álgebra, Análisis Matemático y Física: recorridos conectados.</p></a><a class="tile" href="#visualizar"><span class="num">NUEVO · 0.2</span><h2>Matemáticas visuales</h2><p>Transformaciones, tangentes y sumas de Riemann.</p></a>';main.append(panel)};
 nav.splice(4,0,['carrera','Mi carrera','▤'],['visualizar','Matemáticas visuales','◈']);
 function section(title,body){return '<h2>'+esc(title)+'</h2><p>'+esc(body)+'</p>'}
 lesson=function(n){
 oldLesson(n);const m=ACADEMIC[n];if(!m)return;
 const original=$('#lessonbody'),modeBtns=document.querySelectorAll('#modes button');
 function enrich(i){
 const visual=['Transformaciones lineales','Cambio de base','Álgebra lineal','Bases y dimensión'].includes(n)?'Transformaciones':['Funciones','Límites','Continuidad','Cálculo diferencial'].includes(n)?'Derivada':n==='Cálculo integral'?'Integral':'';
 const q='<details class="panel section"><summary>Comprobación conceptual</summary><p>'+esc(m.challenge)+'</p><details class="section"><summary>Ver respuesta razonada</summary><p>'+esc(m.answer)+'</p></details></details>';
 const tool=LESSONS[n]?.[6];const toolLink=tool?'<a class="secondary" href="'+route(TOOLS.includes(tool)?'herramientas':'laboratorio',tool)+'">Abrir '+esc(tool)+' →</a>':'';
 const refs='<div class="section"><a href="'+esc(m.source)+'" target="_blank" rel="noopener noreferrer">Fuente de estudio recomendada ↗</a></div>';
 const modes=[section('Intuición',m.intro)+section('Ejemplo',m.example)+section('Aplicación',m.application),section('Idea central',m.intro)+section('Definición formal',m.definition)+'<div class="formula">'+esc(m.formula)+'</div>'+section('Deducción',m.proof)+section('Ejemplo resuelto',m.example)+section('Aplicación física',m.application)+section('Errores y límites',m.error),section('Definición',m.definition)+'<div class="formula">'+esc(m.formula)+'</div>'+section('Demostración o justificación',m.proof)+section('Hipótesis y dominio',m.error),section('Aplicación del modelo',m.application)+section('Alcance y límites',m.error)+'<p>Una aplicación teórica no equivale a una actividad experimental validada.</p>',section('Idea central',m.intro)+'<div class="formula">'+esc(m.formula)+'</div>'+section('Recordá',m.error)];
 original.innerHTML=modes[i]+q+refs+'<div class="actions">'+(visual?'<a class="secondary" href="'+route('visualizar',visual)+'">Visualizar →</a>':'')+(C.generators[n]?'<a class="primary" href="'+route('practicar',n)+'">Practicar este tema →</a>':'')+toolLink+'</div>';
 modeBtns.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));
 }
 $('#modes').onclick=e=>{if(e.target.dataset.mode!==undefined)enrich(+e.target.dataset.mode)};enrich(1);
 };
 practice=function(topic){
 const topics=[...new Set([...Object.keys(C.generators),...EX.map(x=>x[0])])].sort((a,b)=>a.localeCompare(b,'es'));
 main.innerHTML=head('Práctica · 0.2','Entrenamiento científico','Variantes calculadas, pistas progresivas y resultados al primer intento. Los problemas de demostración requieren autoevaluación o revisión externa.')+
 '<div class="toolbar"><select id="exTopic" aria-label="Tema"><option value="">Todos los temas</option>'+topics.map(t=>'<option>'+esc(t)+'</option>').join('')+'</select><select id="difficulty" aria-label="Dificultad"><option value="">Todas las dificultades</option><option>Básico</option><option>Intermedio</option></select><button id="newEx">Otra variante</button></div><div class="panel" id="exercise"></div><div class="panel section" id="practiceStats"></div>';
 if(topics.includes(topic))$('#exTopic').value=topic;
 function stats(){const entries=Object.entries(state.byTopic||{}).sort((a,b)=>b[1].attempts-a[1].attempts);$('#practiceStats').innerHTML='<h2>Diagnóstico por tema</h2><p>Primer intento sin consultar pistas ni resolución; no equivale a dominio certificado.</p><div class="topiclist">'+(entries.length?entries.map(([t,v])=>'<div class="topic"><span>'+esc(t)+'</span><small>'+v.correct+' / '+v.attempts+'</small></div>').join(''):'<p>Resolvé problemas para empezar a registrar tu rendimiento.</p>')+'</div>'}
 function draw(){
 const t=$('#exTopic').value,d=$('#difficulty').value;
 let candidates=Object.keys(C.generators).filter(k=>!t||t===k).map(k=>C.exercise(k)).filter(e=>!d||e.level===d);
 candidates.push(...EX.filter(e=>(!t||t===e[0])&&(!d||d===e[1])).map(e=>({topic:e[0],level:e[1],q:e[2],answer:e[3],hints:[e[4]],solution:e[5]})));
 let ex=candidates[Math.floor(Math.random()*candidates.length)];if(!ex){$('#exercise').innerHTML='<p>No hay variantes para esta combinación.</p>';return}
 let hints=0,counted=false,assisted=false;
 $('#exercise').innerHTML='<span class="pill">'+esc(ex.topic)+'</span> <span class="pill">'+esc(ex.level)+'</span><h2 class="section">'+esc(ex.q)+'</h2><label for="answer">Respuesta numérica (sin unidad; se aceptan fracciones y expresiones)</label><input id="answer" placeholder="Ej. 2/3"><div class="actions"><button class="primary" id="verify">Comprobar</button><button id="hint">Pista 1 / '+ex.hints.length+'</button><button id="solution">Resolución</button></div><div class="result" id="feedback" role="status">Intentá resolverlo sin ayuda primero.</div><div class="actions">'+link('leccion',ex.topic,'Repasar concepto →')+'</div>';
 $('#verify').onclick=()=>{try{const raw=$('#answer').value.trim().replace(',','.');if(!raw||/\bx\b/i.test(raw)||/x/i.test(raw.replace(/exp/g,'')))throw Error('Ingresá una expresión numérica sin variables.');const x=Physics.expression(raw)(0);if(!Number.isFinite(x))throw Error('Resultado no finito.');const ok=Math.abs(x-ex.answer)<=1e-5*Math.max(1,Math.abs(ex.answer));if(!counted){counted=true;if(!assisted){state.attempts++;if(ok)state.correct++;state.byTopic=state.byTopic||{};let v=state.byTopic[ex.topic]||{attempts:0,correct:0};v.attempts++;if(ok)v.correct++;state.byTopic[ex.topic]=v;save();stats()}}$('#feedback').textContent=ok?'Correcto. '+(assisted?'Resolución con ayuda; no se cuenta como primer intento autónomo.':'Revisá también la justificación y las unidades.'):'Todavía no coincide. Revisá el procedimiento o pedí una pista.'}catch(e){$('#feedback').textContent=e.message}};
 $('#hint').onclick=()=>{assisted=true;$('#feedback').textContent=ex.hints[Math.min(hints,ex.hints.length-1)];hints++;$('#hint').textContent=hints<ex.hints.length?'Pista '+(hints+1)+' / '+ex.hints.length:'Pistas completas';$('#hint').disabled=hints>=ex.hints.length};
 $('#solution').onclick=()=>{assisted=true;$('#feedback').textContent=ex.solution};
 $('#answer').onkeydown=e=>{if(e.key==='Enter')$('#verify').click()};
 }
 $('#newEx').onclick=draw;$('#exTopic').onchange=$('#difficulty').onchange=draw;draw();stats();
 };
 space=function(){
 oldSpace();const container=document.createElement('div');container.className='panel section';container.innerHTML='<h2>Copias de seguridad entre dispositivos</h2><p>Exportá desde un dispositivo e importá en otro. El archivo contiene notas personales: no lo subas al repositorio público. Importar reemplaza los datos locales; exportá primero si querés conservarlos.</p><div class="actions"><button id="importBackup">Importar respaldo JSON</button><input type="file" accept=".json,application/json" id="backupFile" aria-label="Elegir archivo de respaldo" hidden></div><p role="status" id="backupStatus"></p>';main.append(container);
 $('#importBackup').onclick=()=>$('#backupFile').click();
 $('#backupFile').onchange=async e=>{try{const file=e.target.files[0];if(!file)return;if(file.size>5e6)throw Error('El archivo supera 5 MB.');const next=C.validateBackup(JSON.parse(await file.text()));if(!confirm('¿Reemplazar notas, progreso y estadísticas locales con este respaldo?'))return;const previous=state;state=next;if(!save()){state=previous;throw Error('No se pudo guardar el respaldo.')}space();$('#backupStatus').textContent='Respaldo importado correctamente.'}catch(err){$('#backupStatus').textContent='No se importó: '+err.message}finally{e.target.value=''}};
 };
 function career(){
 const paths=[['Álgebra',['Álgebra elemental','Álgebra lineal','Espacios vectoriales','Subespacios','Bases y dimensión','Matrices y determinantes','Cambio de base','Transformaciones lineales','Autovalores']],['Análisis Matemático',['Funciones','Límites','Continuidad','Cálculo diferencial','Cálculo integral','Ecuaciones diferenciales ordinarias']],['Física',['Magnitudes y unidades','Cinemática','Dinámica','Trabajo y energía','Cantidad de movimiento','Oscilaciones','Ondas','Termodinámica','Electromagnetismo']]];
 main.innerHTML=head('Mi carrera','Tu recorrido universitario','Plan complementario de preparación académica. No reemplaza el programa de una cátedra ni certifica materias aprobadas.')+'<div class="grid">'+paths.map(([name,ts])=>'<div class="panel"><span class="num">RECORRIDO</span><h2>'+name+'</h2><p>'+ts.filter(t=>state.done.includes(t)).length+' de '+ts.length+' temas estudiados</p>'+progress(ts.filter(t=>state.done.includes(t)).length,ts.length)+'<div class="topiclist section">'+ts.map(topic).join('')+'</div></div>').join('')+'</div><div class="panel section"><h2>Más allá del ingreso</h2><p>Explorá los seis recorridos de formación y las referencias oficiales existentes.</p><div class="actions"><a class="secondary" href="#aprender">CBC · Universidad · Balseiro →</a><a class="secondary" href="#espacio">Objetivos y cuaderno →</a></div></div>';
 }
 function visualize(name){
 const opts=['Transformaciones','Derivada','Integral'];if(!opts.includes(name))name=opts[0];const isM=name===opts[0],isI=name===opts[2];
 main.innerHTML=head('Matemáticas visuales','Experimentá con las ecuaciones','Visualizaciones calculadas en el navegador. Modificá parámetros y observá cómo cambia la geometría.')+'<div class="tabs">'+opts.map(o=>'<a class="secondary" '+(o===name?'aria-current="page"':'')+' href="'+route('visualizar',o)+'">'+o+'</a>').join('')+'</div><div class="panel section"><h2>'+name+'</h2><p>'+ (isM?'La cuadrícula azul es la imagen de la cuadrícula original. Las columnas de A son las imágenes de los vectores canónicos.':isI?'Rectángulos de punto medio; las contribuciones bajo el eje x tienen signo negativo.':'La recta tangente aproxima localmente una función cuadrática.')+'</p><div class="visual-canvas" id="viz"></div><div class="grid two" id="controls"></div><div class="actions" id="presets"></div><div class="result" id="metrics" aria-live="polite"></div></div>';
 const params=isM?[['a','a₁₁',-2,2,.1,1],['b','a₁₂',-2,2,.1,.5],['c','a₂₁',-2,2,.1,0],['d','a₂₂',-2,2,.1,1]]:[['a','Coeficiente cuadrático',-1,1,.1,.4],['b','Coeficiente lineal',-2,2,.1,0],['c','Término independiente',-2,2,.1,-1],...(isI?[['l','Límite inferior',-3,0,.1,-2],['r','Límite superior',0,3,.1,2],['n','Rectángulos',2,100,1,12]]:[['x','Punto de tangencia',-3,3,.1,1]])];
 $('#controls').innerHTML=params.map(([id,label,min,max,step,value])=>'<div><label for="v-'+id+'">'+label+' <output id="o-'+id+'">'+value+'</output></label><input type="range" id="v-'+id+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+value+'"></div>').join('');
 const X=x=>300+x*42,Y=y=>170-y*42, line=(x,y,u,v,color,opacity=1,width=1)=>'<line x1="'+X(x)+'" y1="'+Y(y)+'" x2="'+X(u)+'" y2="'+Y(v)+'" stroke="'+color+'" opacity="'+opacity+'" stroke-width="'+width+'"/>';
 function draw(){
 const p={};for(const [k] of params){p[k]=+$('#v-'+k).value;$('#o-'+k).value=fmt(p[k])}let {a,b,c,d,x,l,r,n}=p;
 let grid='';for(let i=-8;i<=8;i++){grid+=line(i,-5,i,5,'var(--muted)',i===0?.65:.13)+line(-8,i,8,i,'var(--muted)',i===0?.65:.13)}
 let art='',metric='';
 if(isM){for(let i=-10;i<=10;i++){let u=C.transform(a,b,c,d,i,-12),v=C.transform(a,b,c,d,i,12),w=C.transform(a,b,c,d,-12,i),z=C.transform(a,b,c,d,12,i);art+=line(u.x,u.y,v.x,v.y,'var(--accent)',.28)+line(w.x,w.y,z.x,z.y,'var(--accent)',.28)}let det=a*d-b*c;art+='<polygon points="'+[[0,0],[a,c],[a+b,c+d],[b,d]].map(([x,y])=>X(x)+','+Y(y)).join(' ')+'" fill="var(--accent)" fill-opacity=".22" stroke="var(--accent)" stroke-width="2"/>'+line(0,0,a,c,'var(--accent)',1,4)+line(0,0,b,d,'var(--teal)',1,4);metric='det A = '+fmt(det)+' · Factor de área = '+fmt(Math.abs(det))+' · '+(Math.abs(det)<1e-9?'Singular: colapso de dimensión':det<0?'Invertible: invierte orientación':'Invertible: conserva orientación');}
 else{let points=[];for(let i=0;i<=280;i++){let u=-7+i*.05;points.push(X(u)+','+Y(C.curve(a,b,c,u)))}art+='<polyline points="'+points.join(' ')+'" stroke="var(--accent)" stroke-width="2.5" fill="none"/>';
 if(isI){let dx=(r-l)/n;for(let i=0;i<n;i++){let u=l+i*dx,h=C.curve(a,b,c,u+dx/2);art+='<rect x="'+X(u)+'" y="'+Math.min(Y(h),Y(0))+'" width="'+Math.max(0,dx*42)+'" height="'+Math.abs(h*42)+'" fill="'+(h>=0?'var(--teal)':'var(--accent)')+'" fill-opacity=".25" stroke="var(--muted)" stroke-width=".5"/>'}let exact=C.integral(a,b,c,l,r),approx=C.riemann(a,b,c,l,r,n);metric='Integral exacta = '+fmt(exact)+' · Punto medio = '+fmt(approx)+' · Error absoluto = '+fmt(Math.abs(exact-approx));}
 else {let y=C.curve(a,b,c,x),s=C.slope(a,b,x);art+=line(-7,y+s*(-7-x),7,y+s*(7-x),'var(--teal)',1,2)+'<circle cx="'+X(x)+'" cy="'+Y(y)+'" r="5" fill="var(--teal)"/>';metric='f('+fmt(x)+') = '+fmt(y)+' · f′('+fmt(x)+') = '+fmt(s)+' · Tangente: y = '+fmt(y)+' + ('+fmt(s)+')(x − '+fmt(x)+')';}}
 $('#viz').innerHTML='<svg viewBox="0 0 600 340" width="100%" role="img" aria-label="'+esc(metric)+'"><defs><clipPath id="vizClip"><rect width="600" height="340"/></clipPath></defs><g clip-path="url(#vizClip)">'+grid+art+'</g></svg>';$('#metrics').textContent=metric;
 }
 for(const [k] of params)$('#v-'+k).oninput=draw;
 if(isM){const matrices=[['Identidad',[1,0,0,1]],['Rotación 90°',[0,-1,1,0]],['Cizallamiento',[1,1,0,1]],['Proyección',[1,0,0,0]]];$('#presets').innerHTML=matrices.map(([label],i)=>'<button data-preset="'+i+'">'+label+'</button>').join('');$('#presets').onclick=e=>{if(e.target.dataset.preset===undefined)return;matrices[+e.target.dataset.preset][1].forEach((v,i)=>$('#v-'+params[i][0]).value=v);draw()}}
 draw();
 }
 window.physisCareer=career;window.physisVisualize=visualize;
}
installAcademicUI();
