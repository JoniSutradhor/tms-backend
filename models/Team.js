import mongoose from "mongoose";

const memberSchema = mongoose.Schema({
  name: { type: String, required: true },
  gender: { 
    type: String, 
    required: true,
    enum: ["Male", "Female", "Other"]
  },
  dateOfBirth: { type: Date, required: true },
  contactNo: { type: String, required: true },
});

const teamSchema = mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String, required: true },
    managerStatus: {
      type: String,
      enum: ["none", "approved", "rejected"],
      default: "none",
    },
    directorStatus: {
      type: String,
      enum: ["none", "approved", "rejected"],
      default: "none",
    },
    order: { type: Number, default: 0 },
    members: [memberSchema],
  },
  { timestamps: true }
);

const Team = mongoose.model("Team", teamSchema);
export default Team;