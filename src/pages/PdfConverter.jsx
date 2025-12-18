import React, { useState } from "react";
import axios from "axios";

function PdfConverter({ onDataExtracted }) {
  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      if (onDataExtracted) {
        onDataExtracted(null);
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleExtract = async () => {
    if (!imageFile) return alert("Please select an image file first!");
    setLoading(true);

    const formData = new FormData();
    formData.append("file", imageFile);

    try {
      const response = await axios.post(
        "http://localhost:5000/extract",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      let extractedData = response.data;

      if (typeof response.data === "string") {
        try {
          extractedData = JSON.parse(response.data);
        } catch (parseError) {
          console.error("Failed to parse response as JSON:", parseError);
          alert("Invalid response format received from server.");
          return;
        }
      }

      if (!extractedData) {
        console.error("No data in response");
        alert("No data received from server.");
        return;
      }

      if (extractedData.data) {
        extractedData = extractedData.data;
      }

      if (!extractedData.debit || !extractedData.credit) {
        alert("Invalid data format received.");
        return;
      }

      localStorage.removeItem("voucherData");

      if (onDataExtracted) {
        onDataExtracted(extractedData);
      }

      alert("Data extracted successfully!");
    } catch (error) {
      console.error("Error extracting data:", error);
      alert("Extraction failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-start justify-center py-12 px-6">
      <div className="w-full max-w-3xl">
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-3">
          <div className="col-span-1 bg-gradient-to-br from-indigo-600 to-purple-500 p-8 flex flex-col justify-center text-white">
            <h1 className="text-3xl font-extrabold mb-2">Image Upload</h1>
            <p className="opacity-90 text-sm">Upload an image of the voucher and extract fields automatically.</p>
          </div>

          <div className="col-span-2 p-8">
            <div className="space-y-6">
              <div>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  disabled={loading}
                  className="w-full text-gray-700 border border-gray-300 rounded-md px-4 py-3 cursor-pointer hover:border-indigo-400 transition disabled:opacity-50 disabled:cursor-not-allowed"
                />
              </div>

              {imagePreview && (
                <div className="mt-2 w-full">
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="w-full max-h-72 object-contain border border-gray-200 rounded-md shadow-sm"
                  />
                </div>
              )}

              <div>
                <button
                  onClick={handleExtract}
                  disabled={loading || !imageFile}
                  className="inline-flex items-center justify-center w-full md:w-auto bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-6 rounded-full shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <div className="flex items-center gap-2">
                      <svg
                        className="animate-spin h-5 w-5 text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                        ></path>
                      </svg>
                      <span>Extracting...</span>
                    </div>
                  ) : (
                    "Extract Data"
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PdfConverter;
