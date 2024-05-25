import type { NextApiRequest, NextApiResponse } from "next";

type SongsType = {
    songs: string[][];
};

interface SpotifyTrack {
    name: string;
    artists: {
        name: string;
    }[];
}

// You should use envs for this and not put it directly in the code like we did.
var client_id = "a9bbb42671714f8f8e2665c1670feac1";
var client_secret = "303fe80304ee4da0a416204e60471cdf";

async function getToken() {
    await fetch("https://accounts.spotify.com/api/token", {
        method: "POST",
        body:
            "grant_type=client_credentials&client_id=" +
            client_id +
            "&client_secret=" +
            client_secret,
        headers: {
            "Content-Type": "application/x-www-form-urlencoded",
        },
    })
        .then((r) => r.json())
        .then((r) => {
            console.log(r);
            return r.access_token;
        });
}

async function getSongNamesFromPlaylist(
    playlistLink: string
): Promise<string[][]> {
    let songList: string[][] = [];
    const playlistId = playlistLink.split("/").pop();

    const token = await fetch("https://accounts.spotify.com/api/token", {
        method: "POST",
        body:
            "grant_type=client_credentials&client_id=" +
            client_id +
            "&client_secret=" +
            client_secret,
        headers: {
            "Content-Type": "application/x-www-form-urlencoded",
        },
    })
        .then((r) => r.json())
        .then((r) => {
            return r.access_token;
        });

    const response = await fetch(
        `https://api.spotify.com/v1/playlists/${playlistId}/tracks`,
        {
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json",
            },
        }
    );

    const data = await response.json();

    for (let i = 0; i < Object.keys(data.tracks.items).length; i++) {
        songList.push([
            data.tracks.items[i].track.name,
            data.tracks.items[i].track.album.images[0].url,
        ]);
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
        res.status(200).json({ songs: songs });
    } catch (error) {
        res.status(400).json({ songs: [["failed"]] });
    }
}
