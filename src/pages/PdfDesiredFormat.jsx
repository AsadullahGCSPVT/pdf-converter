import { useState, useEffect } from "react";
import ParticularsTable from "../components/ParticularsTable";
import EditableAmountCell from "../components/EditableAmountCell";
import amountInWords from "../utils/amountInWords";

const STORAGE_KEY = "voucherData";

const getInitialData = (initialData) => {
  if (initialData) {
    return initialData;
  }

  const savedData = localStorage.getItem(STORAGE_KEY);
  if (savedData) {
    try {
      return JSON.parse(savedData);
    } catch (error) {
      console.error("Error parsing saved data:", error);
    }
  }

  return null;
};

const PdfDesiredFormat = ({ initialData, isEditing = false, printing = false }) => {
  const [data, setData] = useState(() => getInitialData(initialData));
  const [showSummaryInput, setShowSummaryInput] = useState(false);
  const [summaryInput, setSummaryInput] = useState("");

  useEffect(() => {
    if (initialData) {
      setData(initialData);
    }
  }, [initialData]);

  if (!data) {
    return null;
  }
  const totalCredit = data.credit.reduce((acc, item) => acc + item.amount, 0);

  const totalDebit = data.debit.reduce((acc, item) => acc + item.amount, 0);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data]);

  const updateField = (type, index, fieldName, newValue) => {
    setData((prev) => {
      const updated = [...prev[type]];
      updated[index] = { ...updated[index], [fieldName]: newValue };
      return { ...prev, [type]: updated };
    });
  };

  const updateVoucherField = (fieldName, newValue) => {
    setData((prev) => ({ ...prev, [fieldName]: newValue }));
  };

  const addEntry = (entry, type) => {
    setData((prev) => ({ ...prev, [type]: [...prev[type], entry] }));
  };

  const saveSummary = () => {
    setData((prev) => ({ ...prev, summary: summaryInput }));
    setShowSummaryInput(false);
    setSummaryInput("");
  };

  return (
    <div className="pdf-desired-format">

      <div className="font-sans border border-black">
        <div className="text-center border-b border-black">
          <h1 className="text-xl font-bold">GCS (PVT) LTD</h1>
          <p>47-J Razi Road, PECHS, Karachi.</p>
          <h3 className="text-lg font-semibold">JOURNAL VOUCHER</h3>
        </div>

        <div className="flex items-center justify-between border-b border-black p-2">
          <p>
            <strong>Voucher No.:</strong>
            <span className="ml-20">
              <EditableAmountCell
                value={data.voucher_no}
                onSave={(val) => updateVoucherField("voucher_no", val)}
                isEditing={isEditing}
                fieldType="text"
              />
            </span>
          </p>
          <p className="text-center flex-1">
            <strong>Date:</strong>
            <span className="ml-20">
              <EditableAmountCell
                value={data.date}
                onSave={(val) => updateVoucherField("date", val)}
                isEditing={isEditing}
                fieldType="text"
              />
            </span>
          </p>
          <div className="w-32"></div>
        </div>

        <ParticularsTable
          data={data}
          onUpdate={updateField}
          isEditing={isEditing}
          onAddEntry={addEntry}
          printing={printing}
        />
        <div className="flex justify-end mt-4 p-2">
          <div className="inline-flex gap-25 border border-black p-2 font-bold">
            <span>{totalDebit.toLocaleString()}</span>
            <span>{totalCredit.toLocaleString()}</span>
          </div>
        </div>
        <div>
          {!data.summary && !printing && (
            <div className="p-2">
              {!showSummaryInput ? (
                <button
                  className="bg-indigo-600 text-white px-3 py-1 rounded"
                  onClick={() => setShowSummaryInput(true)}
                >
                  Add Summary
                </button>
              ) : (
                <div className="flex gap-2">
                  <input
                    className="border p-1 w-full"
                    placeholder="Enter summary"
                    value={summaryInput}
                    onChange={(e) => setSummaryInput(e.target.value)}
                  />

                  <button
                    className="bg-green-600 text-white px-3 py-1 rounded"
                    onClick={saveSummary}
                  >
                    Save
                  </button>
                </div>
              )}
            </div>
          )}

          {data.summary && (
            <div className="p-2 border-y border-black">
              {isEditing ? (
                <EditableAmountCell
                  value={data.summary}
                  onSave={(val) => updateVoucherField("summary", val)}
                  isEditing={isEditing}
                  fieldType="text"
                />
              ) : (
                <p>{data.summary}</p>
              )}
            </div>
          )}
          <p className="font-bold p-2 border-b border-black">
            Rupees {amountInWords(totalCredit)} Only
          </p>
        </div>
        <div className="flex justify-end mt-4">
          <div className="inline-flex gap-25 p-2 font-bold">
            <span>Prepared By</span>
            <span>Verified By</span>
            <span>Authorised By</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PdfDesiredFormat;