import React from 'react';
import { GAME_STATE_PLAYING } from './Constants';

const Footer = ({ onNewGameClick, onSuggestCLick, gameState }) => {
  const renderButtons = () => {
    if (gameState === GAME_STATE_PLAYING) {
      return <button onClick={onSuggestCLick}>Suggest</button>;
    }
    return <button onClick={onNewGameClick}>New Game</button>;
  };

  return <div className='new panel1'>{renderButtons()}</div>;
};

export default Footer;
