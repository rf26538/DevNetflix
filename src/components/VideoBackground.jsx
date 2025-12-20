/* eslint-disable react-hooks/exhaustive-deps */
import {  useSelector } from 'react-redux';
import useMovieTrailer from '../hooks/useMovieTrailer';
import { useEffect, useRef } from "react";

const VideoBackground = ({ movieId }) => {

  const trailerVideo = useSelector(store => store.movies?.trailerVideo);
  useMovieTrailer(movieId);
  const id = trailerVideo?.key;

  const iframeRef = useRef(null);
  let player = null;

  // Auto-pause when out of view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!player) return;

          if (entry.isIntersecting) {
            player.playVideo();
          } else {
            player.pauseVideo();
          }
        });
      },
      { threshold: 0.3 }
    );

    if (iframeRef.current) observer.observe(iframeRef.current);

    return () => observer.disconnect();
  }, [player]);

  // Load YouTube API + fade-in audio after 2 seconds
  useEffect(() => {
    const loadYT = () => {
      player = new window.YT.Player("yt-bg-player", {
        events: {
          onReady: (event) => {
            event.target.mute();
            event.target.playVideo();

            // Fade-in volume (after muted autoplay)
            setTimeout(() => {
              let volume = 0;
              const interval = setInterval(() => {
                if (volume < 30) {
                  volume += 3;
                  event.target.setVolume(volume);
                } else {
                  clearInterval(interval);
                }
              }, 200);
            }, 3000);
          },
        },
      });
    };

    // Load script if not already loaded
    if (!window.YT) {
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      window.onYouTubeIframeAPIReady = loadYT;
      document.body.appendChild(tag);
    } else {
      loadYT();
    }
  }, []);

  return (
    <div className="w-screen aspect-video relative overflow-hidden">
      <iframe
        id="yt-bg-player"
        ref={iframeRef}
        className="absolute top-0 left-0 w-screen aspect-video object-cover 
        pointer-events-none scale-[1.25] animate-zoomOut fadeInSlow"
        src={`https://www.youtube.com/embed/${id}?autoplay=1&mute=1&controls=0&modestbranding=1&showinfo=0&rel=0&iv_load_policy=3&loop=1&playlist=${id}`}
        allow="autoplay; encrypted-media"
      ></iframe>
      <div className="absolute inset-0 bg-linear-to-r from-black via-black/40 to-transparent"></div>
      <div className="absolute bottom-0 w-full h-40 bg-linear-to-t from-black"></div>
    </div>
  );
};

export default VideoBackground;
