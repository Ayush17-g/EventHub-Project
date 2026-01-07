const mongoose = require("mongoose");

const RegistrationSchema = new mongoose.Schema({
  userId: Number,
  eventId: Number,
  registeredAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model("Registration", RegistrationSchema);