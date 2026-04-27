const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());
app.use(express.static("public"));

mongoose
  .connect("mongodb://localhost:27017/studentdb")
  .then(() => {
    console.log("mongodb connected");
  })
  .catch(err => 
    console.log(err)
  );

const eventSchema = new mongoose.Schema({
    name: String,
    email: String,
    event: String
});

const Event = mongoose.model("Event", eventSchema);

app.post("/event", async (req, res) => {
    const event = new Event(req.body);
    await event.save();
    res.json({message: 'Registered', event});
})

app.get('/event', async (req, res) => {
    const event = await Event.find();
    res.json(events);
})


app.listen(3000, () => {
    console.log("server started on ---")
})