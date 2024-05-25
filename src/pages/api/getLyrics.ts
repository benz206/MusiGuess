import type { NextApiRequest, NextApiResponse } from "next";
import { getLyrics } from "@fantox01/lyrics-scraper";

type LyricsType = {
    lyrics: string[];
    scrambled: string[];
};

async function getSongLyrics(song: string): Promise<string> {
    const lyrics = await getLyrics(song);
    return lyrics;
}

function shuffle(arr: string[]): string[] {
    arr.sort(() => Math.random() - 0.5);
    return arr;
}

function scrambleLyrics(lyrics: string[], hardMode: boolean): string[] {
    for (let i = 0; i < lyrics.length; i++) {
        let strArr = lyrics[i].split(" ");
        strArr = shuffle(strArr);
        let str: string = "";
        for (let word of strArr) {
            str += word + " ";
        }
        lyrics[i] = str.trim();
    }
    return hardMode ? shuffle(lyrics) : lyrics;
}

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse<LyricsType>
) {
    const query = req.query.song as string;

    let response = await getSongLyrics(query);

    let lyrics = response.lyrics.split("\n");

    lyrics.shift();
    lyrics.shift();

    let lyricsCopy = Object.assign([], lyrics);

    let scrambled = scrambleLyrics(lyricsCopy, true);

    try {
        res.status(200).json({ lyrics: lyrics, scrambled: scrambled });
    } catch (error) {
        res.status(400).json({ lyrics: ["failed"], scrambled: ["failed"] });
    }
}
