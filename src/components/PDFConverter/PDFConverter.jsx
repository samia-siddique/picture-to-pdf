import React from "react";

const PDFConverter = () => {
  return (
    <div className="converter">
      <h2>Picture to PDF</h2>
      <p>Grab your pictures, name the file, DONE.</p>

      <div className="mb-1">
        Image <span className="font-css top">*</span>
        <div className="">
          <input type="file" id="file-input" name="ImageStyle" />
        </div>
      </div>
    </div>
  );
};

export default PDFConverter;
