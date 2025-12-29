import { useRef, useState, useEffect } from 'react';
import './ImageUpload.css';

interface ImageUploadProps {
  onFileSelect: (file: File | null) => void;
  currentFile?: File | null;
  id: string;
  label: string;
  disabled?: boolean;
  'aria-describedby'?: string;
}

export function ImageUpload({
  onFileSelect,
  currentFile,
  id,
  label,
  disabled = false,
  'aria-describedby': ariaDescribedBy,
}: ImageUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [preview, setPreview] = useState<string | null>(null);

  useEffect(() => {
    if (currentFile) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(currentFile);
    } else {
      setPreview(null);
    }
  }, [currentFile]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || null;

    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
      onFileSelect(file);
    } else {
      setPreview(null);
      onFileSelect(null);
    }
  };

  const handleRemove = () => {
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
    setPreview(null);
    onFileSelect(null);
  };

  return (
    <div className="image-upload">
      <label htmlFor={id} className="image-upload__label">
        {label}
      </label>
      <div className="image-upload__container">
        <input
          ref={fileInputRef}
          type="file"
          id={id}
          accept="image/jpeg,image/jpg,image/png,image/webp"
          onChange={handleFileChange}
          className="image-upload__input"
          disabled={disabled}
          aria-describedby={ariaDescribedBy}
          aria-disabled={disabled}
        />
        {preview && (
          <div className="image-upload__preview-container">
            <img
              src={preview}
              alt="Preview of uploaded burger"
              className="image-upload__preview"
            />
            <button
              type="button"
              onClick={handleRemove}
              className="image-upload__remove"
              aria-label="Remove uploaded image"
            >
              ×
            </button>
          </div>
        )}
        {!preview && (
          <div className="image-upload__placeholder">
            <span>No image selected</span>
          </div>
        )}
      </div>
      <p className="image-upload__hint" id={ariaDescribedBy}>
        Accepted formats: JPEG, PNG, WebP. Max size: 5MB
      </p>
    </div>
  );
}
