'use strict';
const assert=require('node:assert/strict');
const C=require('../academic-core.js'),P=require('../physics.js');
let checks=0;
const check=(x)=>{assert.ok(x);checks++};
check(C.transform(0,-1,1,0,2,3).x===-3);
check(C.transform(1,2,2,4,1,1).det===0);
check(C.slope(3,-2,2)===10);
check(C.integral(0,2,0,0,3)===9);
check(C.integral(0,0,-2,0,3)===-6);
check(Math.abs(C.riemann(1,0,0,0,1,100)-1/3)<.00001);
for(const t of Object.keys(C.generators))for(let i=0;i<10;i++){const e=C.exercise(t,()=>i/10);check(Number.isFinite(e.answer)&&e.hints.length===2&&!!e.solution)}
const sample={done:['a','a'],favorites:[],notes:'n',goals:'g',attempts:1,correct:1};
check(C.validateBackup(sample).done.length===1);
check(C.validateBackup(sample).notes==='n');
for(const o of [null,{...sample,correct:2},{...sample,notes:5},{...sample,byTopic:{a:{attempts:0,correct:1}}}]){let bad=false;try{C.validateBackup(o)}catch{bad=true}check(bad)}
check(Math.abs(P.projectile(20,45,P.flight(20,45)).y)<1e-9);
check(Math.abs(P.oscillator(2,5,1,3).E-2.5)<1e-9);
check(P.matrix(2,1,1,3).det===5);
check(P.convert(72,'km/h','m/s')===20);
check(P.expression('2^3^2')(0)===512);
console.log(checks+' comprobaciones superadas');
