import React, { useState } from "react";
import "./PDFConverter.css";
import { PDFDocument } from "pdf-lib";
import PDFReady from "../PDFReady/PDFReady";

const PDFConverter = () => {
  const [files, setFiles] = useState([]);
  const [name, setName] = useState("My Document");
  const [pdfBytes, setPdfBytes] = React.useState(null);

  const handleFiles = (event) => {
    setFiles([...files, ...Array.from(event.target.files)]);
    event.target.value = "";
  };

  const handleRemove = (index) => {
    setFiles(files.filter((_, i) => i !== index));
  };

  const handleMakePDF = async () => {
    const pdf = await PDFDocument.create();

    for (const file of files) {
      const bytes = await file.arrayBuffer();

      const image =
        file.type === "image/png"
          ? await pdf.embedPng(bytes)
          : await pdf.embedJpg(bytes);

      const page = pdf.addPage([image.width, image.height]);

      page.drawImage(image, {
        x: 0,
        y: 0,
        width: image.width,
        height: image.height,
      });
    }
    setPdfBytes(await pdf.save());
  };

  if (pdfBytes) {
    return <PDFReady name={name} pdfBytes={pdfBytes} />;
  }

  return (
    <div className="converter">
      <div className="converter-header">
        <h2>Picture to PDF</h2>
        <p>Grab your pictures, name the file, DONE.</p>
      </div>

      <div className="converter-picture">
        <p>Choose your picture</p>
        <input
          name="pdfPicture"
          onChange={handleFiles}
          type="file"
          id="file-input"
          accept="image/png,image/jpeg"
          multiple
        />

        <div className="file-list">
          {files.map((file, index) => (
            <div className="file-item" key={index}>
              <img
                src={URL.createObjectURL(file)}
                className="file-thumb"
              />
              <button onClick={() => handleRemove(index)}>✕</button>
            </div>
          ))}
        </div>
      </div>

      {files.length > 0 && (
        <div className="converter-name">
          <p>Name your PDF</p>
          <input
            type="text"
            id="name-input"
            name="pdfName"
            placeholder="My Document"
            onChange={(e) => setName(e.target.value)}
            value={name}
          />
          <button
            className="name-btn"
            disabled={files.length === 0}
            onClick={handleMakePDF}
          >
            Make my PDF
          </button>
        </div>
      )}
    </div>
  );
};

export default PDFConverter;
