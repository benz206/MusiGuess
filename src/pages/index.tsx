import { Inter } from "next/font/google";
import { useState } from "react";



const inter = Inter({ subsets: ["latin"] });

function DropdownButton(props:any) {
    return (
        <button className=' text-left block py-2 px-2'>
            {props.title}
        </button>
    )
}

function Dropdown(props:any) {
    return (
        <div className='group w-1/2 flex flex-col items-center'>
            <input id='search' placeholder='Search Artists' type='text' className=' w-full h-10 text-center bg-white'/>
            <div className='w-full bg-gray-300 block'>
                <DropdownButton title = "test1"/>
                <DropdownButton title = "test2"/>
                <DropdownButton title = "test3"/>
            </div>
        </div>
    )
}

function LyricDisplay(props:any) {
    return (
        <p className="bg-red-200 h-[100vh] text-center text-lg">
            {props.lyrics}
        </p>
    )
}


export default function Home() {

    return (
    <>
        <main className='flex '>
            <section className='top-0 left-0 w-[25%] bg-blue-300 h-[100vh] flex-grow flex flex-col items-center'>
                <h1 className='text-center font-mono'>Artist</h1>

                <Dropdown/>
            </section>
            <section className='top-0 left-0 w-[75%] bg-white h-[100vh] flex-grow'>
                <h1 className='text-center font-mono'>Lyrics</h1>
                <LyricDisplay lyrics = "lyrics lyrics lyrics lyrics lyrics lyrics lyrics lyrics lyrics lyrics"/>
            </section>
        </main>
    </>
    );
}
