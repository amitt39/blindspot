const express = require("express");
const app = express();

const mockAnalysis = {
  id: 1,

  input: {
    decision: "Should I drop out of college?",
    context: "I am pursuing a BSc in Computer Science.",
    outcome: "Secure a software engineering job as soon as possible.",
    constraints: "Limited financial resources and no professional experience.",
    concerns: "Whether I can secure an off-campus job without a degree.",
  },

  result: {
    assumptions: [
      "Leaving college will provide more time to develop technical skills.",
      "Employers will prioritize practical skills over academic qualifications.",
      "Self-directed learning will be more effective than formal education.",
    ],

    risks: [
      "Some employers may reject candidates without a completed degree.",
      "Securing the first software engineering job may take longer than expected.",
      "Returning to formal education later could be difficult.",
    ],

    perspectives: [
      "Complete the degree while developing job-ready skills independently.",
      "Apply for internships and off-campus opportunities before graduating.",
      "Consider a temporary academic break instead of permanently dropping out.",
    ],

    questions: [
      "How much time remains until graduation?",
      "Do you have enough savings to support yourself during unemployment?",
      "Have you tested your employability by applying for jobs?",
      "Can you achieve your learning goals without leaving college?",
    ],

    assessment:
      "Dropping out may provide additional learning time, but it introduces significant career uncertainty. Testing your employability while completing your degree could offer a more reversible and lower-risk path.",
  },

  messages: [
    {
      id: 1,
      role: "user",
      content: "What if I receive a job offer before graduation?",
      createdAt: "2026-12-28T10:05:00.000Z",
    },
    {
      id: 2,
      role: "assistant",
      content:
        "A confirmed job offer reduces immediate employment uncertainty. However, consider whether you can complete your degree alongside the job and whether future employers might require it.",
      createdAt: "2026-12-28T10:05:10.000Z",
    },
  ],

  createdAt: "2026-12-28T10:00:00.000Z",
};

app.use(express.json());

app.post("/api/analyse", (req, res) => {
  const decision = req.body.decision;
  console.log(decision);
  res.status(200).json({ analyse: mockAnalysis });
});

app.listen(3000, () => {
  console.log("server running");
});
