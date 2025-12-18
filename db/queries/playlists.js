import db from "#db/client";

// add userId to playlist creation
export async function createPlaylist(name, description, userId) {
  const sql = `
  INSERT INTO playlists
    (name, description, user_id)
  VALUES
    ($1, $2, $3)
  RETURNING *
  `;
  const {
    rows: [playlist],
  } = await db.query(sql, [name, description, userId]);
  return playlist;
}

// get playlists by user id
export async function getPlaylistsByUserId(id) {
  const sql = `
  SELECT *
  FROM playlists
  WHERE user_id = $1
  `;
  const { rows: playlists } = await db.query(sql, [id]);
  return playlists;
}

// get playlist by id
export async function getPlaylistById(id) {
  const sql = `
  SELECT *
  FROM playlists
  WHERE id = $1
  `;
  const {
    rows: [playlist],
  } = await db.query(sql, [id]);
  return playlist;
}

// get playlists by track id
export async function getPlaylistsByTrackId(id) {
  const sql = `
  SELECT playlists.*
  FROM
    playlists
    JOIN playlists_tracks ON playlists.id = playlists_tracks.playlist_id
  WHERE playlists_tracks.track_id = $1
  `;
  const { rows: playlists } = await db.query(sql, [id]);
  return playlists;
}
