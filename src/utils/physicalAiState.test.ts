import test from 'node:test';
import assert from 'node:assert/strict';
import {
  computeRobotArmPose,
  computeScrollProgress,
  generateSheetMetalPointCloud,
  filterDefectRegions,
  validateContactForm,
} from './physicalAiState';
import { SHEET_METAL_DEFECTS } from '../data/physicalAiContent';

test('computeRobotArmPose produces bounded observation and pick-and-place poses', () => {
  const stage0 = computeRobotArmPose(0, 0);
  assert.equal(stage0.partAttached, false);
  assert.equal(stage0.gripperOpen, 1.0);

  const stage3Mid = computeRobotArmPose(3, 0.45);
  assert.equal(stage3Mid.partAttached, true);
  assert.ok(stage3Mid.partY > 0.2, 'Part should lift cleanly along parabolic arc');
  assert.ok(stage3Mid.partX > 0.3 && stage3Mid.partX < 0.7);

  const stage3End = computeRobotArmPose(3, 1.0);
  assert.equal(stage3End.partAttached, false);
  assert.equal(stage3End.partX, 0.92);
  assert.equal(stage3End.partY, 0);
});

test('generateSheetMetalPointCloud returns deterministic buffers and valid RGB ranges', () => {
  const cloud = generateSheetMetalPointCloud(20, 14, 1.4, 0.88);
  assert.equal(cloud.count, 280);
  assert.equal(cloud.positions.length, 280 * 3);
  assert.equal(cloud.colors.length, 280 * 3);

  for (let i = 0; i < cloud.colors.length; i++) {
    assert.ok(cloud.colors[i] >= 0 && cloud.colors[i] <= 1, 'Color channels must be normalized [0,1]');
  }
});

test('filterDefectRegions filters correctly across all and specific categories', () => {
  const all = filterDefectRegions(SHEET_METAL_DEFECTS, 'all');
  assert.equal(all.length, SHEET_METAL_DEFECTS.length);

  const scratches = filterDefectRegions(SHEET_METAL_DEFECTS, 'scratch');
  assert.equal(scratches.length, 1);
  assert.equal(scratches[0].label, 'Scratch detected');

  const dents = filterDefectRegions(SHEET_METAL_DEFECTS, 'dent');
  assert.equal(dents.length, 1);
  assert.equal(dents[0].label, 'Dent detected');
});

test('validateContactForm rejects empty or invalid inputs and accepts complete inquiry', () => {
  const emptyErrors = validateContactForm({
    name: '',
    email: 'invalid-email',
    company: '',
    interest: 'Machine Vision',
    message: 'short',
  });
  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.company);
  assert.ok(emptyErrors.message);

  const validErrors = validateContactForm({
    name: 'Ananya Rao',
    email: 'ananya@precisionmfg.com',
    company: 'Precision Stamping Works',
    interest: 'Visual Inspection AI',
    message: 'We want to inspect stamped aluminum panels for surface scratches and dents.',
  });
  assert.deepEqual(validErrors, {});
});

test('computeScrollProgress clamps normalized progress across scroll states', () => {
  assert.equal(computeScrollProgress(0, 5000, 900), 0);
  assert.equal(computeScrollProgress(2050, 5000, 900), 0.5);
  assert.equal(computeScrollProgress(4100, 5000, 900), 1);
  assert.equal(computeScrollProgress(-120, 5000, 900), 0);
  assert.equal(computeScrollProgress(4800, 5000, 900), 1);
  assert.equal(computeScrollProgress(0, 800, 900), 0);
});
