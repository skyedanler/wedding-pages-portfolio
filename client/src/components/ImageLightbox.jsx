import "./ImageLightbox.css";

function ImageLightbox({ photo, onClose }) {
  return (
    <div className="lightbox">
      <button onClick={onClose}>X</button>
      <img src={photo.full} alt={photo.alt} />
    </div>
  );
}

export default ImageLightbox;
