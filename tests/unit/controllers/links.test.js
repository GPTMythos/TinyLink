// tests/unit/controllers/links.test.js
const request = require('supertest');
const app = require('../../app');
const db = require('../../db');
const { Link } = require('../../models');
const { renderDashboard } = require('../../controllers/links');

describe('Links Controller', () => {
  describe('renderDashboard', () => {
    it('should handle SQL query errors', async () => {
      // Mock SQL query error
      jest.spyOn(db, 'query').mockRejectedValueOnce(new Error('SQL query error'));
      const req = { user: { id: 1 } };
      const res = { render: jest.fn() };
      await renderDashboard(req, res);
      expect(res.render).toHaveBeenCalledTimes(1);
      expect(res.render).toHaveBeenCalledWith('error', { message: 'Error rendering dashboard' });
    });

    it('should handle URL validation errors', async () => {
      // Mock URL validation error
      jest.spyOn(Link, 'validateUrl').mockRejectedValueOnce(new Error('Invalid URL'));
      const req = { user: { id: 1 } };
      const res = { render: jest.fn() };
      await renderDashboard(req, res);
      expect(res.render).toHaveBeenCalledTimes(1);
      expect(res.render).toHaveBeenCalledWith('error', { message: 'Invalid URL' });
    });
  });
});