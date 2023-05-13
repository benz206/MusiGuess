import type { NextApiRequest, NextApiResponse } from "next";

type SongsType = {
    songs: string[];
}

interface SpotifyTrack {
    name: string;
    artists: {
        name: string;
    }[];
}

async function getSongNamesFromPlaylist(playlistLink: string): Promise<string[]> {
    const playlistId = playlistLink.split('/').pop();
    console.log(process.env.SPOTIFY_ACCESS_TOKEN)
    const response = await fetch(`https://api.spotify.com/v1/playlists/${playlistId}/tracks`, {
        headers: {
            Authorization: `Bearer ${process.env.SPOTIFY_ACCESS_TOKEN}`,
            'Content-Type': 'application/json',
        },
    });

    const data = await response.json();
    console.log(data);

    // const songNames = data.items.map((item: { track: SpotifyTrack }) => item.track.name);

    // return songNames;
    return "1";
}

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse<SongsType>
) {
    const playlistURL = req.query.playlist as string;
    let songs = await getSongNamesFromPlaylist(playlistURL);

    try {
        res.status(200).json({ "songs": songs });
    } catch (error) {
        res.status(400).json({ "songs": ["failed"] });
    }
}
