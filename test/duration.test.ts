/// <reference types="node" />
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { describeDuration, gameMinutes } from '../utils/duration.ts';

test('a game takes longer with a higher score and with more teams', () => {
    assert.equal(gameMinutes(50, 2), 40);
    assert.equal(gameMinutes(25, 2), 20);
    assert.equal(gameMinutes(50, 3), 60);
    assert.equal(gameMinutes(10, 1), gameMinutes(10, 2), 'never fewer than 2 teams');
});

test('the length reads as rounded minutes, or hours and minutes', () => {
    assert.equal(describeDuration(8), 'ongeveer 10 minuten');
    assert.equal(describeDuration(2), 'ongeveer 5 minuten');
    assert.equal(describeDuration(40), 'ongeveer 40 minuten');
    assert.equal(describeDuration(60), 'ongeveer 1 uur');
    assert.equal(describeDuration(80), 'ongeveer 1 uur en 20 minuten');
    assert.equal(describeDuration(160), 'ongeveer 2 uur en 40 minuten');
});
