import { useState, useRef, useCallback } from "react";
import { Image, Upload, X, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CATALOGUE_PHOTO_MAX } from "@/data/products";

const fieldClass = "mt-1.5 min-h-11 w-full border border-zinc-700 bg-zinc-900 px-3 text-sm text-zinc-100 outline-none focus:border-gold";

interface UploadedImage {
  file: File;
  preview: string;
  name: string;
}

interface ProductImageUploadProps {
  value: string;
  onChange: (photos: string) => void;
  maxPhotos?: number;
}

export function ProductImageUpload({ value, onChange, maxPhotos = CATALOGUE_PHOTO_MAX }: ProductImageUploadProps) {
  const [dragActive, setDragActive] = useState(false);
  const [uploadedImages, setUploadedImages] = useState<UploadedImage[]>([]);
  const [currentPhotoNumbers, setCurrentPhotoNumbers] = useState<number[]>(() => {
    if (!value) return [];
    return value.split(/[,\s]+/).map((n) => Number(n.trim())).filter((n) => Number.isFinite(n) && n >= 1 && n <= maxPhotos);
  });
  const fileInputRef = useRef<HTMLInputElement>(null);
  const previewInputRef = useRef<HTMLInputElement>(null);

  const parsePhotoNumbers = useCallback((photosStr: string): number[] => {
    if (!photosStr) return [];
    return photosStr.split(/[,\s]+/).map((n) => Number(n.trim())).filter((n) => Number.isFinite(n) && n >= 1 && n <= maxPhotos);
  }, [maxPhotos]);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (uploadedImages.length >= maxPhotos) {
      return;
    }

    const files = Array.from(e.dataTransfer.files).filter((file) =>
      file.type.startsWith("image/") && file.size > 0
    );

    if (files.length === 0) return;

    const remainingSlots = maxPhotos - uploadedImages.length;
    const filesToAdd = files.slice(0, remainingSlots);

    setUploadedImages((prev) =>
      prev.concat(
        filesToAdd.map((file) => ({
          file,
          preview: URL.createObjectURL(file),
          name: file.name,
        }))
      )
    );
  }, [uploadedImages.length, maxPhotos]);

  const handleFileSelect = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    const remainingSlots = maxPhotos - uploadedImages.length;
    const filesToAdd = files.slice(0, remainingSlots).filter((file) =>
      file.type.startsWith("image/") && file.size > 0
    );

    setUploadedImages((prev) =>
      prev.concat(
        filesToAdd.map((file) => ({
          file,
          preview: URL.createObjectURL(file),
          name: file.name,
        }))
      )
    );
    e.target.value = "";
  }, [uploadedImages.length, maxPhotos]);

  const removeImage = useCallback((index: number) => {
    setUploadedImages((prev) => {
      const next = [...prev];
      URL.revokeObjectURL(next[index].preview);
      next.splice(index, 1);
      return next;
    });
  }, []);

  const handleSavePhotos = useCallback(() => {
    if (uploadedImages.length === 0) {
      onChange(currentPhotoNumbers.join(", "));
      return;
    }

    const existingNumbers = currentPhotoNumbers.filter((n) => n >= 1 && n <= CATALOGUE_PHOTO_MAX);
    const usedNumbers = new Set(existingNumbers);
    const newPhotoNumbers: number[] = [];

    for (let i = 0; i < uploadedImages.length; i++) {
      let photoNum: number | null = null;
      for (let candidate = CATALOGUE_PHOTO_MAX; candidate >= 1; candidate--) {
        if (!usedNumbers.has(candidate)) {
          photoNum = candidate;
          break;
        }
      }
      if (photoNum !== null) {
        usedNumbers.add(photoNum);
        newPhotoNumbers.push(photoNum);
      }
    }

    const allNumbers = [...newPhotoNumbers, ...existingNumbers];
    const uniqueNumbers = [...new Set(allNumbers)].slice(0, maxPhotos);
    onChange(uniqueNumbers.join(", "));

    setUploadedImages([]);
  }, [uploadedImages, currentPhotoNumbers, onChange, maxPhotos]);

  const handleUseExisting = useCallback(() => {
    onChange(currentPhotoNumbers.join(", "));
  }, [currentPhotoNumbers, onChange]);

  const totalUsed = currentPhotoNumbers.length;
  const slotsRemaining = maxPhotos - totalUsed - uploadedImages.length;

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <label className="text-xs">Product photos</label>
        <div className="flex items-center gap-4 text-xs text-zinc-400">
          {totalUsed > 0 ? (
            <span className="flex items-center gap-1">
              <Check className="size-3.5 text-gold" />
              {totalUsed} photo{totalUsed !== 1 ? "s" : ""} selected
            </span>
          ) : null}
          {slotsRemaining > 0 ? (
            <span>{slotsRemaining} slot{slotsRemaining !== 1 ? "s" : ""} remaining</span>
          ) : (
            <span className="text-zinc-500">Limit reached ({maxPhotos} photos)</span>
          )}
        </div>
      </div>

      {uploadedImages.length > 0 ? (
        <div className="space-y-3">
          <p className="text-xs text-zinc-400">
            Drop images here or click to add more. Uploaded photos will be assigned photo numbers automatically.
          </p>
          <div className="flex flex-wrap gap-3">
            {uploadedImages.map((img, index) => (
              <div key={index} className="relative group overflow-hidden rounded-md border border-zinc-700 bg-zinc-900">
                <img
                  src={img.preview}
                  alt={img.name}
                  className="h-20 w-20 object-cover"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-1 top-1 rounded-full border border-zinc-600 bg-zinc-950/80 text-zinc-300 hover:bg-red-600 hover:text-white"
                  onClick={() => removeImage(index)}
                  aria-label={`Remove ${img.name}`}
                >
                  <X className="size-3.5" />
                </Button>
                <div className="absolute left-1 bottom-1 rounded bg-zinc-900/80 px-1 py-0.5 text-[0.6rem] text-zinc-400 backdrop-blur-sm">
                  {index + 1}
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="button-outline flex-1"
              onClick={() => fileInputRef.current?.click()}
              disabled={uploadedImages.length >= maxPhotos}
            >
              <Upload className="size-3.5" />
              Add more ({maxPhotos - uploadedImages.length - totalUsed} slots)
            </Button>
            <Button
              type="button"
              variant="default"
              size="sm"
              className="button-gold"
              onClick={handleSavePhotos}
              disabled={uploadedImages.length === 0}
            >
              Save photos
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="text-zinc-400 hover:text-zinc-200"
              onClick={() => setUploadedImages([])}
            >
              Cancel
            </Button>
          </div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            onChange={handleFileSelect}
            className="hidden"
          />
        </div>
      ) : (
        <div
          className={`border-2 border-dashed rounded-md p-6 text-center transition ${
            dragActive
              ? "border-gold bg-gold/5"
              : "border-zinc-700 bg-zinc-900/30 hover:border-zinc-600"
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              fileInputRef.current?.click();
            }
          }}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            onChange={handleFileSelect}
            className="hidden"
          />
          <Upload className="mx-auto size-8 text-zinc-500" />
          <p className="mt-3 text-sm text-zinc-400">
            Drop images here or <span className="text-gold underline">browse</span>
          </p>
          <p className="mt-1 text-[0.65rem] text-zinc-500">
            Upload JPEG, PNG, or WebP (max {maxPhotos} photos per product)
          </p>
        </div>
      )}

      {!uploadedImages.length && currentPhotoNumbers.length > 0 && (
        <div className="flex items-center gap-3">
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="button-outline text-xs"
            onClick={() => previewInputRef.current?.click()}
          >
            <Image className="size-3.5" />
            Preview existing ({currentPhotoNumbers.length})
          </Button>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="text-xs text-zinc-400 hover:text-zinc-200"
            onClick={handleUseExisting}
          >
            Use existing numbers
          </Button>
          <input
            ref={previewInputRef}
            type="file"
            accept="image/*"
            multiple
            onChange={handleFileSelect}
            className="hidden"
          />
        </div>
      )}

      {currentPhotoNumbers.length > 0 && !uploadedImages.length && (
        <div className="mt-2 flex flex-wrap gap-2">
          {currentPhotoNumbers.slice(0, 8).map((num, idx) => (
            <span
              key={idx}
              className="flex items-center gap-1 rounded bg-zinc-800 px-2 py-1 text-[0.65rem] text-zinc-400"
            >
              <Image className="size-3" />
              #{num}
            </span>
          ))}
          {currentPhotoNumbers.length > 8 && (
            <span className="text-[0.65rem] text-zinc-500">
              +{currentPhotoNumbers.length - 8} more
            </span>
          )}
        </div>
      )}
    </div>
  );
}
