import EditableAmountCell from "./EditableAmountCell";
import { PopoverDemo } from "./Popover";

const ParticularsTable = ({ data, onUpdate, isEditing, onAddEntry, printing }) => {
  return (
    <div>
      
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-200">
            <th className="py-1 text-left border-l border-black"></th>
            <th className="px-2 py-1 text-left">Particulars</th>
            <th className="px-2 py-1 text-right">Debit (Rs.)</th>
            <th className="px-2 py-1 text-right border-r border-black">Credit (Rs.)</th>
          </tr>
        </thead>
        <tbody>
          {/* Debit rows */}
          {data.debit.map((item, index) => (
            <tr key={`debit-${index}`}>
              <td className="px-2 py-1 font-bold">
                {index === 0 ? "Debit" : ""}
              </td>
              <td className="px-2 py-1">
                <p>
                  <EditableAmountCell
                    value={item.account}
                    onSave={(val) => onUpdate("debit", index, "account", val)}
                    isEditing={isEditing}
                    fieldType="text"
                  />
                </p>
                <p className="ml-[10px] text-[13px]">
                  <EditableAmountCell
                    value={item.narration}
                    onSave={(val) => onUpdate("debit", index, "narration", val)}
                    isEditing={isEditing}
                    fieldType="text"
                  />
                </p>
              </td>
              <EditableAmountCell
                value={item.amount}
                onSave={(val) => onUpdate("debit", index, "amount", val)}
                isEditing={isEditing}
                fieldType="number"
                asCell={true}
              />
              <td className="px-2 py-1 text-right"></td>
            </tr>
          ))}

          {data.credit.map((item, index) => (
            <tr key={`credit-${index}`}>
              <td className="px-2 py-1 font-bold">
                {index === 0 ? "Credit" : ""}
              </td>
              <td className="px-2 py-1">
                <p>
                  <EditableAmountCell
                    value={item.account}
                    onSave={(val) => onUpdate("credit", index, "account", val)}
                    isEditing={isEditing}
                    fieldType="text"
                  />
                </p>
                <p className="ml-[10px] text-[13px]">
                  <EditableAmountCell
                    value={item.narration}
                    onSave={(val) =>
                      onUpdate("credit", index, "narration", val)
                    }
                    isEditing={isEditing}
                    fieldType="text"
                  />
                </p>
              </td>
              <td className="px-2 py-1 text-right"></td>
              <EditableAmountCell
                value={item.amount}
                onSave={(val) => onUpdate("credit", index, "amount", val)}
                isEditing={isEditing}
                fieldType="number"
                asCell={true}
              />
            </tr>
          ))}
        </tbody>
      </table>
      {!printing && onAddEntry && (
        <div className="flex justify-end mb-2 w-full">
          <PopoverDemo onSave={(entry, type) => onAddEntry(entry, type)} />
        </div>
      )}
    </div>
  );
};

export default ParticularsTable;
