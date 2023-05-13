import type { NextApiRequest, NextApiResponse } from "next";

type SongsType = {
    songs: string[];
    images: string[];
}

interface SpotifyTrack {
    name: string;
    artists: {
        name: string;
    }[];
}

async function getSongNamesFromPlaylist(playlistLink: string): Promise<string[][]> {
    let songList: string[][] = [];
    const playlistId = playlistLink.split('/').pop();
    console.log(process.env.SPOTIFY_ACCESS_TOKEN)
    const response = await fetch(`https://api.spotify.com/v1/playlists/${playlistId}/tracks`, {
        headers: {
            Authorization: `Bearer ${process.env.SPOTIFY_ACCESS_TOKEN}`,
            'Content-Type': 'application/json',
        },
    });

    const data = await response.json();

    for(let i = 0; i < Object.keys(data.tracks.items).length; i++)
    {
        songList.push([data.tracks.items[i].track.name, data.tracks.items[i].track.album.images[0].url]);
    }
    //console.log(data.tracks.items)
    return songList;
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
