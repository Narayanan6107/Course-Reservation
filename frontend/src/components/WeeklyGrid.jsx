import React, { useMemo } from 'react';

const DAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
const COLORS = [
  'bg-blue-100 dark:bg-blue-900/40 border-blue-200 dark:border-blue-800 text-blue-800 dark:text-blue-200',
  'bg-purple-100 dark:bg-purple-900/40 border-purple-200 dark:border-purple-800 text-purple-800 dark:text-purple-200',
  'bg-rose-100 dark:bg-rose-900/40 border-rose-200 dark:border-rose-800 text-rose-800 dark:text-rose-200',
  'bg-emerald-100 dark:bg-emerald-900/40 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200',
  'bg-amber-100 dark:bg-amber-900/40 border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-200',
];

export default function WeeklyGrid({ courses }) {
  const { earliestHour, latestHour, blocks } = useMemo(() => {
    let eHour = 8;
    let lHour = 18;
    const blocks = [];

    if (!courses || courses.length === 0) return { earliestHour: eHour, latestHour: lHour, blocks };

    courses.forEach((course, index) => {
      course.schedule?.forEach(sched => {
        if (!DAYS.includes(sched.day)) return;

        const startParts = sched.startTime.split(':');
        const endParts = sched.endTime.split(':');
        
        const startH = parseInt(startParts[0], 10);
        const startM = parseInt(startParts[1] || '0', 10);
        const endH = parseInt(endParts[0], 10);
        const endM = parseInt(endParts[1] || '0', 10);

        if (startH < eHour) eHour = startH;
        if (endH >= lHour) lHour = endH + (endM > 0 ? 1 : 0);

        const startDecimal = startH + (startM / 60);
        const endDecimal = endH + (endM / 60);

        blocks.push({
          title: course.title,
          id: course._id || course.title,
          day: sched.day,
          startDecimal,
          endDecimal,
          duration: endDecimal - startDecimal,
          colorClass: COLORS[index % COLORS.length]
        });
      });
    });

    eHour = Math.max(0, eHour - 1); // add buffer
    lHour = Math.min(24, lHour + 1); // add buffer

    return { earliestHour: eHour, latestHour: lHour, blocks };
  }, [courses]);

  const totalHours = latestHour - earliestHour;
  const hoursArray = Array.from({ length: totalHours }, (_, i) => earliestHour + i);

  return (
    <div className="w-full overflow-x-auto bg-white/60 dark:bg-neutral-900/60 backdrop-blur-md rounded-3xl border border-white/40 dark:border-neutral-700/50 shadow-sm p-6 relative">
      <div className="min-w-[700px]">
        {/* Header (Days) */}
        <div className="flex border-b border-gray-200 dark:border-neutral-700 ml-16">
          {DAYS.map(day => (
            <div key={day} className="flex-1 text-center py-3 font-bold text-gray-700 dark:text-gray-300">
              {day}
            </div>
          ))}
        </div>

        {/* Grid Body */}
        <div className="relative mt-2" style={{ height: `${totalHours * 60}px` }}>
          {/* Time Labels & Horizontal Grid Lines */}
          {hoursArray.map((hour, i) => (
            <div key={hour} className="absolute w-full flex" style={{ top: `${i * 60}px`, height: '60px' }}>
              <div className="w-16 text-right pr-4 text-xs font-semibold text-gray-500 dark:text-gray-500 -mt-2">
                {hour === 12 ? '12 PM' : hour > 12 ? `${hour - 12} PM` : `${hour} AM`}
              </div>
              <div className="flex-1 border-t border-gray-100 dark:border-neutral-800"></div>
            </div>
          ))}

          {/* Vertical Separators */}
          <div className="absolute inset-0 ml-16 flex pointer-events-none">
            {DAYS.map((_, i) => (
              <div key={i} className="flex-1 border-l border-gray-100 dark:border-neutral-800"></div>
            ))}
          </div>

          {/* Blocks */}
          <div className="absolute inset-0 ml-16 flex">
            {DAYS.map((day, dayIndex) => {
              const dayBlocks = blocks.filter(b => b.day === day);
              return (
                <div key={day} className="flex-1 relative">
                  {dayBlocks.map((block, i) => {
                    const topPos = (block.startDecimal - earliestHour) * 60;
                    const height = block.duration * 60;
                    return (
                      <div 
                        key={`${block.id}-${i}`}
                        className={`absolute w-[90%] left-[5%] rounded-xl shadow-sm border p-3 flex flex-col justify-start overflow-hidden hover:-translate-y-1 hover:shadow-md transition-all cursor-default ${block.colorClass}`}
                        style={{ top: `${topPos}px`, height: `${height}px` }}
                      >
                        <h4 className="font-bold text-sm leading-tight line-clamp-2">{block.title}</h4>
                        {block.duration >= 1 && (
                          <p className="text-xs opacity-80 mt-1 font-semibold block">
                            {formatDecimalToTime(block.startDecimal)} - {formatDecimalToTime(block.endDecimal)}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

function formatDecimalToTime(decimal) {
  const h = Math.floor(decimal);
  const m = Math.round((decimal - h) * 60);
  const suffix = h >= 12 ? 'PM' : 'AM';
  const displayH = h > 12 ? h - 12 : (h === 0 ? 12 : h);
  const displayM = m.toString().padStart(2, '0');
  return `${displayH}:${displayM} ${suffix}`;
}
