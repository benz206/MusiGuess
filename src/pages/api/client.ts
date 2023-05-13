import type { NextApiRequest, NextApiResponse } from "next";
import fetch from "node-fetch";

type Data = {
    name: string;
};

type ISType = {
    status: string;
    SessionID: string;
};


async function fetchSessionId(): Promise<string> {
    const response = await fetch('https://api.endlessmedical.com/v1/dx/InitSession');
    if (!response.ok) {
        throw new Error(response.statusText);
    }
    const data = await response.json() as ISType;
    return data.SessionID;
}

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse<ISType>
) {
    try {
        const sessionId = await fetchSessionId();
        console.log(sessionId);
    } catch (error) {
        console.error(error);
    }
    res.status(200).json({ "status": "ok", "SessionID": "whatever" });
}