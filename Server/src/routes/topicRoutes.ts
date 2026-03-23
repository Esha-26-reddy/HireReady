import express from "express";
import Topic from "../models/Topic";
import Problem from "../models/Problem";

const router = express.Router();

router.get("/", async (req, res) => {
  try {

    const topics = await Topic.find();

    const topicsWithCount = await Promise.all(

      topics.map(async (topic) => {

        const count = await Problem.countDocuments({
          topic: topic.name
        });

        return {
          ...topic.toObject(),
          totalQuestions: count
        };

      })

    );

    res.json(topicsWithCount);

  } catch (error) {

    res.status(500).json({ message: "Error fetching topics" });

  }
});

export default router;