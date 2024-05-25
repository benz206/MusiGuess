import { Inter } from "next/font/google";
import { useState } from "react";

const inter = Inter({ subsets: ["latin"] });

function PlaylistBox(props: any) {
    return (
        <button className="w-[90%] h-[40px] text-center m-1 bg-blue-400 hover:bg-blue-500 rounded-md text-sm font-normal">
            {props.name}
        </button>
    );
}

function LyricDisplay(props: any) {
    return (
        <div className="w-full h-full p-5 text-sm text-center">
            {props.lyrics.map(function (line: any, i: any) {
                return <p>{line}</p>;
            })}
        </div>
        /*
        <p className="w-full h-full p-5 text-sm text-center">
            {props.lyrics}
        </p>*/
    );
}

var time: number = 0;

async function startTimer() {
    function increment() {
        time += 1;
    }
    setInterval(increment, 1000);
}
startTimer();

var songs: any = [];
var originalSongs: any = [];
var playBuffer = false;
var startTime = 0;
var currentSong = 0;

export default function Home() {
    const [score, setScore] = useState(0);
    const [playing, start] = useState(false);
    const [roundNumber, changeRound] = useState(0);
    const [hintCount, addHint] = useState(0);
    const [lyrics, setLyrics] = useState([""]);
    const [status, changeStatus] = useState("Submit");
    //const [playlist, setPlaylist] = useState('');

    async function getLyrics(songName: string) {
        const newLyrics = await (
            await fetch("/api/getLyrics?song=" + songName)
        ).json();

        console.log(newLyrics);
        return newLyrics.scrambled;
    }

    async function startPlaying() {
        if (playBuffer) {
            return;
        }
        playBuffer = true;
        let response = await (
            await fetch(
                "/api/getPlaylist?playlist=" +
                    (
                        document.getElementById(
                            "customplaylist"
                        ) as HTMLInputElement
                    ).value
            )
        ).json();

        //add prevent same song
        console.log(response.songs);
        for (var i = 0; i < response.songs.length; i++) {
            let songName = response.songs[i][0];
            songName = songName.replace(" (Taylor's Version)", "");
            songName = songName.replace(" (From The Vault)", "");

            originalSongs.push(songName);
            songs.push(songName);
        }
        songs.sort(() => Math.random() - 0.5);

        console.log(songs);
        setLyrics(await getLyrics(songs[currentSong]));
        startTime = time;

        start(true);
    }

    async function submitSong() {
        if (status == "Finished!") {
            return;
        }

        currentSong += 1;

        let guess = (document.getElementById("songsubmit") as HTMLInputElement)
            .value;

        if (guess.toLowerCase() === songs[currentSong - 1].toLowerCase()) {
            changeStatus("Correct!");

            let timeDiff = time - startTime;

            setScore(score + Math.max(1000 - timeDiff * 15, 0));
        } else {
            changeStatus("Incorrect!");
        }

        if (currentSong > 5) {
            changeStatus("Finished!");
            return;
        }

        (document.getElementById("songsubmit") as HTMLInputElement).value = "";

        setLyrics([""]);

        setTimeout(() => changeStatus("Submit"), 2000);

        setLyrics(await getLyrics(songs[currentSong]));

        startTime = time;
    }

    async function hintPressed(props: any) {
        if (hintCount == 0) {
        } else if (hintCount == 1) {
        } else if (hintCount == 2) {
        } else {
        }
        addHint(hintCount + 1);
        //
    }

    return (
        <main className="flex text-black">
            <section className="top-0 left-0 w-[25%] bg-sky-200 h-f flex-grow flex flex-col items-center">
                <h1 className="mt-3 font-mono text-4xl text-center line-clamp-1">
                    Score: {score}
                </h1>

                <h2 className="mt-4 mb-1 top-[22%] absolute font-semibold text-xl">
                    Song List
                </h2>
                <div className="w-[20%] h-[45%] top-[30%] bg-gray-200 overflow-auto absolute rounded-md">
                    <div className="w-full h-[500px] flex flex-col items-center my-2">
                        {originalSongs.map(function (song: any, i: any) {
                            return <PlaylistBox name={originalSongs[i]} />;
                        })}
                    </div>
                </div>

                {!playing && (
                    <input
                        id="customplaylist"
                        placeholder="Enter Custom Playlist url"
                        type="text"
                        className="top-[85%] absolute w-[20%] h-[4%] text-center bg-white rounded-md"
                    />
                )}

                {!playing && (
                    <button
                        id="startbutton"
                        className="top-[90%] absolute w-[15%] h-[5%] bg-green-500 hover:bg-green-700 rounded-md font-semibold"
                        onClick={startPlaying}
                    >
                        Start
                    </button>
                )}
            </section>
            <section className="top-0 left-0 w-[75%] bg-[#E9EAEC] flex-grow flex flex-col items-center">
                <h1 className="text-center font-mono h-[60px]">Lyrics</h1>

                <input
                    id="songsubmit"
                    placeholder="Enter Song"
                    type="text"
                    className="top-[88%] w-[25%] h-[30px] m-2 text-center bg-white rounded-md text-black"
                />
                <button
                    id="submitbutton"
                    className="top-[95%] m-2 w-[30%] h-[50px] bg-blue-300 hover:bg-blue-400 rounded-md font-bold"
                    onClick={submitSong}
                >
                    {status}
                </button>

                <LyricDisplay lyrics={lyrics} />

                <div className="grow w-[100vh] h-[100vh]"></div>
            </section>
        </main>
    );
}
