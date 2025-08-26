import React from 'react';

const BackgroundGradients: React.FC = () => {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden">
      <div className="absolute -top-44 left-1/2 -translate-x-1/2 w-[1200px] h-[1200px] rounded-full blur-3xl opacity-25 bg-[radial-gradient(closest-side,rgba(56,189,248,0.35),rgba(0,0,0,0))]"></div>
      <div className="absolute bottom-0 right-0 w-[900px] h-[900px] translate-x-1/3 translate-y-1/3 rounded-full blur-3xl opacity-20 bg-[radial-gradient(closest-side,rgba(168,85,247,0.35),rgba(0,0,0,0))]"></div>
      <div className="absolute top-1/3 left-0 w-[700px] h-[700px] -translate-x-1/3 -translate-y-1/3 rounded-full blur-3xl opacity-20 bg-[radial-gradient(closest-side,rgba(34,197,94,0.25),rgba(0,0,0,0))]"></div>
    </div>
  );
};

export default BackgroundGradients;
