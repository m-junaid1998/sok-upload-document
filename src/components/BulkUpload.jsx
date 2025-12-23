import React, { useRef } from "react";
import Stack from "react-bootstrap/esm/Stack";
import RemoveIcon from "../assets/images/remove-icon.svg";
import FolderIcon from "../assets/images/folder-icon.svg";
import { validateFile } from "../utils";
import { toast } from "react-toastify";

const BulkUpload = ({ onChange, value }) => {
  const inputRef = useRef(null);

  const MAX_FILE_SIZE_MB = 25;

  const isFileTooLarge = (file) => {
    if (!file) return false;
    const sizeMb = file.size / (1024 * 1024);
    return sizeMb > MAX_FILE_SIZE_MB;
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };
  const handleOnDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (!file) return;

    if (isFileTooLarge(file)) {
      toast.error(`File is too large. Max size is ${MAX_FILE_SIZE_MB} MB`);
      return;
    }

    if (validateFile(file, acceptFileType, acceptedExtensions)) {
      onChange(file);
    }
  };

  const acceptFileType =
    "image/png, image/jpeg, image/jpg, application/pdf, application/msword, application/vnd.openxmlformats-officedocument.wordprocessingml.document, text/plain, application/vnd.ms-excel, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel.sheet.binary.macroenabled.12, application/vnd.ms-powerpoint, application/vnd.openxmlformats-officedocument.presentationml.presentation";
  const acceptedExtensions = [
    ".pdf",
    ".jpg",
    ".jpeg",
    ".png",
    ".doc",
    ".docx",
    ".txt",
    ".xls",
    ".xlsx",
    ".xlsb",
    ".ppt",
    ".pptx",
  ];

  const handleCopy = async (e) => {
    try {
      await navigator?.clipboard?.writeText(e?.contentUrls);
      toast.success("Text copied to clipboard!");
    } catch (err) {
      toast.error("Failed to copy!");
    }
  };

  return (
    <div className="subcontainer">
      <Stack gap={2}>
        <h5>Media Upload</h5>
        <div
          className="upload-container"
          onDragOver={handleDragOver}
          onDrop={handleOnDrop}
        >
          <div className="dropzone">
            <img src={FolderIcon} alt="Foldericon" />
            <span
              style={{
                fontWeight: "400",
                fontSize: "14px",
                color: "#0B0B0B",
              }}
            >
              Drag your file to start uploading
            </span>
            <span> OR</span>
            <input
              type="file"
              onChange={(e) => {
                const file = e.target.files[0];
                if (!file) return;

                if (isFileTooLarge(file)) {
                  toast.error(
                    `File is too large. Max size is ${MAX_FILE_SIZE_MB} MB`
                  );
                  e.target.value = "";
                  return;
                }

                if (validateFile(file, acceptFileType, acceptedExtensions)) {
                  onChange(file);
                }
              }}
              hidden
              ref={inputRef}
              accept={acceptFileType}
            />
            <button
              type="button"
              onClick={() => inputRef.current.click()}
              className="button-shape"
            >
              Select File
            </button>
          </div>
        </div>
        <span>
          Only support .pdf .jpg, .png, .xlsx, .xlsb, .xls, .pptx, .docs, .text
          files
        </span>
        {value && (
          <div
            style={{
              border: "1px solid #E7E7E7",
              padding: "10px",
              borderRadius: "10px",
            }}
          >
            <Stack direction="horizontal" gap={2}>
              <div
                className="me-auto"
                style={{
                  display: "flex",
                  flexDirection: "column",
                  width: "75%",
                  wordWrap: "break-word",
                }}
              >
                <strong style={{ cursor: "pointer" }}>
                  {value?.name || value}
                </strong>
              </div>

              {value && (
                <button
                  type="button"
                  className="subcontainer-button-shape-copy "
                  onClick={() => handleCopy(value?.name)}
                >
                  Copy
                </button>
              )}
              {value?.name && (
                <img src={RemoveIcon} onClick={() => onChange(null)} />
              )}
            </Stack>
          </div>
        )}
      </Stack>
    </div>
  );
};

export default BulkUpload;
