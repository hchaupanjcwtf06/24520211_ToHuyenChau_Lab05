import { describe, expect, it } from 'vitest';
import express from 'express';
import mongoose from 'mongoose';
import { version } from 'react';

describe('required stack', () => {
  it('loads React 19, Express and Mongoose 8', () => {
    expect(version).toMatch(/^19\./);
    expect(typeof express()).toBe('function');
    expect(mongoose.version).toMatch(/^8\./);
  });
});
