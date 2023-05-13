import type { NextApiRequest, NextApiResponse } from "next";
import fetch from "node-fetch";

type FType = {
    status: string;
    data : string[];
};

async function getFeatures(): Promise<string[]> {
    const response = await fetch('https://api.endlessmedical.com/v1/dx/GetFeatures');
    if (!response.ok) {
        throw new Error(response.statusText);
    }
    const data = await response.json() as FType;
    return data.data;
}

export default async function handler(
    req: NextApiRequest,
    res: NextApiResponse<FType>
) { 
    try {
        const features = await getFeatures();
        res.status(200).json({ "status": "ok", "data": features});
    } catch (error) {
        res.status(400).json({ "status": "ok", "data": ["Failed"] });
    }
}