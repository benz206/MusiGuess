import type { NextApiRequest, NextApiResponse } from "next";
const { getLyrics } = require('@fantox01/lyrics-scraper');


type LyricsType = {
    lyrics: string;
}


async function getSong(): Promise<string> {
    const query = "Heat Waves";
    const lyrics = await getLyrics(query);

    return lyrics;
};

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse<LyricsType>
) {
    const song = await getSong();
    try {
        res.status(200).json({ "lyrics": song });
    } catch (error) {
        res.status(400).json({ "lyrics": "failed" });
    }
}
