import React from 'react'
import Title from './Title'
import { teamData } from '../assets/assets'

const Teams = () => {
  return (
    <div id='team-work' className="flex flex-col items-center">
      <Title
        title="Meet the team"
        desc="A passionate team of digital experts dedicated to your brands success."
      />

      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5">
        {teamData.map((team, index) => (
          <div
            key={index}
            className="flex max-sm:flex-col items-center gap-5 p-4 rounded-xl border border-gray-100 dark:border-gray-700 bg-white dark:bg-gray-900 duration-400"
          >
            <img src={team.image} className="w-12 h-12 rounded-full" alt="" />
            <div>
                <h3>{team.name}</h3>
                <p>{team.name}</p>
                
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Teams
