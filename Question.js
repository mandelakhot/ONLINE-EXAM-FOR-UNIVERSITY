const mongoose = require('mongoose');

const optionSchema = new mongoose.Schema({
  text: { type: String, required: true },
  isCorrect: { type: Boolean, default: false },
});

const questionSchema = new mongoose.Schema(
  {
    text: {
      type: String,
      required: [true, 'Question text is required'],
      trim: true,
    },
    type: {
      type: String,
      enum: ['multiple-choice', 'true-false', 'short-answer'],
      default: 'multiple-choice',
    },
    options: {
      type: [optionSchema],
      validate: {
        validator: function (opts) {
          if (this.type === 'multiple-choice') return opts.length >= 2;
          if (this.type === 'true-false') return opts.length === 2;
          return true; // short-answer has no options
        },
        message: 'Invalid number of options for question type',
      },
    },
    correctAnswer: {
      // Used for short-answer questions
      type: String,
      trim: true,
    },
    marks: {
      type: Number,
      required: true,
      min: [1, 'Marks must be at least 1'],
      default: 1,
    },
    explanation: {
      type: String,
      trim: true,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Question', questionSchema);
