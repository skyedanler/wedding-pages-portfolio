import photos from "../data/Photos";
import ImageLightbox from "../components/ImageLightbox";
import "./Photos.css";
import { useState } from "react";

function Photos() {
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  const handleClick = (photo) => {
    setSelectedPhoto(photo);
  };

  return (
    <>
      <div className="photo-grid">
        {photos.map((photo) => (
          <img
            key={photo.id}
            src={photo.img}
            alt={photo.alt}
            onClick={() => handleClick(photo)}
          />
        ))}
      </div>

      {selectedPhoto && (
        <ImageLightbox
          photo={selectedPhoto}
          onClose={() => setSelectedPhoto(null)}
        />
      )}
    </>
  );
}

export default Photos;
