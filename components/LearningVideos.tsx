import React from 'react';

const videos = [
  {
    id: 's-v-q3yjz-w',
    title: '10 Ideias de Negócios para Começar em Angola com Pouco Dinheiro',
  },
  {
    id: 'd8_z_g-b8zE',
    title: 'Como Legalizar a Sua Empresa em Angola',
  },
  {
    id: 'f4E1q3w640g',
    title: '5 Dicas de Educação Financeira para Jovens',
  },
  {
    id: 'kF5s7c7o6wA',
    title: 'Como Investir na BODIVA (Bolsa de Angola) - Guia para Iniciantes',
  },
];

const VideoCard: React.FC<{ videoId: string; title: string }> = ({ videoId, title }) => (
  <div className="bg-brand-gray rounded-lg shadow-lg overflow-hidden transition duration-300 ease-in-out transform hover:-translate-y-1 hover:shadow-2xl">
    <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0 }}>
      <iframe
        style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
        src={`https://www.youtube.com/embed/${videoId}`}
        title={title}
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="rounded-t-lg"
      ></iframe>
    </div>
    <div className="p-4">
      <h4 className="font-semibold text-white text-md h-12">{title}</h4>
    </div>
  </div>
);

export const LearningVideos: React.FC = () => {
  return (
    <div className="w-full">
      <h2 className="text-3xl font-bold text-white mb-6 text-center md:text-left">
        Aprenda Mais: <span className="text-brand-red">Pequenos Negócios e Investimentos</span>
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {videos.map((video) => (
          <VideoCard key={video.id} videoId={video.id} title={video.title} />
        ))}
      </div>
    </div>
  );
};
