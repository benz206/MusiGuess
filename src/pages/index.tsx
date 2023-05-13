import { Inter } from "next/font/google";
import { useState } from 'react'

const inter = Inter({ subsets: ["latin"] });

function DropdownButton(props: any) {
    return (
        <button className=' text-left block py-2 px-2'>
            {props.title}
        </button>
    )
}

function Dropdown(props: any) {
    return (
        <div className='group w-1/2 flex flex-col items-center'>
            <input id='search' placeholder='Search Artists' type='text' className=' w-full h-10 text-center bg-white' />
            <div className='w-full bg-gray-300 block'>
                <DropdownButton title="test1" />
                <DropdownButton title="test2" />
                <DropdownButton title="test3" />
            </div>
        </div>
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

    return (
        <>
            <main className='flex text-black'>
                <section className='top-0 left-0 w-[25%] bg-[#90ADC6] h-[100vh] flex-grow flex flex-col items-center'>
                    <h1 className='text-center font-mono'>Artist</h1>

                    <Dropdown />

                    <div className="w-[70%] h-[25%] m-5 bg-gray-200">

                    </div>

                    <input id='customplaylist' placeholder='Enter Custom Playlist url' type='text'
                        className='top-[78%] absolute w-[20%] h-[4%] text-center bg-white rounded-md' />

                    <button id='startbutton' className='top-[85%] absolute w-[15%] h-[5%] bg-green-500 hover:bg-green-700 rounded-md font-semibold'>Start</button>
                    <button id='hintbutton' className='top-[92%] absolute w-[10%] h-[4%] bg-red-500 hover:bg-red-700 rounded-md font-semibold'>Hint</button>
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
