import React, { useRef, useEffect, useState } from 'react';
import data from '../data1';

const Domain = () => {
  const [visibleCards, setVisibleCards] = useState([]);

  const cardRefs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = entry.target.dataset.index;
            setVisibleCards((prev) => [...prev, Number(index)]);
            observer.unobserve(entry.target); // stop observing once visible
          }
        });
      },
      { threshold: 0.2 } // trigger when 20% visible
    );

    cardRefs.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
    <div className="bg-[#f2ebd5] mt-[15vh] flex flex-col my-{20px} justify-center items-center">
    <h1 className='text-6xl font-bold mb-[5vh] pt-[5vh] text-center'>DOMAINS</h1>
    <div className="flex flex-col justify-center items-center space-y-16 w-4/5 mt-9 my-10 overflow-x-hidden">
      {data.map((item, index) => {
        const isReversed = index % 2 === 1;
        const isVisible = visibleCards.includes(index);

        return (
          
          <div
            key={item.id}
            ref={(el) => (cardRefs.current[index] = el)}
            data-index={index}
            className={`flex flex-col justify-center mt-9 md:flex-row relative p-8 max-w-[65vw] mb-[10vh] max-h-[50vh] pt-9 shadow-xl bg-[#ff8c04] rounded-2xl items-center gap-8 ${
              isReversed ? 'md:flex-row-reverse' : ''
            }`}
          >
            {/* Text Section */}
            <div
              className={`md:w-auto transition-transform duration-1500 opacity-0  ${
                isVisible
                  ? 'translate-x-0 opacity-100'
                  : isReversed
                  ? 'translate-x-10'
                  : '-translate-x-10'
              }`}
            >
              <h2 className="text-[30px] text-white font-bold mb-3 ">{item.title}</h2>
              <ol className="list-disc font-bold text-[17px]  list-inside space-y-2 text-white ">
                {item.s1 && <li>{item.s1}</li>}
                {item.s2 && <li>{item.s2}</li>}
                {item.s3 && <li>{item.s3}</li>}
                {item.s4 && <li>{item.s4}</li>}
              </ol>
            </div>

            {/* SVG Line */}
            <svg>
              <line x1="50" y1="100" x2="350" y2="100" />
            </svg>

            {/* Image Section */}
            {item.img && (
              <div
                className={`md:w-1/2 flex relative justify-center -rotate-3 hover:rotate-0 transition-transform duration-500 opacity-0 ${
                  isVisible
                    ? 'translate-x-0 opacity-100'
                    : isReversed
                    ? '-translate-x-12'
                    : 'translate-x-12'
                }`}
              >
                <img
                  src={item.img}
                  alt={item.title}
                  className="max-w-sm h-[30vh] rounded-xl shadow-2xl"
                />
                <img
                  src="/src/assets/cliperbg.png"
                  alt="clipper"
                  className="absolute -top-5 left-1/2 -translate-x-1/2 h-[7vh]"
                />
              </div>
            )}
          </div>
        );
      })}
    </div>
    </div>
    </>
  );
};

export default Domain;