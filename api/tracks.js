import express from "express";
const router = express.Router();
export default router;

import { getPlaylistsByTrackId } from "#db/queries/playlists";
import { getTracks, getTrackById } from "#db/queries/tracks";
import requireUser from "#middleware/requireUser";

// GET /tracks
router.get("/", async (req, res) => {
  const tracks = await getTracks();
  res.send(tracks);
});

router.param("id", async (req, res, next, id) => {
  const track = await getTrackById(id);
  if (!track) return res.status(404).send("Track not found.");
  req.track = track;
  next();
});

// GET /tracks/:id
router.get("/:id", (req, res) => {
  res.send(req.track);
});

// GET /tracks/:id/playlists
router.get("/:id/playlists", requireUser, async (req, res) => {
  const playlists = await getPlaylistsByTrackId(req.track.id);
  res.send(playlists);
});
