import express from "express";
import Company from "../models/Company";
import Problem from "../models/Problem";

const router = express.Router();

router.get("/", async (req, res) => {
  try {

    const companies = await Company.find();

    const companiesWithCount = await Promise.all(

      companies.map(async (company) => {

        const count = await Problem.countDocuments({
          company: company.name
        });

        return {
          ...company.toObject(),
          questions: count
        };

      })

    );

    res.json(companiesWithCount);

  } catch (error) {

    res.status(500).json({ message: "Error fetching companies" });

  }
});

export default router;