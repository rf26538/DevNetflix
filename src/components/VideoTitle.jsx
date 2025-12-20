import React from 'react'

const VideoTitle = ({title, overview}) => {
  return (
    <div className="absolute top-0 w-screen aspect-video pt-[20%] px-24 
    text-white bg-linear-to-r from-black z-10">
  <h1 className='text-4xl font-bold'>{title}</h1>
  <p className='py-6 text-lg w-1/3'>{overview}</p>
  <div>
    <button className='bg-white text-black px-10 p-4 text-xl rounded-lg hover:bg-white/80'>
      ▶️ Play
    </button>
    <button className='bg-gray-500/50 text-white px-10 p-4 text-xl rounded-lg mx-2'>
      More Info
    </button>
  </div>
</div>

  )
}

export default VideoTitle 