import React, { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import ChatactersInfo from "../constants/ChatactersInfo";

function Story() {
  const { id } = useParams();
  const character = ChatactersInfo.find((char) => char.id === id);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!character) {
    return (
      <div className="h-screen bg-black flex flex-col items-center justify-center text-white">
        <h1 className="text-2xl">Character Not Found</h1>
        <Link to="/" className="mt-4 text-emerald-500 underline">Back to Home</Link>
      </div>
    );
  }

  return (
    <div className="min-h-dvh bg-black text-white px-4 py-20 sm:px-8 sm:py-24 md:px-12 lg:px-20 lg:py-24">
      <Link to="/" className="text-gray-400 hover:text-white transition-colors mb-6 sm:mb-8 lg:mb-10 inline-block">
        ← Back to Home
      </Link>
      
      <div className="flex flex-col lg:flex-row gap-5 lg:gap-8 xl:gap-17">
        <div className="w-full lg:w-[36%] lg:max-w-[440px] shrink-0 aspect-[4/5] lg:aspect-auto lg:h-[min(460px,55vh)] rounded-3xl overflow-hidden border border-white/20 shadow-2xl shadow-emerald-500/20">
          <video 
            src={character.storyVideo || character.video } 
            autoPlay loop muted 
            playsInline
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative w-full min-h-[360px] sm:min-h-[420px] lg:h-[min(460px,55vh)] rounded-3xl overflow-hidden border border-white/20 shadow-2xl shadow-emerald-500/20">
 
  <video 
    src={character.storyBgVideo} 
    autoPlay 
    loop 
    muted 
    playsInline
    className="absolute inset-0 w-full h-full object-cover object-top"
  />

 
  <div className="relative z-10 flex min-h-[360px] sm:min-h-[420px] lg:h-full flex-col justify-end lg:justify-center w-full p-5 sm:p-8 lg:p-10 bg-gray-900/35 sm:bg-gray-800/20 backdrop-blur-sm sm:backdrop-blur-md">
    <h1 className="absolute top-4 left-5 sm:left-8 text-4xl sm:text-5xl md:text-7xl hero-heading uppercase mb-6 opacity-70 text-emerald-500">
      {character.name}
    </h1>
    
    <p className="text-base sm:text-xl md:text-2xl px-0 sm:px-2 lg:px-0 mt-16 sm:mt-20 leading-relaxed font-general text-white lg:text-black font-light max-w-2xl">
      {character.story}
    </p>

    
  </div>
</div>
        
      </div>
    </div>
  );
}

export default Story;