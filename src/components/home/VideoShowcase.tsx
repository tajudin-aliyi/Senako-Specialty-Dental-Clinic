"use client";

import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Play, VolumeX, Volume2, X } from 'lucide-react';

const VideoShowcase = () => {
  const [activeVideo, setActiveVideo] = useState<number | null>(null);
  const [isMuted, setIsMuted] = useState(true);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  const videos = [
    {
      id: 1,
      title: "Clinic Tour",
      description: "Take a virtual tour of our state-of-the-art facility",
      url: "https://dyad-media://media/cozy-eagle-drift/.dyad/media/026d724cb169811634d15a162f6d9e9f.mp4",
      thumbnail: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=400"
    },
    {
      id: 2,
      title: "Patient Experience",
      description: "See how we make dental visits comfortable and stress-free",
      url: "https://dyad-media://media/cozy-eagle-drift/.dyad/media/2f006e4d1abcfd9e1483763605b94d6c.mp4",
      thumbnail: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=400"
    },
    {
      id: 3,
      title: "Technology Showcase",
      description: "Discover the advanced equipment we use for precision care",
      url: "https://dyad-media://media/cozy-eagle-drift/.dyad/media/0e39329a2fbc74d30796b8893db9abc2.mp4",
      thumbnail: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=400"
    }
  ];

  const handlePlay = (index: number) => {
    if (activeVideo === index) {
      setActiveVideo(null);
      videoRefs.current[index]?.pause();
    } else {
      setActiveVideo(index);
      videoRefs.current[index]?.play();
    }
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
    if (activeVideo !== null && videoRefs.current[activeVideo]) {
      videoRefs.current[activeVideo]!.muted = !isMuted;
    }
  };

  const closeVideo = () => {
    if (activeVideo !== null && videoRefs.current[activeVideo]) {
      videoRefs.current[activeVideo]?.pause();
    }
    setActiveVideo(null);
  };

  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-teal-600 font-bold tracking-wider uppercase text-sm mb-4">Experience Our Clinic</h2>
          <p className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">See Senako Dental in Action</p>
          <p className="text-slate-600 text-lg">Get an inside look at our modern facility and see why patients trust us with their smiles.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {videos.map((video, index) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative group cursor-pointer"
              onClick={() => handlePlay(index)}
            >
              {/* Video Thumbnail */}
              <div className="relative aspect-[16/9] rounded-3xl overflow-hidden shadow-lg">
                <img 
                  src={video.thumbnail} 
                  alt={video.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center group-hover:bg-teal-600 group-hover:text-white transition-all">
                    <Play size={24} className="ml-1" />
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                  <h3 className="text-white font-bold text-lg">{video.title}</h3>
                  <p className="text-white/80 text-sm">{video.description}</p>
                </div>
              </div>

              {/* Video Modal */}
              {activeVideo === index && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
                  onClick={closeVideo}
                >
                  <div className="relative max-w-4xl w-full">
                    <video
                      ref={el => { videoRefs.current[index] = el; }}
                      src={video.url}
                      className="w-full rounded-2xl"
                      muted={isMuted}
                      loop
                      onClick={(e) => e.stopPropagation()}
                    />
                    
                    {/* Video Controls */}
                    <div className="absolute bottom-4 left-4 right-4 flex items-center gap-4">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleMute();
                        }}
                        className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
                      >
                        {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          closeVideo();
                        }}
                        className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
                      >
                        <X size={20} />
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-slate-600 text-sm">
            Click on any video to play. All videos are optimized for fast streaming.
          </p>
        </div>
      </div>
    </section>
  );
};

export default VideoShowcase;