import React from 'react';

const Card = ({ children }: { children: React.ReactNode }) => {
    const customStyle = {
        // border: '2px solid gray',
        height: '100px',
        minWidth: '500px',
        margin: '10px',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        boxShadow: '0px 4px 8px 0px rgba(0,0,0,0.2)',
    };
    return <div style={customStyle}>{children}</div>;
};

export default Card;
