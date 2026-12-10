import { test } from 'node:test';
import assert from  'node:assert';
import {add} from '../src/calc.js';

 test('add() sums two numbers',()=>{
    assert.strictEqual(add(2,3),5)
 });
