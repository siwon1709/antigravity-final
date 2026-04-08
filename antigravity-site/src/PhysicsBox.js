import React from 'react';

const PhysicsBox = ({ label, color }) => {
  const style = {
    backgroundColor: color,
    padding: '10px 20px',
    border: '1px solid #000',
    display: 'inline-block',
    cursor: 'pointer',
    position: 'absolute'
  };

  return <div style={style}>{label}</div>;
};

export default PhysicsBox;