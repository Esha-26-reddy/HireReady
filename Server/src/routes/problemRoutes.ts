import express from "express";
import Problem from "../models/Problem";

const router = express.Router();

/* GET PROBLEMS BY TOPIC */

router.get("/topic/:topic", async (req, res) => {
  try {

    const topicName = req.params.topic;

    const problems = await Problem.find({
      topic: { $regex: new RegExp(`^${topicName}$`, "i") }
    });

    res.json(problems);

  } catch (error) {

    res.status(500).json({ message: "Error fetching problems by topic" });

  }
});

/* GET PROBLEMS BY COMPANY */

router.get("/company/:company", async (req, res) => {
  try {

    const companyName = req.params.company;

    const problems = await Problem.find({
      company: { $regex: new RegExp(`^${companyName}$`, "i") }
    });

    res.json(problems);

  } catch (error) {

    res.status(500).json({ message: "Error fetching problems by company" });

  }
});

export default router;