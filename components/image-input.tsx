import React, { useCallback, useEffect, useState } from "react";
import { useFormContext, useController } from "react-hook-form";
import { Upload, ImageIcon, AlertCircle } from "lucide-react";

export interface FileWithPreview extends File {
  preview: string;
  id: string;
}

export interface ImageUploadProps {
  name: string;
  label?: string;
  multiple?: boolean;
  maxFiles?: number;
  maxSizeMB?: number;
  accept?: string;
  value?: FileWithPreview[];
  onChange?: (files: FileWithPreview[]) => void;
  error?: string;
  disabled?: boolean;
}

export interface ImagePreviewProps {
  file: FileWithPreview;
  onRemove: (id: string) => void;
  disabled?: boolean;
}

export interface DropzoneState {
  isDragging: boolean;
  isError: boolean;
}

const ImageUpload: React.FC<ImageUploadProps> = ({
  name,
  label = "Add Images",
  multiple = true,
  maxFiles = 15,
  maxSizeMB = 5,
  accept = "image/*",
  error,
  disabled = false,
}) => {
  const { control } = useFormContext();
  const {
    field: { value, onChange },
  } = useController({
    name,
    control,
    defaultValue: [],
  });

  const [files, setFiles] = useState<FileWithPreview[]>(value || []);
  const [dropzoneState, setDropzoneState] = useState<DropzoneState>({
    isDragging: false,
    isError: false,
  });

  // Sync files state with form value
  useEffect(() => {
    onChange(files);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [files]);

  // Set initial files if provided
  useEffect(() => {
    if (value && value.length > 0 && files.length === 0) {
      setFiles(value);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  const onDragEnter = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      e.stopPropagation();
      if (!disabled) {
        setDropzoneState((prev) => ({ ...prev, isDragging: true }));
      }
    },
    [disabled]
  );

  const onDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDropzoneState((prev) => ({ ...prev, isDragging: false }));
  }, []);

  const onDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const validateFiles = useCallback(
    (fileList: FileList) => {
      const newFiles = Array.from(fileList);

      // Check file count
      if (!multiple && newFiles.length > 1) {
        setDropzoneState((prev) => ({ ...prev, isError: true }));
        setTimeout(
          () => setDropzoneState((prev) => ({ ...prev, isError: false })),
          3000
        );
        return [];
      }

      if (multiple && files.length + newFiles.length > maxFiles) {
        setDropzoneState((prev) => ({ ...prev, isError: true }));
        setTimeout(
          () => setDropzoneState((prev) => ({ ...prev, isError: false })),
          3000
        );
        return [];
      }

      // Check file type and size
      const validFiles = newFiles.filter((file) => {
        const isAccepted = file.type.match(accept.replace("*", ""));
        const isValidSize = file.size <= maxSizeMB * 1024 * 1024;

        if (!isAccepted || !isValidSize) {
          setDropzoneState((prev) => ({ ...prev, isError: true }));
          setTimeout(
            () => setDropzoneState((prev) => ({ ...prev, isError: false })),
            3000
          );
          return false;
        }

        return true;
      });

      return validFiles;
    },
    [files, multiple, maxFiles, maxSizeMB, accept]
  );

  const processFiles = useCallback((validFiles: File[]) => {
    const processedFiles = validFiles.map((file) => {
      const preview = URL.createObjectURL(file);
      const id = Math.random().toString(36).substring(2, 9);
      return Object.assign(file, { preview, id }) as FileWithPreview;
    });

    setFiles((prev) => [...prev, ...processedFiles]);
  }, []);

  const onDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      e.stopPropagation();

      setDropzoneState((prev) => ({ ...prev, isDragging: false }));

      if (disabled) return;

      const validFiles = validateFiles(e.dataTransfer.files);
      if (validFiles.length > 0) {
        processFiles(validFiles);
      }
    },
    [disabled, validateFiles, processFiles]
  );

  const onFileInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files && e.target.files.length > 0) {
        const validFiles = validateFiles(e.target.files);
        if (validFiles.length > 0) {
          processFiles(validFiles);
        }
      }

      // Reset the input value to allow uploading the same file again
      e.target.value = "";
    },
    [validateFiles, processFiles]
  );

  // const removeFile = useCallback((id: string) => {
  //   setFiles((prev) => prev.filter((file) => file.id !== id));
  // }, []);

  const getDropzoneClassName = () => {
    let className =
      "relative flex flex-col items-center justify-center w-full h-32 p-4 border-2 border-dashed rounded-lg transition-all duration-300 ease-in-out";

    if (dropzoneState.isError) {
      className += " border-red-500 bg-red-50";
    } else if (dropzoneState.isDragging) {
      className += " border-blue-500 bg-blue-50";
    } else if (disabled) {
      className += " border-gray-300 bg-gray-100 cursor-not-allowed";
    } else {
      className += " border-gray-300 hover:border-blue-400 hover:bg-blue-50";
    }

    return className;
  };

  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
        </label>
      )}

      <div
        onDragEnter={onDragEnter}
        onDragLeave={onDragLeave}
        onDragOver={onDragOver}
        onDrop={onDrop}
        className={getDropzoneClassName()}
      >
        <input
          type="file"
          id={name}
          className="sr-only"
          accept={accept}
          multiple={multiple}
          onChange={onFileInputChange}
          disabled={disabled || (multiple && files.length >= maxFiles)}
        />

        <div className="space-y-2 text-center">
          {dropzoneState.isError ? (
            <AlertCircle className="mx-auto h-10 w-10 text-red-500" />
          ) : (
            <>
              {dropzoneState.isDragging ? (
                <ImageIcon className="mx-auto h-10 w-10 text-blue-500" />
              ) : (
                <Upload className="mx-auto h-10 w-10 text-gray-400" />
              )}
            </>
          )}

          <div className="text-sm">
            {dropzoneState.isError ? (
              <p className="text-red-500">
                {multiple
                  ? `Please upload up to ${maxFiles} image${
                      maxFiles > 1 ? "s" : ""
                    } (max ${maxSizeMB}MB each)`
                  : `Please upload 1 image (max ${maxSizeMB}MB)`}
              </p>
            ) : (
              <>
                <label
                  htmlFor={name}
                  className={`font-medium text-blue-600 ${
                    disabled
                      ? "opacity-50 cursor-not-allowed"
                      : "hover:underline cursor-pointer"
                  }`}
                >
                  Click to upload
                </label>
                <span className="text-gray-500"> or drag and drop</span>
              </>
            )}
          </div>

          <p className="text-xs text-gray-500">
            {multiple
              ? `PNG, JPG, GIF up to ${maxFiles} files, ${maxSizeMB}MB each`
              : `PNG, JPG, GIF up to ${maxSizeMB}MB`}
          </p>
        </div>
      </div>

      {error && (
        <div className="flex items-center mt-1 text-sm text-red-500">
          <AlertCircle size={14} className="mr-1" />
          <span>{error}</span>
        </div>
      )}

      {files.length > 0 && (
        <div className="mt-4">
          <div className="text-sm font-medium text-gray-700 mb-2">
            Uploaded Images ({files.length}/{multiple ? maxFiles : 1})
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {/* {files.map((file) => (
            //   <ImagePreview
            //     key={file.id}
            //     file={file}
            //     onRemove={removeFile}
            //     disabled={disabled}
                  //   />
                  
            ))} */}
          </div>
        </div>
      )}
    </div>
  );
};

export default ImageUpload;
