const LoadingScreen = React.memo(function LoadingScreen({ onComplete }) {
  const [progress, setProgress] = React.useState(0);
  const [isExiting, setIsExiting] = React.useState(false);

  React.useEffect(() => {
    const duration = 2500;
    const steps = 60;
    const increment = 100 / steps;
    const interval = duration / steps;

    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= 100) {
        setProgress(100);
        clearInterval(timer);
        setTimeout(() => {
          setIsExiting(true);
          setTimeout(onComplete, 800);
        }, 400);
      } else {
        setProgress(Math.min(current, 100));
      }
    }, interval);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <div 
      className={`fixed inset-0 z-[200] bg-black flex items-center justify-center transition-opacity duration-800 ${
        isExiting ? 'opacity-0' : 'opacity-100'
      }`}
      data-name="loading-screen"
      data-file="components/LoadingScreen.js"
    >
      <div className="absolute inset-0 hero-grid opacity-20" />
      
      <div className="relative text-center px-4">
        <div className="glitch-wrapper mb-8 md:mb-12">
          <h1 className="text-[clamp(2rem,12vw,8rem)] font-black leading-none glitch" data-text="NEUROCRAFTS">
            NEUROCRAFTS
          </h1>
        </div>

        <div className="w-[min(90vw,600px)] mx-auto mb-4 md:mb-6">
          <div className="h-1 bg-gray-900 overflow-hidden">
            <div 
              className="h-full bg-[var(--accent)] transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="text-3xl md:text-4xl font-black tabular-nums">
          {Math.floor(progress)}%
        </div>

        <div className="mt-6 md:mt-8 text-[10px] md:text-xs font-mono text-gray-600 tracking-widest animate-pulse">
          LOADING EXPERIENCE...
        </div>
      </div>

      <style>{`
        .glitch-wrapper {
          position: relative;
        }

        .glitch {
          position: relative;
          color: var(--off-white);
          animation: glitch-skew 3s infinite;
        }

        .glitch::before,
        .glitch::after {
          content: attr(data-text);
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
        }

        .glitch::before {
          left: 2px;
          text-shadow: -2px 0 var(--accent);
          clip: rect(44px, 450px, 56px, 0);
          animation: glitch-anim 5s infinite linear alternate-reverse;
        }

        .glitch::after {
          left: -2px;
          text-shadow: -2px 0 #00fff9;
          clip: rect(44px, 450px, 56px, 0);
          animation: glitch-anim2 5s infinite linear alternate-reverse;
        }

        @keyframes glitch-anim {
          0% { clip: rect(31px, 9999px, 94px, 0); }
          20% { clip: rect(60px, 9999px, 17px, 0); }
          40% { clip: rect(84px, 9999px, 39px, 0); }
          60% { clip: rect(2px, 9999px, 73px, 0); }
          80% { clip: rect(91px, 9999px, 29px, 0); }
          100% { clip: rect(47px, 9999px, 8px, 0); }
        }

        @keyframes glitch-anim2 {
          0% { clip: rect(65px, 9999px, 100px, 0); }
          20% { clip: rect(14px, 9999px, 46px, 0); }
          40% { clip: rect(99px, 9999px, 23px, 0); }
          60% { clip: rect(41px, 9999px, 87px, 0); }
          80% { clip: rect(6px, 9999px, 55px, 0); }
          100% { clip: rect(78px, 9999px, 34px, 0); }
        }

        @keyframes glitch-skew {
          0% { transform: skew(0deg); }
          10% { transform: skew(0deg); }
          20% { transform: skew(1deg); }
          30% { transform: skew(0deg); }
          40% { transform: skew(-1deg); }
          50% { transform: skew(0deg); }
          60% { transform: skew(1deg); }
          70% { transform: skew(0deg); }
          80% { transform: skew(-1deg); }
          90% { transform: skew(0deg); }
          100% { transform: skew(0deg); }
        }
      `}</style>
    </div>
  );
});