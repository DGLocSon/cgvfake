import { X, Play } from 'lucide-react';

export default function TrailerModal({ isOpen, onClose, trailer }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="relative w-full max-w-4xl bg-gray-900 rounded-lg overflow-hidden">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-red-600 hover:bg-red-700 text-white p-2 rounded-full z-10 transition"
        >
          <X size={24} />
        </button>

        {/* Video Container */}
        <div className="relative bg-black aspect-video">
          {trailer ? (
            <iframe
              width="100%"
              height="100%"
              src={trailer}
              title="Trailer"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <div className="text-center">
                <Play size={64} className="text-white mx-auto mb-4 opacity-50" />
                <p className="text-gray-400">Trailer không có sẵn</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
