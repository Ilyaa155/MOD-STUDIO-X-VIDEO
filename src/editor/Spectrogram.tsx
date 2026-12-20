import React from 'react';
type Props={frames:number[][]};
/** Locally generated short-time spectrum display. Values are normalized 0..1. */
export default function Spectrogram({frames}:Props){if(!frames.length)return <div className="spectrogramEmpty">Спектрограмма появится после анализа аудиоклипа.</div>;const bins=Math.max(1,...frames.map(frame=>frame.length));return <div className="spectrogram" role="img" aria-label="Спектрограмма аудиоклипа">{Array.from({length:bins},(_,row)=>frames.map((frame,column)=>{const value=Math.max(0,Math.min(1,frame[bins-row-1]||0));const hue=220-value*190,light=9+value*48;return <i key={column+'-'+row} style={{gridColumn:column+1,gridRow:row+1,backgroundColor:'hsl('+hue+' 88% '+light+'%)',opacity:0.28+value*0.72}}/>;}))}</div>;}
