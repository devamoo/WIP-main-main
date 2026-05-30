import React, { useState, useEffect, useRef } from "react";
import {
  Plus,
  Trash2,
  Check,
  X,
  CheckCircle2,
  XCircle,
  Save,
  FileCheck,
  Star,
  ChevronDown,
} from "lucide-react";
import { FaFileSignature } from "react-icons/fa6";
import { getGlobalTerms, saveGlobalTerms } from "../../../data/termsStorage";

const ListEditor = ({
  title,
  icon,
  initialItems,
  onSave,
  placeholder,
  accent,
  readOnly = false,
}) => {
  // items: Array<{ text: string, isDefault: boolean }>
  const [items, setItems] = useState(initialItems || []);
  const [isDirty, setIsDirty] = useState(false);
  const bullet =
    accent === "emerald"
      ? "bg-emerald-100 text-emerald-700"
      : "bg-red-100 text-red-600";
  const headerTint =
    accent === "emerald"
      ? "from-emerald-50/60 to-white"
      : "from-red-50/60 to-white";

  const validItems = items.filter((i) => i.text.trim() !== "");
  const initialValidItems = (initialItems || []).filter(
    (i) => i.text.trim() !== "",
  );
  const showSave =
    !readOnly &&
    isDirty &&
    JSON.stringify(validItems) !== JSON.stringify(initialValidItems);

  const handleUpdate = (idx, value) => {
    const newItems = [...items];
    newItems[idx] = { ...newItems[idx], text: value };
    setItems(newItems);
    setIsDirty(true);
  };

  const handleToggleDefault = (idx) => {
    const newItems = [...items];
    newItems[idx] = { ...newItems[idx], isDefault: !newItems[idx].isDefault };
    setItems(newItems);
    setIsDirty(true);
  };

  const handleAdd = () => {
    if (items.some((item) => item.text.trim() === "")) return;
    setItems([{ text: "", isDefault: false }, ...items]);
  };

  const handleRemove = (idx) => {
    const newItems = items.filter((_, i) => i !== idx);
    setItems(newItems);
    setIsDirty(true);
  };

  const handleToggleAllDefault = () => {
    // If all valid items are already default, clear all defaults;
    // otherwise mark every item as default.
    const valid = items.filter((i) => i.text.trim() !== "");
    const allDefault = valid.length > 0 && valid.every((i) => i.isDefault);
    setItems(items.map((i) => ({ ...i, isDefault: !allDefault })));
    setIsDirty(true);
  };

  const handleSaveClick = () => {
    setItems(validItems);
    onSave(validItems);
    setIsDirty(false);
  };

  return (
    <div className="bg-white rounded-2xl border border-bordergray shadow-[0_1px_3px_rgba(15,23,42,0.04)] overflow-hidden">
      <div
        className={`px-4 py-3 border-b border-bordergray bg-linear-to-r ${headerTint} flex items-center justify-between`}
      >
        <div className="flex items-center gap-2">
          {icon}
          <h3 className="text-[12px] font-bold text-textcolor">{title}</h3>
          <span className="text-[10px] font-semibold text-text-muted bg-white/70 px-1.5 py-0.5 rounded-md border border-bordergray">
            {validItems.length}
          </span>
        </div>
        <div className="flex items-center gap-3">
          {showSave && (
            <button
              type="button"
              onClick={handleSaveClick}
              className="flex items-center gap-1 text-[11px] font-semibold bg-linear-to-br from-select-blue to-primary text-white bg-emerald-50 px-2 py-1 rounded-md transition-colors"
            >
              <Save size={12} /> Save
            </button>
          )}
          {!readOnly && (
            <button
              type="button"
              onClick={handleAdd}
              className="flex items-center gap-1 text-[11px] font-semibold text-select-blue hover:text-primary"
            >
              <Plus size={12} /> Add
            </button>
          )}
        </div>
      </div>

      <div className="p-3 space-y-2 max-h-[400px] overflow-y-auto overscroll-contain scroll-smooth [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        {/* Select All + Add to Default row */}
        {items.length > 0 && !readOnly && (
          <div className="sticky -top-3 bg-white z-10 flex items-center justify-end pb-2 mb-1 border-b border-bordergray/50 -mx-3 px-3 -mt-3">
            <button
              type="button"
              onClick={handleToggleAllDefault}
              className={`flex items-center gap-1 text-[10px] font-semibold transition-colors ${
                items.filter((i) => i.text.trim() !== "").length > 0 &&
                items
                  .filter((i) => i.text.trim() !== "")
                  .every((i) => i.isDefault)
                  ? "text-amber-500 hover:text-amber-600"
                  : "text-amber-600 hover:text-amber-700"
              }`}
            >
              <Star
                size={11}
                fill={
                  items.filter((i) => i.text.trim() !== "").length > 0 &&
                  items
                    .filter((i) => i.text.trim() !== "")
                    .every((i) => i.isDefault)
                    ? "currentColor"
                    : "none"
                }
              />{" "}
              Select All as Default
            </button>
          </div>
        )}
        {items.map((item, idx) => (
          <div key={idx} className="flex items-start gap-2 group">
            <span
              className={`mt-2 h-4 w-4 rounded-full flex items-center justify-center shrink-0 ${bullet}`}
            >
              {accent === "emerald" ? (
                <Check size={9} strokeWidth={3} />
              ) : (
                <X size={9} strokeWidth={3} />
              )}
            </span>
            <input
              type="text"
              value={item.text}
              onChange={(e) => handleUpdate(idx, e.target.value)}
              placeholder={placeholder}
              disabled={readOnly}
              className={`bg-bg-soft border border-transparent text-[11.5px] text-textcolor rounded-lg px-2.5 py-1.5 w-full focus:outline-none focus:bg-white focus:border-select-blue/40 placeholder:text-text-subtle ${
                readOnly ? "cursor-not-allowed opacity-80" : ""
              }`}
            />
            {/* Default toggle */}
            {!readOnly && (
              <button
                type="button"
                onClick={() => handleToggleDefault(idx)}
                className={`h-7 w-7 flex items-center justify-center rounded-md shrink-0 transition-colors ${
                  item.isDefault
                    ? "text-amber-500 bg-amber-50"
                    : "text-text-subtle hover:text-amber-500 hover:bg-amber-50 opacity-0 group-hover:opacity-100"
                }`}
                title={
                  item.isDefault ? "Remove from default" : "Set as default"
                }
              >
                <Star
                  size={12}
                  fill={item.isDefault ? "currentColor" : "none"}
                />
              </button>
            )}
            {!readOnly && (
              <button
                type="button"
                onClick={() => handleRemove(idx)}
                className="h-7 w-6 flex items-center justify-center rounded-md text-text-subtle hover:text-red-500 hover:bg-red-50 transition-colors shrink-0 opacity-0 group-hover:opacity-100"
                title="Remove item"
              >
                <Trash2 size={11} />
              </button>
            )}
          </div>
        ))}
        {items.length === 0 &&
          (readOnly ? (
            <div className="w-full text-center py-4 text-[11px] text-text-subtle italic border border-dashed border-bordergray rounded-lg">
              No entries configured
            </div>
          ) : (
            <button
              type="button"
              onClick={handleAdd}
              className="w-full text-[11px] text-text-subtle border border-dashed border-bordergray rounded-lg py-3 hover:border-select-blue hover:text-select-blue transition-colors"
            >
              + Add your first entry
            </button>
            
          ))}
      </div>
    </div>
  );
};

const TermsAndConditions = () => {
  const DEFAULT_CATEGORY = "Select The Term&Condition";
  const categories = [
    DEFAULT_CATEGORY,
    "STATUATORY",
    "DELIVERY",
    "PAYMENTS",
    "TECHNICAL",
    "GENERAL",
  ];
  const [selectedCategory, setSelectedCategory] = useState(DEFAULT_CATEGORY);
  const [localData, setLocalData] = useState({
    inclusions: [],
    exclusions: [],
  });
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    if (selectedCategory === "Select The Term&Condition") {
      let combinedInclusions = [];
      let combinedExclusions = [];
      ["STATUATORY", "DELIVERY", "PAYMENTS", "TECHNICAL", "GENERAL"].forEach(
        (cat) => {
          const data = getGlobalTerms(cat);
          combinedInclusions = [
            ...combinedInclusions,
            ...(data.inclusions || []),
          ];
          combinedExclusions = [
            ...combinedExclusions,
            ...(data.exclusions || []),
          ];
        },
      );
    }
  }, [selectedCategory]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleListSave = (key, newItems) => {
    const updatedData = { ...localData, [key]: newItems };
    setLocalData(updatedData);
    saveGlobalTerms(selectedCategory, updatedData);
  };

  return (
    <div className="bg-overallbg font-sans h-full overflow-y-auto pb-28">
      <div className="sticky top-0 z-30 bg-overallbg/80 backdrop-blur-xl border-b border-bordergray/70">
        <div className="px-6 py-4 flex justify-between items-center flex-wrap gap-3">
          <div className="flex gap-3">
            <div className="relative h-11 w-11 rounded-xl bg-linear-to-br from-select-blue to-primary text-white flex items-center justify-center shadow-lg shadow-select-blue/20">
              <FileCheck size={18} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-[20px] font-bold text-textcolor leading-tight">
                  Terms & Conditions
                </h1>
                <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-md bg-emerald-50 text-emerald-700 border border-emerald-200">
                  Global
                </span>
              </div>
              <p className="text-[12px] text-text-muted mt-0.5">
                Manage global inclusions and exclusions for all quotes
              </p>

              {/* Category Dropdown Label */}
              <div className="flex items-center text-[10px] font-bold uppercase pl-3 tracking-wider text-primary mt-5 mb-1">
                <FaFileSignature size={15} className="mr-2 text-primary" /> Select Condition
              </div>

              {/* Category Dropdown */}
              <div
                className="relative inline-block text-left rounded-xl shadow-lg"
                ref={dropdownRef}
              >
                <div>
                  <button
                    type="button"
                    onClick={() => setIsOpen(!isOpen)}
                    className="inline-flex items-center justify-between w-56 rounded-xl border border-bordergray bg-white px-4 py-2.5 text-xs font-semibold text-textcolor shadow-[0_1px_2px_rgba(0,0,0,0.05)] hover:bg-bg-soft focus:outline-none transition-all duration-200"
                    id="menu-button"
                    aria-expanded="true"
                    aria-haspopup="true"
                  >
                    <span className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-select-blue animate-pulse" />
                      {selectedCategory}
                    </span>
                    <ChevronDown
                      size={14}
                      className={`text-text-subtle transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                </div>

                {isOpen && (
                  <div
                    className="absolute left-0 z-50 mt-2 w-56 origin-top-left rounded-xl border border-bordergray bg-white shadow-lg focus:outline-none animate-[fadeIn_0.15s_ease-out]"
                    role="menu"
                    aria-orientation="vertical"
                    aria-labelledby="menu-button"
                  >
                    <div className="py-1" role="none">
                      {categories.map((category) => (
                        <button
                          key={category}
                          onClick={() => {
                            setSelectedCategory(category);
                            setIsOpen(false);
                          }}
                          className={`w-full text-left px-4 py-2.5 text-xs font-semibold transition-colors duration-150 flex items-center justify-between ${
                            selectedCategory === category
                              ? "bg-bg-soft text-select-blue font-bold"
                              : "text-textcolor hover:bg-bg-soft hover:text-select-blue"
                          }`}
                          role="menuitem"
                        >
                          {category}
                          {selectedCategory === category && (
                            <Check size={12} className="text-select-blue" />
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {selectedCategory === "Select The Term&Condition" ? (
        <div className="px-6 py-10 flex flex-col items-center justify-center text-center gap-4">
          <div className="h-14 w-14 rounded-2xl bg-bg-soft border border-bordergray flex items-center justify-center">
            <FaFileSignature size={24} className="text-text-subtle" />
          </div>
          <div>
            <p className="text-[13px] font-semibold text-textcolor">
              No category selected
            </p>
            <p className="text-[11.5px] text-text-muted mt-1">
              Choose a category from the dropdown above to view and manage its
              Inclusive and Exclusive terms.
            </p>
          </div>
        </div>
      ) : (
        <div className="px-6 py-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-start">
            <ListEditor
              title="Inclusive"
              icon={<CheckCircle2 size={13} className="text-emerald-600" />}
              accent="emerald"
              initialItems={localData.inclusions || []}
              onSave={(newItems) => handleListSave("inclusions", newItems)}
              placeholder="e.g. 3D visualizations of all rooms"
            />
            <ListEditor
              title="Exclusive"
              icon={<XCircle size={13} className="text-red-500" />}
              accent="red"
              initialItems={localData.exclusions || []}
              onSave={(newItems) => handleListSave("exclusions", newItems)}
              placeholder="e.g. Civil work — demolition, plumbing"
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default TermsAndConditions;
