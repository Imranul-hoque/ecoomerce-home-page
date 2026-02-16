"use client"

import React, { useEffect, useState } from 'react'

type Props = {
    hours? : number;
}

const CountdownTimer : React.FC<Props> = ({ hours = 8 }) => {

    const [seconds, setSeconds] = useState(hours * 3600);

    useEffect(() => {
        const interval = setInterval(() => {
            setSeconds((s) => s > 0 ? (s - 1) : 0)
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;

  return (
    <span className='text-rose-500 font-bold text-sm tabular-nums'>
        {String(h).padStart(2,"0")}:{String(m).padStart(2,"0")}:{String(s).padStart(2,"0")}
    </span>
  )
}

export default CountdownTimer