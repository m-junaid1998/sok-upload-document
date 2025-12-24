import React, { useState } from "react";
import Sidebar from "../../components/Sidebar";
import BlueCircle from "../../assets/icons/blue-circle.png";
import deleted from "../../assets/icons/delete-icon.svg";
import ClaimsChart from "./components/ClaimsChart";
import PriorApprovalsChart from "./components/PriorApprovalsChart";
import BulkUpload from "../../components/BulkUpload";
import { useGetQuery, useUploadMutation } from "../../api/apiSlice";
import { endpoints } from "../../api/config";
import { toast } from "react-toastify";
import Select from "react-select";
import SelectStyle from "../../utils/SelectStyle";

function ChatbotView() {
  const [uploadMedia] = useUploadMutation();
  const [file, setFile] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);

  const [loadingBar, setLoadingBar] = useState(0);

  const uploadFileWithCategory = async (fileToUpload, category) => {
    setLoadingBar(20);
    try {
      const result = await uploadMedia({
        endpoint: endpoints.document.documentupload,
        data: fileToUpload,
        category: category,
      }).unwrap();

      setLoadingBar(100);
      toast.success(result?.message || "File upload Successfully");
      console.log("Success Result:", result);
      setFile(null);
      setSelectedCategory(null);
    } catch (err) {
      console.error("Upload Error:", err);
      toast.error(
        err?.data?.detail ||
          err?.message ||
          "Upload failed — check backend logs"
      );
    }
  };

  const handleFileChange = async (selectedFile) => {
    if (selectedFile === null) {
      setFile(null);
      return;
    }
    if (!selectedFile) return;

    setFile(selectedFile);
    if (!selectedCategory) {
      toast.warn("Please select a category before uploading.");
      return;
    }
    await uploadFileWithCategory(selectedFile, selectedCategory);
  };

  const { data: getCategory } = useGetQuery(endpoints.document.getcategories);

  const CategoryData =
    getCategory?.categories?.map((category) => ({
      value: category,
      label: category,
    })) || [];

  console.log("first", CategoryData);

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
            <div className="d-flex gap-2">
              <div className="col-md-6">
                <div className="login-email-container mb-5">
                  <Select
                    options={CategoryData}
                    isSearchable={true}
                    placeholder="-- Select Category --"
                    styles={SelectStyle}
                    onChange={(opt) => {
                      const val = opt?.value || null;
                      setSelectedCategory(val);
                      if (file && val) {
                        uploadFileWithCategory(file, val);
                      }
                    }}
                    value={
                      CategoryData.find(
                        (opt) => opt.value === selectedCategory
                      ) || null
                    }
                  />
                </div>
              </div>
              <div className="col-md-6">
                <BulkUpload
                  onChange={handleFileChange}
                  value={file}
                  LoadingBar={loadingBar}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ChatbotView;
