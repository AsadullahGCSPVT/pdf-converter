import { useEffect, useState, useRef } from "react";
import "./App.css";
import PdfConverter from "./pages/PdfConverter";
import PdfDesiredFormat from "./pages/PdfDesiredFormat";

function App() {
  const [hideDupPdfDesired, setHideDupPdfDesired] = useState(false);  
  const [extractedData, setExtractedData] = useState(null);
  const [isEditing, setIsEditing] = useState(false);  
  const [printing, setPrinting] = useState(false); 
  const originalTitle = useRef(document.title);

  const handleDataExtracted = (data) => {
    setExtractedData(data);
  };


  const handlePrint = () => {
    
    setHideDupPdfDesired(false);
    setPrinting(true);
   
    const prev = document.title;
    originalTitle.current = prev;
    document.title = "";
    
    setTimeout(() => {
      window.print();
    }, 100);
  };

  const handleEdit = () => {
    setIsEditing(!isEditing);  
  };

  useEffect(() => {
    const handleBeforePrint = () => {
      
      setHideDupPdfDesired(false);
      setPrinting(true);
      
      originalTitle.current = document.title;
      document.title = "";
    };

    const handleAfterPrint = () => {
     
      setPrinting(false);
      setHideDupPdfDesired(false);
    
      if (originalTitle.current !== undefined) {
        document.title = originalTitle.current;
      }
    };

    window.addEventListener("beforeprint", handleBeforePrint);
    window.addEventListener("afterprint", handleAfterPrint);

    return () => {
      window.removeEventListener("beforeprint", handleBeforePrint);
      window.removeEventListener("afterprint", handleAfterPrint);
    };
  }, []);

  return (
    <div className="flex flex-col">
      <div>
        
        <div className="flex justify-end p-4 bg-gray-100 no-print">
          <div className="flex gap-4">
            
            <button
              onClick={handleEdit}
              className="bg-blue-600 text-white px-6 py-3 rounded-md shadow-md hover:bg-blue-700 transition"
            >
              {isEditing ? "Save" : "Edit"}
            </button>

           
            <button
              onClick={handlePrint}
              className="bg-green-500 text-white px-6 py-3 rounded-md shadow-md hover:bg-green-600 transition"
            >
              Print
            </button>
          </div>
        </div>
        <div className="flex flex-row gap-4 p-4">
         
          {!printing && (
            <div className="w-1/3">
              <PdfConverter onDataExtracted={handleDataExtracted} />
            </div>
          )}

        
          {extractedData && (
            <div className="flex-1">
              <PdfDesiredFormat initialData={extractedData} isEditing={isEditing} printing={printing} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
