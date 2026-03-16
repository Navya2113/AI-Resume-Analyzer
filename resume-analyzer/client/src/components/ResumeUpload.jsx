import React from "react";
import { useDropzone } from "react-dropzone";

const ResumeUpload = ({ onFileUpload }) => {
  const { getRootProps, getInputProps } = useDropzone({
    accept: {
      "application/pdf": [".pdf"],
      "text/plain": [".txt"]
    },
    onDrop: (acceptedFiles) => {
      if (acceptedFiles.length > 0 && onFileUpload) {
        onFileUpload(acceptedFiles[0]);
      }
    }
  });

  return (
    <div {...getRootProps()} className="upload-box">
      <input {...getInputProps()} />
      <p>Drag & Drop Resume or Click to Upload</p>
    </div>
  );
};

export default ResumeUpload;