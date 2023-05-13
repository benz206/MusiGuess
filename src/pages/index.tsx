import { Inter } from "next/font/google";
import { useState } from 'react';

const inter = Inter({ subsets: ["latin"] });

//.name, .playlistLink, .clickFunction 
function PlaylistBox(props:any) {
    return (
        <button className="w-[90%] h-[40px] text-center m-1 bg-gray-400 hover:bg-gray-500 rounded-md text-lg font-normal">
            {props.name}
        </button>
    )
}



function LyricDisplay(props: any) {
    return (
        <p className="h-full text-center text-lg p-5 w-full">
            {props.lyrics}
        </p>
    )
}


export default function Home() {

    const [playing, startPlaying] = useState(false)
    const [currentPlaylist, addPlaylist] = useState('')
    const [songList, addSongList] = useState([])
    const [currentSong, changeSong] = useState(0)

    return (
        <>
            <main className='flex text-black'>
                <section className='top-0 left-0 w-[25%] bg-[#90ADC6] h-[100vh] flex-grow flex flex-col items-center'>
                    <h1 className='mt-3 text-center font-mono text-4xl line-clamp-1'>Choose Playlist</h1>

                    <h2 className='mt-4 mb-1 top-[22%] absolute font-semibold text-xl'>Default Playlists</h2>
                    <div className="w-[15%] h-[40%] top-[30%] bg-gray-200 overflow-auto absolute rounded-md">
                        <div className='w-full h-[500px] flex flex-col items-center my-2'>
                            <PlaylistBox name = "Taylor Swift" link = "https://open.spotify.com/playlist/6WPsSUjkSo0XY68w9mVFLC?si=0d231e32fc884c28"/>
                            <PlaylistBox name = "Playlist 2"/>
                        </div>
                    </div>

                    {!playing && <input id='customplaylist' placeholder='Enter Custom Playlist url' type='text'
                        className='top-[85%] absolute w-[20%] h-[4%] text-center bg-white rounded-md' />}

                    {!playing && <button id='startbutton' className='top-[90%] absolute w-[15%] h-[5%] bg-green-500 hover:bg-green-700 rounded-md font-semibold'
                    >Start</button>}
                    {playing && <button id='hintbutton' className='top-[96%] absolute w-[10%] h-[4%] bg-red-500 hover:bg-red-700 rounded-md font-semibold'
                    >Hint</button>}
                </section>
                <section className='top-0 left-0 w-[75%] bg-[#E9EAEC] flex-grow flex flex-col items-center' >
                    <h1 className='text-center font-mono h-[60px]'>Lyrics</h1>
                    <LyricDisplay lyrics="alsdilkasudklasjd" />

                    <input id='songsubmit' placeholder='Enter Song' type='text'
                        className='top-[88%] absolute w-[20%] h-[4%] text-center bg-white rounded-md text-black' />
                    <button id='submitbutton' className='top-[95%] absolute w-[25%] h-[5%] bg-blue-300 hover:bg-blue-400 rounded-md font-bold'>Submit</button>
                </section>
            </main>
        </>
    );
}
