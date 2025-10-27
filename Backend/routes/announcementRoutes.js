const expres = require("express");
const Announcement = require("../models/announcements");
const {
  announcementJoiSchema,
} = require("../Validation/announcementValidation");
const { date } = require("joi");

const router = expres.Router();

router.post("/add", async (req, res) => {
  try {
    const { error } = announcementJoiSchema.validate(req.body);
    if (error) {
      console.log(error);
      return res.status(400).json({ message: error.details[0].message });
    }

    const newRecord = Announcement.create(req.body);
    res.status(201).json({ message: "Record saved successfully" });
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

router.get("/all", async (req, res) => {
  try {
    const announcement = await Announcement.find({});
    if (!announcement.length)
      res.status(404).json({ message: "No announcement foound" });
    res.status(200).json({ data: announcement });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
});

router.delete("/delete/:id", async (req, res) => {
  try {
    const deleteAnnouncement = await Announcement.findByIdAndDelete(
      req.params.id
    );
    if (!deleteAnnouncement)
      res.status(404).json({ message: "Announcement not found" });
    res.status(200).json({ message: "Announcement deleted successfully!" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
});

router.put("/update/:id", async (req, res) => {
  try {
    console.log(req.body);
    const updateAnnouncement = await Announcement.findByIdAndUpdate(
      req.params.id,
      {
        title: req.body?.title,
        description: req.body.description,
      },
      { new: true }
    );
    if (!updateAnnouncement)
      res.status(404).json({ message: "Announcement not found" });
    res.status(200).json({ message: "Announcement updated successfully!" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Internal server error" });
  }
});
module.exports = router;
