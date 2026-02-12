import React, { useState } from "react";

function ImageUploadForm() {
  const [selectedImage, setSelectedImage] = useState(null);
  const [status, setStatus] = useState("");

  const handleImageChange = (e) => {
    const file = e.target.files?.[0] ?? null;
    setSelectedImage(file);
    setStatus("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedImage) {
      setStatus("No image selected.");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("image", selectedImage);

      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Upload failed: ${response.status}`);
      }

      const data = await response.json();
      console.log("Image uploaded successfully!", data);
      setStatus("Image uploaded successfully!");
    } catch (error) {
      console.error("Error uploading image:", error);
      setStatus("Error uploading image.");
    }
  };

  return (
    <div style={{ padding: 16 }}>
      <h2>Image Upload Form</h2>

      <form onSubmit={handleSubmit}>
        <div style={{ marginTop: 12 }}>
          <label htmlFor="image">Select an image:</label>
          <input
            type="file"
            id="image"
            name="image"
            accept="image/*"
            onChange={handleImageChange}
            style={{ display: "block", marginTop: 8 }}
          />
        </div>

        <div style={{ marginTop: 12 }}>
          <button type="submit">Upload Image</button>
        </div>

        {status ? (
          <p style={{ marginTop: 12 }} aria-live="polite">
            {status}
          </p>
        ) : null}
      </form>
    </div>
  );
}

export default ImageUploadForm;
