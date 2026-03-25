import React from 'react';

const FileUploader = ({onFileSelect, accepted = '*/*'}) => {
  const handleChange = (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) onFileSelect(file);
  };

  return (
    <div>
      <input
        type="file"
        accept={accepted}
        onChange={handleChange}
        style={{display: 'block'}}
      />
    </div>
  );
};

export default FileUploader;
