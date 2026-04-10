const express = require('express');
const router = express.Router();
const Project = require('../models/Project');
const TestCase = require('../models/TestCase');
const authMiddleware = require('../middleware/authMiddleware');
const { generateTestCases } = require('../services/openaiService');

// Apply middleware
router.use(authMiddleware);

// Get all projects for authed user
router.get('/', async (req, res) => {
  try {
    const projects = await Project.find({ userId: req.user.userId });
    res.json(projects);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Create project
router.post('/', async (req, res) => {
  try {
    const { name, description } = req.body;
    const project = new Project({ name, description, userId: req.user.userId });
    await project.save();
    res.status(201).json(project);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Generate Test Cases (Mocked AI generation)
router.post('/:id/generate', async (req, res) => {
  try {
    const { requirementContext } = req.body;
    const projectId = req.params.id;

    // Call the mock OpenAI Service
    const mockResponse = await generateTestCases(requirementContext);

    const testCase = new TestCase({
      projectId,
      requirementContext,
      generatedTests: mockResponse
    });

    await testCase.save();
    res.status(201).json(testCase);
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
