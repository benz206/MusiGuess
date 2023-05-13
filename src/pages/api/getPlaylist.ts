import type { NextApiRequest, NextApiResponse } from "next";
const { getLyrics, getThumbnail } = require('@fantox01/lyrics-scraper');


type SongsType = {
    songs: string[];
}

async function getSongNamesFromPlaylist(playlistLink: string): Promise<string[]> {
    // First, extract the playlist ID from the link
    const playlistId = playlistLink.split('/').pop();

    // Next, use the Spotify API to retrieve the playlist data
    const response = await fetch(`https://api.spotify.com/v1/playlists/${playlistId}/tracks`, {
        headers: {
            Authorization: `Bearer ${process.env.SPOTIFY_ACCESS_TOKEN}`,
            'Content-Type': 'application/json',
        },
    });

    const data = await response.json();

    // Extract the song names from the playlist data
    const songNames = data.items.map(item => item.track.name);

    return songNames;
}

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse<SongsType>
) {
    const playlistURL = req.query.song as string;
    let lyrics = await getSongNamesFromPlaylist(playlistURL);

    try {
        res.status(200).json({ "songs": scrambled });
    } catch (error) {
        res.status(400).json({ "songs": ["failed"] });
    }
}
