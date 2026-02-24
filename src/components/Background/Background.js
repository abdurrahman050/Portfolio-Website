import React from 'react';
import './Background.css';

const Background = () => (
  <div className="bg-fx" aria-hidden="true">
    <div className="bg-fx__grid" />
    <div className="bg-fx__orb bg-fx__orb--a" />
    <div className="bg-fx__orb bg-fx__orb--b" />
    <div className="bg-fx__orb bg-fx__orb--c" />
    <div className="bg-fx__orb bg-fx__orb--d" />
  </div>
);

export default Background;
