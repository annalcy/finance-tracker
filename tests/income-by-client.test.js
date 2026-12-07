const {test} = require('node:test');
const assert = require('node:assert/strict');
const {osIncomeByClient} = require('../os-redesign');
test('income by client sums income only, largest first, and groups entries without a client',()=>{
  const rows = osIncomeByClient([
    {type:'income',client:'Acme',amount:'1000'},
    {type:'income',client:'Beta',amount:3000},
    {type:'income',client:'Acme',amount:500},
    {type:'expense',client:'Beta',amount:999},
    {type:'income',client:'',amount:200},
    {type:'income',client:'//',amount:100},
  ]);
  assert.deepEqual(rows,[['Beta',3000],['Acme',1500],['No client / personal',300]]);
});
