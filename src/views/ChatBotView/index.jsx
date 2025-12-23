import React, { useState } from "react";
import Sidebar from "../../components/Sidebar";
import BlueCircle from "../../assets/icons/blue-circle.png";
import deleted from "../../assets/icons/delete-icon.svg";
import ClaimsChart from "./components/ClaimsChart";
import PriorApprovalsChart from "./components/PriorApprovalsChart";
import BulkUpload from "../../components/BulkUpload";
import { useUploadMutation } from "../../api/apiSlice";
import { endpoints } from "../../api/config";
import { toast } from "react-toastify";

function ChatbotView() {
  const [uploadMedia, { isLoading }] = useUploadMutation();
  const [file, setFile] = useState(null);

  const handleFileChange = async (selectedFile) => {
    if (!selectedFile) return;
    setFile(selectedFile);

    try {
      const result = await uploadMedia({
        endpoint: endpoints.document.documentupload,
        data: selectedFile,
        category: "abc",
      }).unwrap();
      toast.success("File uploaded successfully");
      console.log("Success:", result);
      setFile(null);
    } catch (err) {
      console.error("Upload Error:", err);
      toast.error(
        "Upload failed: Check if backend 'category' field is received"
      );
    }
  };
  return (
    <div className="container-fluid noPadding">
      <div className="bodyContainer">
        <div className="row body-row">
          <div className="col-md-3 p-0">
            <Sidebar />
          </div>
          <div className="col-md-9 body-right-col">
            {/* header Section */}
            <div className="sok-main-container col-md-12">
              <div>
                <p>Good evening, Alex Thompson!</p>
                <h4>Knowledge Base</h4>
              </div>
              <img src={BlueCircle} alt="BlueCircle" />
            </div>
            {/* Widgets Section */}
            <div className="sok-widgets-container">
              <div className="sok-widgets">
                <div className="sok-widgets-body">
                  <p>Total Documents</p>
                  <img src={deleted} alt="Deleted Icon" />
                </div>
                <p>5</p>
              </div>
              <div className="sok-widgets">
                <div className="sok-widgets-body">
                  <p>Deleted Documents</p>
                  <img src={deleted} alt="Deleted Icon" />
                </div>
                <p>5</p>
              </div>
              <div className="sok-widgets">
                <div className="sok-widgets-body">
                  <p>Preview Documents</p>
                  <img src={deleted} alt="Deleted Icon" />
                </div>
                <p>5</p>
              </div>
              <div className="sok-widgets">
                <div className="sok-widgets-body">
                  <p>last Update</p>
                  <img src={deleted} alt="Deleted Icon" />
                </div>
                <p>5</p>
              </div>
            </div>
            {/* Donut Section and KPI */}
            <div className="charts-section">
              <div className="chart-box">
                <ClaimsChart />
              </div>
              <div className="chart-box">
                <PriorApprovalsChart />
              </div>
            </div>

            {/* BulkUpload */}
            <div className="col-md-12">
              <BulkUpload onChange={handleFileChange} value={file} />
              {isLoading && <p>Uploading...</p>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ChatbotView;
