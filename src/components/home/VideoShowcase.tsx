"use client";

import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Play, VolumeX, Volume2, X, Maximize2, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';

const VideoShowcase: React.FC = () => {
  const [activeVideo, setActiveVideo] = useState<number | null>(null);
  const [isMuted, setIsMuted] = useState(true);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  
  // Auto-play the first video when component mounts
  useEffect(() => {
    if (videoRefs.current[0]) {
      videoRefs.current[0].play();
      videoRefs.current[0].muted = true;
    }
  }, []);

  const videos = [
    {
      id: 1,
      title: "Senako Clinic Tour (Most Popular)",
      description: "Walk through our Addis Ababa specialty dental clinic, see our modern equipment and welcoming patient spaces",
      url: "/src/assets/videos/clinic-tour.mp4",
      thumbnail: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=400",
      views: "1.2k",
      featured: true
    },
    {
      id: 2,
      title: "Patient Experience",
      description: "See how we make dental visits comfortable and stress-free for Addis Ababa families",
      url: "https://dyad-media://media/cozy-eagle-drift/.dyad/media/2f006e4d1abcfd9e1483763605b94d6c.mp4",
      thumbnail: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=400",
      views: "890",
      featured: false
    },
    {
      id: 3,
      title: "Advanced Technology",
      description: "Discover the 3D imaging and laser tools we use for precise, pain-free care in Ethiopia",
      url: "https://dyad-media://media/cozy-eagle-drift/.dyad/media/0e39329a2fbc74d30796b8893db9abc2.mp4",
      thumbnail: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=400",
      views: "760",
      featured: false
    }
  ];

  const handlePlay = (index: number) => {
    if (activeVideo === index) {
      setActiveVideo(null);
      videoRefs.current[index]?.pause();
    } else {
      setActiveVideo(index);
      setTimeout(() => videoRefs.current[index]?.play(), 100);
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

  const toggleFullscreen = () => {
    const videoContainer = document.querySelector('.video-modal-container');
    if (!document.fullscreenElement) {
      videoContainer?.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  };

  return (
    <section className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-teal-600 font-bold tracking-wider uppercase text-sm mb-4">Watch Our Clinic in Action</h2>
          <p className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">See Why 15k+ Patients Trust Senako Dental</p>
          <p className="text-slate-600 text-lg">Take a virtual tour of our Addis Ababa clinic, meet our team, and see our advanced technology in action.</p>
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
              {/* Featured Badge */}
              {video.featured && (
                <div className="absolute top-4 left-4 z-20 bg-teal-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                  MOST POPULAR
                </div>
              )}

              {/* Video Thumbnail */}
              <div className="relative aspect-[16/9] rounded-3xl overflow-hidden shadow-lg">
                <img 
                  src={video.thumbnail} 
                  alt={video.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                  <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center group-hover:bg-teal-600 group-hover:text-white transition-all group-hover:scale-110">
                    <Play size={24} className="ml-1 group-hover:animate-pulse" />
                  </div>
                </div>
                {/* View Count */}
                <div className="absolute top-4 right-4 bg-black/60 text-white text-xs font-bold px-2 py-1 rounded-full">
                  {video.views} views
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
                  className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4 video-modal-container"
                  onClick={closeVideo}
                >
                  <div className="relative max-w-4xl w-full">
                    <video
                      ref={el => { videoRefs.current[index] = el; }}
                      src={video.url}
                      className="w-full rounded-2xl"
                      muted={isMuted}
                      loop
                      preload="metadata"
                      onClick={(e) => e.stopPropagation()}
                    />
                    
                    {/* Video Controls */}
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                      <div className="flex items-center gap-4">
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
                            toggleFullscreen();
                          }}
                          className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
                        >
                          <Maximize2 size={20} />
                        </button>
                      </div>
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

                    {/* Book Now CTA inside modal */}
                    <div className="absolute top-4 right-4">
                      <Button asChild className="bg-teal-600 hover:bg-teal-700 text-white rounded-full">
                        <Link to="/booking" onClick={(e) => e.stopPropagation()}>
                          <Calendar size={18} className="mr-2" />
                          Book Appointment
                        </Link>
                      </Button>
                    </div>
                  </div>
                </motion.div>
              )}
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-12 space-y-4">
          <p className="text-slate-600 text-sm">
            Our featured video plays automatically (muted) when you scroll to this section. Click any video to play with sound.
          </p>
          <Button asChild variant="outline" className="rounded-full border-teal-200 text-teal-600 hover:bg-teal-50">
            <Link to="/booking" className="flex items-center gap-2">
              <Calendar size={18} />
              Book Your Visit Today
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default VideoShowcase;