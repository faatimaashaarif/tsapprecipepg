'use client';

export default function VideoPlayer({ url, title }: { url: string; title: string }) {
  if (!url) return <p className="text-gray-400 italic">No video tutorial available for this meal.</p>;

  const videoId = url.split('v=')[1];
  const embedUrl = `https://www.youtube.com/embed/${videoId}`;

  return (
    <div className="mt-8 pt-8 border-t border-stone-100">
      <h3 className="text-2xl font-bold mb-4">📺 Video Tutorial</h3>
      <div className="relative pb-[56.25%] h-0 rounded-2xl overflow-hidden shadow-lg">
        <iframe
          src={embedUrl}
          title={title}
          allowFullScreen
          className="absolute top-0 left-0 w-full h-full border-0"
        ></iframe>
      </div>
    </div>
  );
}