import assert from 'node:assert/strict';
import { useEverything } from '../src/widely-used.ts';

const testCount = 3000;

describe('a module that almost every test depends on', () => {
    for (let index = 0; index < testCount; index += 1) {
        it(`scenario ${index} goes through every function of the widely used module`, () => {
            assert.equal(typeof useEverything(index), 'number');
        });
    }
});
