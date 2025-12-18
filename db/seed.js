import db from "#db/client";
import { faker } from "@faker-js/faker";

import { createPlaylist } from "#db/queries/playlists";
import { createPlaylistTrack } from "#db/queries/playlists_tracks";
import { createTrack } from "#db/queries/tracks";
import { createUser } from "#db/queries/users";

await db.connect();
await seed();
await db.end();
console.log("🌱 Database seeded.");

async function seed() {
  // Create 40-60 random tracks with realistic names and durations
  const tracks = [];
  const trackCount = faker.number.int({ min: 40, max: 60 });

  for (let i = 0; i < trackCount; i++) {
    const track = await createTrack(
      faker.music.songName(),
      faker.number.int({ min: 120000, max: 480000 }) // 2-8 minutes in ms
    );
    tracks.push(track);
  }

  // Create 5-8 users with randomized credentials
  const users = [];
  const userCount = faker.number.int({ min: 5, max: 8 });

  for (let i = 0; i < userCount; i++) {
    const user = await createUser(
      faker.internet.username(),
      faker.internet.password({ length: 12, memorable: false })
    );
    users.push(user);
  }

  // Each user gets 2-4 playlists with 3-8 random tracks
  for (const user of users) {
    const playlistCount = faker.number.int({ min: 2, max: 4 });

    for (let p = 0; p < playlistCount; p++) {
      const playlist = await createPlaylist(
        faker.music.genre() + " Mix",
        faker.lorem.sentences(2),
        user.id
      );

      // Randomly add 3-8 tracks to each playlist
      const tracksPerPlaylist = faker.number.int({ min: 3, max: 8 });
      const selectedTracks = faker.helpers
        .shuffle(tracks)
        .slice(0, tracksPerPlaylist);

      for (const track of selectedTracks) {
        try {
          await createPlaylistTrack(playlist.id, track.id);
        } catch (err) {
          // Skip duplicate associations (unique constraint)
        }
      }
    }
  }
}
