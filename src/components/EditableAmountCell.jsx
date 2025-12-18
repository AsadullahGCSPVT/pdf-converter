import React, { useEffect, useState } from "react";

const EditableAmountCell = ({
  value,
  onSave,
  isEditing,
  fieldType = "text",
  className = "",
  asCell = false,
}) => {
  const [localValue, setLocalValue] = useState(value);

  useEffect(() => {
    setLocalValue(value);
  }, [value]);

  const handleChange = (e) => {
    const newValue = e.target.value;
    setLocalValue(newValue);
    if (fieldType === "number") {
      const parsedValue = parseFloat(newValue) || 0;
      onSave(parsedValue);
    } else {
      onSave(newValue);
    }
  };

  const handleBlur = () => {
    if (fieldType === "number") {
      const parsedValue = parseFloat(localValue) || 0;
      onSave(parsedValue);
    } else {
      onSave(localValue);
    }
  };
  const content = isEditing ? (
    <input
      type={fieldType === "number" ? "number" : "text"}
      value={localValue}
      onChange={handleChange}
      onBlur={handleBlur}
      className={`border border-gray-400 px-1 py-0.5 text-sm focus:outline-none focus:border-blue-500 ${
        fieldType === "number" ? "text-right w-32" : "w-full"
      } ${className}`}
    />
  ) : (
    <span className={className}>
      {fieldType === "number"
        ? typeof localValue === "number"
          ? localValue.toLocaleString()
          : parseFloat(localValue || 0).toLocaleString()
        : localValue}
    </span>
  );

  if (asCell) {
    return <td className="px-2 py-1 text-right">{content}</td>;
  }

  return content;
};

export default EditableAmountCell;
