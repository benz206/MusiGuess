import { Inter } from "next/font/google";
import { useState } from 'react';

const inter = Inter({ subsets: ["latin"] });

function PlaylistBox(props:any) {
    return (
        <button className="w-[90%] h-[40px] text-center m-1 bg-gray-400 hover:bg-gray-500 rounded-md text-xl font-normal" onClick={() => props.setScore(props.score + 1)}>
            {props.name}
        </button>
    )
}

function LyricDisplay(props: any) {
    return (
        <p className="h-full text-center text-sm p-5 w-full">
            {props.lyrics}
        </p>
    )
}

var time : number = 0

async function startTimer() {
    function increment(){
        time += 1
    }
    setInterval(increment, 1000)
}
startTimer()

var songs : any = []
var playBuffer = false
var startTime = 0

export default function Home() {
    const [score, setScore] = useState(0);
    const [playing, start] = useState(false);
    const [roundNumber, changeRound] = useState(0);
    const [hintCount, addHint] = useState(0);
    const [lyrics, setLyrics] = useState('');
    const [currentSong, changeSong] = useState(0)
    const [status, changeStatus] = useState("Submit")
    //const [playlist, setPlaylist] = useState('');

    async function getLyrics(songName : string) {
        const newLyrics = await (await fetch('/api/getLyrics?song=' + songName)).json()

        return newLyrics.scrambled
    }

    async function startPlaying() {
        if (playBuffer) {
            return;
        }
        playBuffer = true;
        console.log((document.getElementById('customplaylist') as HTMLInputElement).value)
        let response = await (await fetch('/api/getPlaylist?playlist='+(document.getElementById('customplaylist') as HTMLInputElement).value)).json()

        
        //add prevent same song
        console.log(response.songs)
        for(var i=0;i<5;i++){
            songs.push(response.songs[Math.floor(Math.random() * (response.songs.length))][0])
        }
        songs.sort(() => Math.random() - 0.5)

        console.log(songs[0])
        setLyrics(await getLyrics(songs[0]))
        startTime = time

        start(true);
    }

    async function submitSong() {
        let guess = (document.getElementById('songsubmit') as HTMLInputElement).value
        
        if (guess === songs[currentSong]) {
            changeStatus("Correct!")

            let timeDiff = time-startTime

            setScore(score + Math.max(1000 - timeDiff * 15,0))
        }
        else {
            changeStatus("Incorrect!")
        }

        (document.getElementById('songsubmit') as HTMLInputElement).value = ''
        changeSong(currentSong + 1)
        setLyrics('')

        setTimeout(() => changeStatus("Submit"), 2000)

        setLyrics(await getLyrics(songs[currentSong]))

        startTime = time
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
        <main className='flex text-black'>
            <section className='top-0 left-0 w-[25%] bg-[#90ADC6] h-[100vh] flex-grow flex flex-col items-center'>
                <h1 className='mt-3 text-center font-mono text-4xl line-clamp-1'>Choose Playlist</h1>
                <h1 className='mt-4 mb-1 top-[16%] absolute font-semibold text-xl text-center'>Score: {score}</h1>

                <h2 className='mt-4 mb-1 top-[22%] absolute font-semibold text-xl'>Song List</h2>
                <div className="w-[15%] h-[40%] top-[30%] bg-gray-200 overflow-auto absolute rounded-md">
                    <div className='w-full h-[500px] flex flex-col items-center my-2'>
                        <PlaylistBox name = "Playlist 1" score={score} setScore={setScore}/>
                        <PlaylistBox name = "Playlist 2" score={score} setScore={setScore}/>
                    </div>
                </div>

                {!playing && <input id='customplaylist' placeholder='Enter Custom Playlist url' type='text'
                    className='top-[85%] absolute w-[20%] h-[4%] text-center bg-white rounded-md' />}

                {!playing && <button id='startbutton' className='top-[90%] absolute w-[15%] h-[5%] bg-green-500 hover:bg-green-700 rounded-md font-semibold' 
                onClick={startPlaying}>
                    Start</button>}
                {playing && <button id='hintbutton' className='top-[96%] absolute w-[10%] h-[4%] bg-red-500 hover:bg-red-700 rounded-md font-semibold'
                onClick = {hintPressed}>
                    Hint</button>}
            </section>
            <section className='top-0 left-0 w-[75%] bg-[#E9EAEC] flex-grow flex flex-col items-center' >
                <h1 className='text-center font-mono h-[60px]'>Lyrics</h1>
                <LyricDisplay lyrics={lyrics}/>

                <input id='songsubmit' placeholder='Enter Song' type='text'
                    className='top-[88%] absolute w-[20%] h-[4%] text-center bg-white rounded-md text-black'/>
                <button id='submitbutton' className='top-[95%] absolute w-[25%] h-[5%] bg-blue-300 hover:bg-blue-400 rounded-md font-bold' onClick={submitSong} >{status}</button>
            </section>
        </main>
    );
}
