import Team from "../models/Team.js";

// ✅ Get all teams (with search)
export const getTeams = async (req, res) => {
  try {
    const { search } = req.query;
    let query = {};
    if (search) {
      query = {
        $or: [
          { name: { $regex: search, $options: "i" } },
          { description: { $regex: search, $options: "i" } },
          { "members.name": { $regex: search, $options: "i" } },
        ],
      };
    }

    const teams = await Team.find(query).sort({ order: 1 });
    res.json(teams);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Get team by ID
export const getTeamById = async (req, res) => {
  try {
    const team = await Team.findById(req.params.id);
    if (!team) return res.status(404).json({ message: "Team not found" });
    res.json(team);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Create new team
export const createTeam = async (req, res) => {
  try {
    const { name, description, members } = req.body;
    if (!name || !description)
      return res.status(400).json({ message: "Name and description are required" });
    
    if (!members || members.length === 0)
      return res.status(400).json({ message: "At least one member is required" });

    // Validate all members have required fields
    for (const member of members) {
      if (!member.name || !member.gender || !member.dateOfBirth || !member.contactNo) {
        return res.status(400).json({ message: "All member fields are required" });
      }
    }

    const count = await Team.countDocuments();
    const newTeam = await Team.create({
      name,
      description,
      members,
      order: count + 1,
    });

    res.status(201).json(newTeam);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Update existing team
export const updateTeam = async (req, res) => {
  try {
    const team = await Team.findById(req.params.id);
    if (!team) return res.status(404).json({ message: "Team not found" });

    Object.assign(team, req.body);
    const updated = await team.save();
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Delete single team
export const deleteTeam = async (req, res) => {
  try {
    await Team.findByIdAndDelete(req.params.id);
    res.json({ message: "Team deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Bulk delete
export const bulkDelete = async (req, res) => {
  try {
    const { ids } = req.body;
    await Team.deleteMany({ _id: { $in: ids } });
    res.json({ message: "Selected teams deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Update order (after drag & drop)
export const updateOrder = async (req, res) => {
  try {
    const { order } = req.body; // Changed from orderedTeams to order to match frontend
    for (let i = 0; i < order.length; i++) {
      await Team.findByIdAndUpdate(order[i], { order: i + 1 });
    }
    res.json({ message: "Order updated successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ✅ Update status (managerStatus or directorStatus)
export const updateStatus = async (req, res) => {
  try {
    const { field, value } = req.body; // field is either "managerStatus" or "directorStatus"
    const team = await Team.findById(req.params.id);
    if (!team) return res.status(404).json({ message: "Team not found" });
    
    if (field === "managerStatus") {
      team.managerStatus = value;
    } else if (field === "directorStatus") {
      team.directorStatus = value;
    } else {
      return res.status(400).json({ message: "Invalid status field" });
    }
    
    await team.save();
    res.json({ message: "Team status saved", field, value });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};