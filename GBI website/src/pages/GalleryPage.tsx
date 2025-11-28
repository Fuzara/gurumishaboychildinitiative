import React, { useState, useEffect } from 'react';
import Header from '@/components/Header';
import Contact from '@/components/Contact';

const GalleryPage = () => {
  const [images, setImages] = useState<string[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetch(`/admin/list_images.php?page=${page}&limit=40`)
      .then(response => response.json())
      .then(data => {
        setImages(data.images);
        setTotalPages(data.totalPages);
      })
      .catch(error => console.error('Error fetching images:', error));
  }, [page]);

  return (
    <main className="min-h-screen">
      <Header />
      <section className="pt-48 pb-24">
        <div className="container mx-auto px-4">
          <h1 className="text-5xl md:text-6xl font-black text-center mb-12">Gallery</h1>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {images.map((image, index) => (
              <div key={index} className="overflow-hidden rounded-lg shadow-lg">
                <img src={`/admin/uploads/${image}`} alt={image} className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
          <div className="flex justify-center mt-8">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(pageNumber => (
              <button
                key={pageNumber}
                onClick={() => setPage(pageNumber)}
                className={`px-4 py-2 mx-1 rounded ${pageNumber === page ? 'bg-primary text-primary-foreground' : 'bg-gray-200'}`}
              >
                {pageNumber}
              </button>
            ))}
          </div>
        </div>
      </section>
      <Contact />
    </main>
  );
};

export default GalleryPage;