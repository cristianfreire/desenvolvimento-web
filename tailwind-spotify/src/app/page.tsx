import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Sidebar } from './components/sidebar';
import { Footer } from './components/footer';
import Image from 'next/image';
import { Play } from 'lucide-react'


export default function Home() {
  return (
    <div className="h-screen flex flex-col">
      <div className="flex flex-1">
        <Sidebar/>
        <main className="flex-1 p-6">
          <div className='flex items-center gap-4'>
            <button className='rounded-full bg-black/40 p-1' >
              <ChevronLeft></ChevronLeft>
            </button>
            <button className='rounded-full bg-black/40 p-1' >
              <ChevronRight></ChevronRight>
            </button>
          </div>

          <h1 className='font-semibold text-3xl mt-10'>Good Afternoon</h1>

          <div className='grid grid-cols-3 gap-4  mt-4'>
            <a href='#' className='bg-white/5 group rounded flex items-center gap-4 overflow-hidden hover:bg-white/10 transition-colors'>
              <Image src="/album.jpeg" alt="Capa Starboy" width={104} height={104} />
              <strong>STARBOY</strong>
              <button className='p-2 rounded-full bg-green-500 text-black ml-auto mr-8 invisible group-hover:visible'>
                <Play fill='bg-black' />
              </button>
            </a>
            <a href='#' className='bg-white/5 group rounded flex items-center gap-4 overflow-hidden hover:bg-white/10 transition-colors'>
              <Image src="/album.jpeg" alt="Capa Starboy" width={104} height={104} />
              <strong>STARBOY</strong>
              <button className='p-2 rounded-full bg-green-500 text-black ml-auto mr-8 invisible group-hover:visible'>
                <Play fill='bg-black' />
              </button>
            </a>
            <a href='#' className='bg-white/5 group rounded flex items-center gap-4 overflow-hidden hover:bg-white/10 transition-colors'>
              <Image src="/album.jpeg" alt="Capa Starboy" width={104} height={104} />
              <strong>STARBOY</strong>
              <button className='p-2 rounded-full bg-green-500 text-black ml-auto mr-8 invisible group-hover:visible'>
                <Play fill='bg-black' />
              </button>
            </a>
            <a href='#' className='bg-white/5 group rounded flex items-center gap-4 overflow-hidden hover:bg-white/10 transition-colors'>
              <Image src="/album.jpeg" alt="Capa Starboy" width={104} height={104} />
              <strong>STARBOY</strong>
              <button className='p-2 rounded-full bg-green-500 text-black ml-auto mr-8 invisible group-hover:visible'>
                <Play fill='bg-black' />
              </button>
            </a>
            <a href='#' className='bg-white/5 group rounded flex items-center gap-4 overflow-hidden hover:bg-white/10 transition-colors'>
              <Image src="/album.jpeg" alt="Capa Starboy" width={104} height={104} />
              <strong>STARBOY</strong>
              <button className='p-2 rounded-full bg-green-500 text-black ml-auto mr-8 invisible group-hover:visible'>
                <Play fill='bg-black' />
              </button>
            </a>
            <a href='#' className='bg-white/5 group rounded flex items-center gap-4 overflow-hidden hover:bg-white/10 transition-colors'>
              <Image src="/album.jpeg" alt="Capa Starboy" width={104} height={104} />
              <strong>STARBOY</strong>
              <button className='p-2 rounded-full bg-green-500 text-black ml-auto mr-8 invisible group-hover:visible'>
                <Play fill='bg-black' />
              </button>
            </a>

          </div>

          <h2 className='font-semibold text-2xl mt-10'>Made for Cristian Freire Passos</h2>

          <div className='grid grid-cols-8 gap-4 mt-4'>
            <a href='#' className='bg-white/5 flex flex-col gap-2 p-3 rounded-md hover:bg-white/10'>
              <Image src="/album.jpeg" className='w-full' alt="Capa Starboy" width={120} height={120} />
              <strong className='font-semibold'>STARBOY</strong>
              <span className='text-sm text-zinc-400'>The Weeknd</span>
            </a>
            <a href='#' className='bg-white/5 flex flex-col gap-2 p-3 rounded-md hover:bg-white/10'>
              <Image src="/album.jpeg" className='w-full' alt="Capa Starboy" width={120} height={120} />
              <strong className='font-semibold'>STARBOY</strong>
              <span className='text-sm text-zinc-400'>The Weeknd</span>
            </a>
            <a href='#' className='bg-white/5 flex flex-col gap-2 p-3 rounded-md hover:bg-white/10'>
              <Image src="/album.jpeg" className='w-full' alt="Capa Starboy" width={120} height={120} />
              <strong className='font-semibold'>STARBOY</strong>
              <span className='text-sm text-zinc-400'>The Weeknd</span>
            </a>
            <a href='#' className='bg-white/5 flex flex-col gap-2 p-3 rounded-md hover:bg-white/10'>
              <Image src="/album.jpeg" className='w-full' alt="Capa Starboy" width={120} height={120} />
              <strong className='font-semibold'>STARBOY</strong>
              <span className='text-sm text-zinc-400'>The Weeknd</span>
            </a>
            <a href='#' className='bg-white/5 flex flex-col gap-2 p-3 rounded-md hover:bg-white/10'>
              <Image src="/album.jpeg" className='w-full' alt="Capa Starboy" width={120} height={120} />
              <strong className='font-semibold'>STARBOY</strong>
              <span className='text-sm text-zinc-400'>The Weeknd</span>
            </a>
          </div>

        </main>
      </div>

      <Footer/>
      
    </div>
  );
}
