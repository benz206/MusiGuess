import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export default function Home() {
    return (
    <>
        <main className='flex '>
            <section className='top-0 left-0 w-1/2 bg-blue-300 h-[100vh] flex-grow'>
                <h1 className=''>hi</h1>
            </section>
            <section className='top-0 left-0 w-1/2 bg-white h-[100vh] flex-grow'>
                <h1 className=''>hi</h1>
            </section>
        </main>
    </>
    );
}
