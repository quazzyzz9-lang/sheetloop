'use strict';
const assert=require('node:assert/strict');const {layout,natural,pngSize,integer}=require('../app.js');
const f=(name='a',width=3,height=5)=>({name,width,height});const o={columns:2,width:8,height:10,padding:1};
const m=layout([f(),f('b'),f('c')],o);assert.equal(m.width,20);assert.equal(m.height,24);assert.deepEqual(m.frames,[{name:'a',x:1,y:1,width:3,height:5},{name:'b',x:11,y:1,width:3,height:5},{name:'c',x:1,y:13,width:3,height:5}]);
assert.deepEqual(['f10','f2','f1'].sort(natural),['f1','f2','f10']);
for(const v of ['',-1,1.5,Infinity,'abc'])assert.throws(()=>integer(v,1,60,'FPS'));
assert.throws(()=>layout([],o));assert.throws(()=>layout([f('big',9)],o));assert.throws(()=>layout([f()],{...o,columns:256,width:4096}));assert.throws(()=>layout(Array(257).fill(f()),o));assert.throws(()=>layout([f()],{...o,padding:-1}));
const b=new ArrayBuffer(33),a=new Uint8Array(b),d=new DataView(b);a.set([137,80,78,71,13,10,26,10]);d.setUint32(8,13);a.set([73,72,68,82],12);d.setUint32(16,64);d.setUint32(20,32);assert.deepEqual(pngSize(b),{width:64,height:32});d.setUint32(16,4097);assert.throws(()=>pngSize(b));assert.throws(()=>pngSize(new ArrayBuffer(10)));console.log('All layout, sorting, input and PNG header assertions passed.');
