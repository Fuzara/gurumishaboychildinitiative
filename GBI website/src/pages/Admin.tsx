import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '@/components/Header';
import Contact from '@/components/Contact';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Trash2, Upload, LogOut, Crop as CropIcon } from 'lucide-react';
import ReactCrop, { type Crop as CropType, centerCrop, makeAspectCrop } from 'react-image-crop';
import 'react-image-crop/dist/ReactCrop.css';

const Admin = () => {
  const navigate = useNavigate();
  const [images, setImages] = useState<string[]>([]);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [message, setMessage] = useState<string>('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [croppingImage, setCroppingImage] = useState<string | null>(null);
  const [crop, setCrop] = useState<CropType>();
  const imgRef = useRef<HTMLImageElement>(null);

  const fetchImages = () => {
    // Add a cache-busting parameter to the fetch URL
    fetch(`/admin/list_images.php?page=${page}&limit=20&t=${new Date().getTime()}`)
      .then(response => response.json())
      .then(data => {
        setImages(data.images);
        setTotalPages(data.totalPages);
      })
      .catch(error => console.error('Error fetching images:', error));
  };

  useEffect(() => {
    fetchImages();
  }, [page]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files.length > 0) {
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

    try {
      const response = await fetch('/admin/upload.php', {
        method: 'POST',
        body: formData,
      });
      const responseText = await response.text();
      setMessage(responseText);
      setSelectedFile(null);
      const fileInput = document.getElementById('fileToUpload') as HTMLInputElement;
      if (fileInput) fileInput.value = '';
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
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ image }),
        });
        const responseText = await response.text();
        setMessage(responseText);
        fetchImages();
      } catch (error) {
        console.error('Error deleting file:', error);
        setMessage('Sorry, there was an error deleting your file.');
      }
    }
  };

  const handleCrop = async () => {
    if (croppingImage && crop && imgRef.current) {
      const image = imgRef.current;
      const scaleX = image.naturalWidth / image.width;
      const scaleY = image.naturalHeight / image.height;
      const cropData = {
        x: Math.round(crop.x * scaleX),
        y: Math.round(crop.y * scaleY),
        width: Math.round(crop.width * scaleX),
        height: Math.round(crop.height * scaleY),
      };

      try {
        const response = await fetch('/admin/crop_image.php', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ image: croppingImage, crop: cropData }),
        });
        const responseText = await response.text();
        setMessage(responseText);
        setCroppingImage(null);
        fetchImages();
      } catch (error) {
        console.error('Error cropping file:', error);
        setMessage('Sorry, there was an error cropping your file.');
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

  function onImageLoad(e: React.SyntheticEvent<HTMLImageElement>) {
    const { width, height } = e.currentTarget;
    const newCrop = centerCrop(makeAspectCrop({ unit: '%', width: 90 }, 1, width, height), width, height);
    setCrop(newCrop);
  }

  return (
    <>
      <div className="min-h-screen flex flex-col font-inter">
        <Header />
        <main className="flex-grow">
          <section className="py-24 pt-48">
            <div className="container mx-auto px-4">
              <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-12">
                <h1 className="text-5xl md:text-6xl font-black text-left mb-4 sm:mb-0 font-montserrat">Admin Gallery</h1>
                <Button variant="destructive" onClick={handleLogout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  Logout
                </Button>
              </div>

              <Card className="mb-8">
                <CardHeader>
                  <CardTitle className="font-montserrat">Upload New Image</CardTitle>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleUpload} className="flex flex-col sm:flex-row items-center gap-4">
                    <div className="grid w-full max-w-sm items-center gap-1.5">
                      <Label htmlFor="fileToUpload">Select Image</Label>
                      <Input id="fileToUpload" type="file" onChange={handleFileChange} className="cursor-pointer" />
                    </div>
                    <Button type="submit" disabled={!selectedFile} className="w-full sm:w-auto">
                      <Upload className="mr-2 h-4 w-4" /> Upload
                    </Button>
                  </form>
                  {message && <p className="mt-4 text-sm text-muted-foreground">{message}</p>}
                </CardContent>
              </Card>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {images.map((image) => (
                  <div key={image} className="relative group overflow-hidden rounded-lg shadow-lg">
                    <img src={`/admin/uploads/${image}?t=${new Date().getTime()}`} alt={image} className="w-full h-full object-cover aspect-square" />
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center gap-2 transition-opacity duration-300">
                      <Button variant="outline" size="icon" onClick={() => setCroppingImage(image)}>
                        <CropIcon className="h-5 w-5" />
                      </Button>
                      <Button variant="destructive" size="icon" onClick={() => handleDelete(image)}>
                        <Trash2 className="h-5 w-5" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-center mt-8">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(pageNumber => (
                  <Button
                    key={pageNumber}
                    onClick={() => setPage(pageNumber)}
                    variant={pageNumber === page ? 'default' : 'outline'}
                    className="mx-1"
                  >
                    {pageNumber}
                  </Button>
                ))}
              </div>
            </div>
          </section>
        </main>
        <Contact />
      </div>

      <Dialog open={!!croppingImage} onOpenChange={(isOpen) => !isOpen && setCroppingImage(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Crop Image</DialogTitle>
          </DialogHeader>
          {croppingImage && (
            <ReactCrop
              crop={crop}
              onChange={(_, percentCrop) => setCrop(percentCrop)}
              aspect={1}
            >
              <img ref={imgRef} src={`/admin/uploads/${croppingImage}`} alt="Crop preview" onLoad={onImageLoad} />
            </ReactCrop>
          )}
          <Button onClick={handleCrop}>Save Crop</Button>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default Admin;