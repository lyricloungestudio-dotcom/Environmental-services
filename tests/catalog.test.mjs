import {test} from 'node:test';
import assert from 'node:assert/strict';
import {items,packages,cleanBasket,basketTotals,postcodeStatus} from '../src/catalog.ts';

test('item and package IDs are unique and all priced entries have positive whole prices',()=>{
 const all=[...items,...packages];assert.equal(new Set(all.map(i=>i.id)).size,all.length);
 for(const i of all)if(i.price!==null)assert.ok(Number.isInteger(i.price)&&i.price>0);
});
test('invalid persisted basket data is discarded',()=>{
 assert.deepEqual(cleanBasket(null),{});assert.deepEqual(cleanBasket([]),{});
 assert.deepEqual(cleanBasket({'sofa-2':2,foam:1,liquids:1,'not-real':3,cabinet:-2,timber:21,desk:2.1,'rubble-sack':'1'}),{'sofa-2':2});
});
test('mixed basket totals quantities, packages and handling assessment correctly',()=>{
 const b=basketTotals({'sofa-2':2,cabinet:1,'builders-package':1});
 assert.equal(b.total,339);assert.equal(b.count,4);assert.equal(b.review,true);
 assert.equal(basketTotals({'rubble-sack':2}).review,false);
 assert.equal(basketTotals({}).total,0);
});
test('package savings match the actual example contents',()=>{
 const price=id=>items.find(i=>i.id===id).price;
 const original=[price('sofa-2')+price('cabinet')+4*price('household-bag'),10*price('rubble-sack')+price('timber'),2*price('desk')+2*price('office-chair')+price('cabinet')];
 packages.forEach((p,i)=>{assert.equal(p.original,original[i]);assert.ok(p.price<p.original)});
});
test('postcode checks distinguish full postcodes from coverage',()=>{
 assert.equal(postcodeStatus('SG1').valid,false);
 assert.equal(postcodeStatus('sg1 1aa').local,true);
 assert.equal(postcodeStatus('AL10 9AB').local,true);
 assert.equal(postcodeStatus('SW1A 1AA').valid,true);
 assert.equal(postcodeStatus('SW1A 1AA').local,false);
 assert.equal(postcodeStatus('<script>').valid,false);
});
