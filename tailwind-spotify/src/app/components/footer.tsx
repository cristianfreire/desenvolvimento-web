import { Play, Shuffle, SkipForward, Repeat, SkipBackIcon, Mic2, ListCheckIcon, Volume2, LibraryBig, Maximize2, MonitorSpeaker } from 'lucide-react'
import Image from 'next/image';

export function Footer() {
    return (
        <footer className="bg-zinc-800 border-t border-zinc-700 px-6 py-4 flex items-center justify-between" >
            <div className='flex items-center gap-3'>
                <Image src="/album.jpeg" alt="Capa Starboy" width={56} height={56} />
                <div className='flex flex-col'>
                    <strong className='font-normal'>
                        Nothing Without You
                    </strong>
                    <span className='text-xs text-zinc-400'>The Weeknd</span>
                </div>
            </div>

            <div className='flex flex-col items-center gap-2'>
                <div className='flex items-center gap-6'>
                    <Shuffle color='green' className='text-zinc-200'></Shuffle>
                    <SkipBackIcon opacity={100} className='bg-zinc-800'></SkipBackIcon>
                    <button className='p-1 rounded-full bg-white'>
                        <Play fill='bg-black' />
                    </button>
                    <SkipForward className='text-zinc-200'></SkipForward>
                    <Repeat className='text-zinc-200'></Repeat>
                </div>

                <div className='flex items-center gap-2'>
                    <span className='text-xs border-x-zinc-500'>0:31</span>
                    <div className='h-1 rounded-full w-96 bg-zinc-600'>
                        <div className='bg-zinc-200 w-40 h-1 rounded-full'></div>
                    </div>
                    <span className='text-xs border-x-zinc-500'>2:14</span>

                </div>

            </div>


            <div className='flex items-center gap-2'>
                <Mic2 size={20}></Mic2>
                <ListCheckIcon size={20}> </ListCheckIcon>
                <MonitorSpeaker size={20}></MonitorSpeaker>
                <div className='flex items-center gap-2'>
                    <Volume2 size={20}> </Volume2>
                    <div className='h-1 rounded-full w-24 bg-zinc-600'>
                        <div className='bg-zinc-200 w-10 h-1 rounded-full'></div>
                    </div>
                </div>
                <Maximize2 size={20}></Maximize2>
            </div>

        </footer>
    )
}