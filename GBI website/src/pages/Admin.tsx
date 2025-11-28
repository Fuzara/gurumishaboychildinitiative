import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Admin = () => {
  const navigate = useNavigate();
  const [images, setImages] = useState<string[]>([]);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [message, setMessage] = useState<string>('');

  const fetchImages = () => {
    fetch('/admin/list_images.php')
      .then(response => response.json())
      .then(data => setImages(data))
      .catch(error => console.error('Error fetching images:', error));
  };

  useEffect(() => {
    fetchImages();
  }, []);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      setSelectedFile(event.target.files[0]);
    }
  };

  const handleUpload = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!selectedFile) {
      setMessage('Please select a file to upload.');
      return;
    }

    const formData = new FormData();
    formData.append('fileToUpload', selectedFile);
    formData.append('submit', 'true'); // The PHP script checks for this

    try {
      const response = await fetch('/admin/upload.php', {
        method: 'POST',
        body: formData,
      });

      const responseText = await response.text();
      setMessage(responseText);

      // Clear the file input and refresh the gallery
      const fileInput = document.getElementById('fileToUpload') as HTMLInputElement;
      if (fileInput) {
        fileInput.value = '';
      }
      setSelectedFile(null);
      fetchImages();

    } catch (error) {
      console.error('Error uploading file:', error);
      setMessage('Sorry, there was an error uploading your file.');
    }
  };

  const handleDelete = async (image: string) => {
    if (window.confirm(`Are you sure you want to delete ${image}?`)) {
      try {
        const response = await fetch('/admin/delete_image.php', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ image }),
        });

        const responseText = await response.text();
        setMessage(responseText);
        fetchImages(); // Refresh the gallery

      } catch (error) {
        console.error('Error deleting file:', error);
        setMessage('Sorry, there was an error deleting your file.');
      }
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('/admin/logout.php');
      navigate('/login');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  return (
    <div style={{ padding: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>Admin Panel</h1>
        <button onClick={handleLogout} style={{ padding: '0.5rem 1rem' }}>Logout</button>
      </div>

      <div style={{ marginTop: '2rem', marginBottom: '2rem' }}>
        <h2>Upload New Image</h2>
        <form onSubmit={handleUpload}>
          <input type="file" name="fileToUpload" id="fileToUpload" onChange={handleFileChange} />
          <button type="submit">Upload Image</button>
        </form>
        {message && <p>{message}</p>}
      </div>

      <hr />

      <div style={{ marginTop: '2rem' }}>
        <h2>Manage Images</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(150px, 1fr))', gap: '1rem' }}>
          {images.length > 0 ? (
            images.map((image, index) => (
              <div key={index} style={{ border: '1px solid #ccc', padding: '0.5rem' }}>
                <img src={`/admin/uploads/${image}`} alt={image} style={{ width: '100%', height: 'auto' }} />
                <p style={{ wordBreak: 'break-all', fontSize: '0.8rem', marginTop: '0.5rem' }}>{image}</p>
                <button
                  onClick={() => handleDelete(image)}
                  style={{ marginTop: '0.5rem', width: '100%', cursor: 'pointer', backgroundColor: '#f44336', color: 'white', border: 'none', padding: '0.5rem' }}
                >
                  Delete
                </button>
              </div>
            ))
          ) : (
            <p>No images found in the gallery.</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Admin;