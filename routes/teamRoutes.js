import express from "express";
import {
  getTeams,
  getTeamById,
  createTeam,
  updateTeam,
  deleteTeam,
  bulkDelete,
  updateOrder,
  updateStatus,
} from "../controllers/teamControllers.js";

const router = express.Router();

router.route("/").get(getTeams).post(createTeam).delete(bulkDelete);
router.route("/order").put(updateOrder);
router.route("/:id/status").put(updateStatus);
router.route("/:id").get(getTeamById).put(updateTeam).delete(deleteTeam);

export default router;
