import React from 'react';
import { X } from 'lucide-react';

export default function TrailerModal({ isOpen, trailerUrl, movieTitle, onClose }) {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-container trailer-modal-container" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose}>
          <X size={24} />
        </button>
        <div className="modal-header">
          <h3>Trailer: {movieTitle}</h3>
        </div>
        <div className="modal-body video-container">
          {trailerUrl ? (
            <iframe
              src={`${trailerUrl}?autoplay=1`}
              title={`Trailer: ${movieTitle}`}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          ) : (
            <div className="no-video">Không có video trailer</div>
          )}
        </div>
      </div>
    </div>
  );
}
