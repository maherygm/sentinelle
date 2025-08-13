import React from "react";

import { Tilt } from 'react-tilt'

const defaultOptions = {
	reverse:        false,  // reverse the tilt direction
	max:            35,     // max tilt rotation (degrees)
	perspective:    1000,   // Transform perspective, the lower the more extreme the tilt gets.
	scale:          1.1,    // 2 = 200%, 1.5 = 150%, etc..
	speed:          1000,   // Speed of the enter/exit transition
	transition:     true,   // Set a transition on enter/exit.
	axis:           null,   // What axis should be disabled. Can be X or Y.
	reset:          true,    // If the tilt effect has to be reset on exit.
	easing:         "cubic-bezier(.03,.98,.52,.99)",    // Easing on enter/exit.
}

const CardProblem = ({ number, title, description, bg }) => {
  return (
    <Tilt options={defaultOptions}>
        <div className={`bg-white problem w-[400px] hover:translate-y-9 hover:scale-110 hover:rotate-2 transition-transform ${bg} overflow-hidden bg-opacity-45 backdrop-blur-xl shadow-lg rounded-2xl  w-72 border border-gray-200`}>
            <div className="p-4 bg-black bg-opacity-25 h-full">
        <div className="text-[50px] font-bold bg-gradient-to-r from-red-500 to-blue-700   text-transparent bg-clip-text">{number}</div>
        <h2 className="text-xl text-white bg-clip-text font-semibold mt-2">{title}</h2>
        <p className="text-[14px] text-white mt-1">{description}</p>
        </div>
        </div>
    </Tilt>

  );
};

export default CardProblem;