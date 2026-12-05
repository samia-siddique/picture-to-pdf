import React from "react";
import "./PDFReady.css";

const PDFReady = ({ name, pdfBytes }) => {
  const handleSave = () => {
    const blob = new Blob([pdfBytes], { type: "application/pdf" });

    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${name}.pdf`;
    a.click();

    setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const handleShare = async () => {
    const file = new File([pdfBytes], `${name}.pdf`, {
      type: "application/pdf",
    });

    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      await navigator.share({ files: [file], title: name });
    } else {
      alert("Sharing isn't supported on this device. Use Save instead.");
    }
  };

  return (
    <div className="ready">
      <h2>Your PDF is Ready!</h2>
      <p>{name}<span>.pdf</span></p>

      <div className="save-btn">
        <button onClick={handleSave}>Save</button>
        <button onClick={handleShare}>Share</button>
      </div>
    </div>
  );
};

export default PDFReady;
