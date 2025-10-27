const express = require("express");
const multer = require("multer");
const csv = require("csv-parser");
const { Readable } = require("stream");
const User = require("../models/user");
const { userJoiSchema } = require("../Validation/userSchemaValidation");

const router = express.Router();

const storage = multer.memoryStorage();
const upload = multer({ storage });

router.post("/csv", upload.single("file"), async (req, res) => {
  if (!req.file) return res.status(400).json({ error: "No file uploaded" });

  const results = [];
  let rowIndex = 1;
  let responded = false;

  const stream = Readable.from(req.file.buffer);

  try {
    stream
      .pipe(csv())
      .on("data", (data) => {
        rowIndex++;

        const { error, value } = userJoiSchema.validate(data, {
          abortEarly: false,
          convert: true,
          stripUnknown: true,
        });

        if (error && !responded) {
          responded = true;
          stream.destroy();

          const errorFields = error.details.map((d) => d.path[0]);
          const markedRow = { ...data };
          errorFields.forEach((field) => {
            markedRow[field] = `❌ ${markedRow[field] || ""}`;
          });

          return res.status(400).json({
            error: `Row ${rowIndex} validation failed`,
            row: rowIndex,
            record: markedRow,
            details: error.details.map((d) => ({
              field: d.path[0],
              message: d.message,
            })),
          });
        } else {
          results.push(value);
        }
      })
      .on("end", async () => {
        if (responded) return;

        try {
          await User.insertMany(results, { ordered: false });
          res.json({
            message: "CSV uploaded successfully",
            count: results.length,
          });
        } catch (err) {
          // Handle duplicate key error
          if (err.code === 11000) {
            return res.status(400).json({
              error:
                "A duplicate record was found in the database. Please check the data.",
            });
          }

          res.status(500).json({ error: err.message });
        }
      })
      .on("error", (err) => {
        if (!responded) {
          responded = true;
          res.status(500).json({ error: "Error parsing CSV: " + err.message });
        }
      });
  } catch (err) {
    if (!responded) {
      responded = true;
      res.status(500).json({ error: "Server error: " + err.message });
    }
  }
});

router.post("/record", async (req, res) => {
  try {
    const { error } = userJoiSchema.validate(req.body);
    if (error) {
      console.log(error);
      return res.status(400).json({ message: error.details[0].message });
    }

    const newRecord = new User(req.body);
    await newRecord.save();
    res.status(200).json({ message: "Record saved successfully" });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({
        error:
          "A duplicate record was found in the database. Please check the data.",
      });
    }
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
});

module.exports = router;
