import React from 'react';
import '../Game.css';

const GameCircle = ({ id, children, className, oncircleClicked }) => {
  return (
    <div
      className={`gameCircle ${className}`}
      onClick={() => oncircleClicked(id)}
    >
      {children}
    </div>
  );
};

export default GameCircle;
