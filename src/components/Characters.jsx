import React from "react";
import CharatersCard from "./CharatersCard";
import CharacterTile from "./CharactersTile";
function Characters() {
  const firstRow = [
    { id: 2, name: "Zoro", video: "videos/info-2.webm" },
    { id: 3, name: "Nami", video: "videos/info-3.webm" },
    { id: 4, name: "Ussop", video: "videos/info-4.webm" },
    { id: 5, name: "Sanji", video: "videos/info-5.webm" },
  ];

  const secondRow = [
    { id: 6, name: "Chopper", video: "videos/info-6.webm" },
    { id: 7, name: "Robin", video: "videos/info-7.webm" },
    { id: 8, name: "Franky", video: "videos/info-8.webm" },
    { id: 9, name: "Brook", video: "videos/info-9.webm" },
  ];

  return (
    <div
      id="characters"
      className="min-h-screen w-screen overflow-hidden bg-black pb-24 px-4 sm:px-8 lg:px-12 xl:px-20"
    >
      <div className="relative w-full pt-20 sm:pt-28 lg:pt-35">
        <div id="title2" className="font-circular-web text-blue-50 space-y-1">
          <p className="font-circular-web text-base sm:text-lg text-blue-50">
            Info the Charaters
          </p>
          <p className="max-w-md font-circular-web text-base sm:text-lg text-blue-50 opacity-50">
            The Legendary Warriors of the Great Sea.
          </p>
          <p className="max-w-md font-circular-web text-sm sm:text-lg text-blue-50 opacity-50">
            Clicked card to read the story of charaters
          </p>
        </div>
      </div>

      <div className="mt-12 sm:mt-16 lg:mt-20">
        <div className="flex flex-col gap-5 sm:gap-7">
          <CharacterTile className="w-full">
            <CharatersCard
              character={{ id: 1, name: "Luffy", video: "videos/info-1.webm" }}
              containerClass="h-[32rem] sm:h-[36rem] lg:h-[25rem]"
            />
          </CharacterTile>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-7">
            {firstRow.map((character) => (
              <CharacterTile key={character.id} className="min-w-0 w-full">
                <CharatersCard
                  character={character}
                  containerClass="h-[24rem] sm:h-[25rem]"
                />
              </CharacterTile>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-7">
            {secondRow.map((character) => (
              <CharacterTile key={character.id} className="min-w-0 w-full">
                <CharatersCard
                  character={character}
                  containerClass="h-[24rem] sm:h-[25rem]"
                />
              </CharacterTile>
            ))}
          </div>

          <CharacterTile className="w-full">
            <CharatersCard
              character={{ id: 10, name: "Jinbe", video: "videos/info-10.webm" }}
              containerClass="h-[32rem] sm:h-[36rem] lg:h-[25rem]"
            />
          </CharacterTile>
        </div>
      </div>
    </div>
  );
}

export default Characters;
