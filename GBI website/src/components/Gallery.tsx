import React, { useState, useEffect } from 'react';
import './Gallery.css';

const Gallery = () => {
  const [images, setImages] = useState<string[]>([]);

  useEffect(() => {
    fetch('/admin/list_images.php')
      .then(response => response.json())
      .then(data => setImages(data))
      .catch(error => console.error('Error fetching images:', error));
  }, []);

  return (
    <div>
      <h2>Gallery</h2>
      <div className="gallery">
        {images.map((image, index) => (
          <img key={index} src={`/admin/uploads/${image}`} alt={image} />
        ))}
      </div>
    </div>
  );
};

export default Gallery;