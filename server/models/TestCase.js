const mongoose = require('mongoose');

const testCaseSchema = new mongoose.Schema({
  projectId: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', required: true },
  requirementContext: { type: String, required: true },
  generatedTests: { type: Object, required: true }, // Store the JSON response from the mock AI
}, { timestamps: true });

module.exports = mongoose.model('TestCase', testCaseSchema);
