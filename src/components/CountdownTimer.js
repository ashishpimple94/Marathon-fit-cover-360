import React, { useState, useEffect } from 'react';

const CountdownTimer = ({ targetDate }) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = +new Date(targetDate) - +new Date();

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  const TimeBox = ({ value, label }) => (
    <div className="group relative flex flex-col items-center justify-center bg-gradient-to-br from-white/15 to-white/5 backdrop-blur-lg border-2 border-white/30 p-4 sm:p-5 md:p-6 lg:p-8 min-w-[70px] sm:min-w-[80px] md:min-w-[90px] lg:min-w-[110px] xl:min-w-[130px] shadow-2xl transition-all duration-300 hover:scale-105 hover:border-white/50 hover:bg-white/20">
      <div className="absolute inset-0 bg-gradient-to-br from-primary-400/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      <div className="relative z-10 text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black text-white mb-2 md:mb-3 drop-shadow-2xl tracking-tight">
        {String(value).padStart(2, '0')}
      </div>
      <div className="relative z-10 text-[10px] sm:text-xs md:text-sm font-bold text-white uppercase tracking-[0.15em] md:tracking-[0.2em]">
        {label}
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-primary-400/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
    </div>
  );

  return (
    <div className="flex flex-wrap justify-center gap-2 sm:gap-3 md:gap-4 lg:gap-6 animate-scale-in px-2">
      <TimeBox value={timeLeft.days} label="Days" />
      <TimeBox value={timeLeft.hours} label="HRS" />
      <TimeBox value={timeLeft.minutes} label="MINS" />
      <TimeBox value={timeLeft.seconds} label="SECS" />
    </div>
  );
};

export default CountdownTimer;

