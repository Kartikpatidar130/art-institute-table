import React, { useRef } from "react";
import { Button } from "primereact/button";
import { OverlayPanel } from "primereact/overlaypanel";
import Overlay from "./Overlay";

interface SelectionHeaderProps {
  setOverlayValue: (value: number) => void;
}

const SelectionHeader: React.FC<SelectionHeaderProps> = ({ setOverlayValue }) => {
  const op = useRef<OverlayPanel | null>(null);

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
      
      <Button
        type="button"
        icon="pi pi-chevron-down"
        className="p-button-text p-button-plain"
        onClick={(e) => op.current?.toggle(e)} // toggle overlay
      />

      
      <OverlayPanel ref={op} showCloseIcon dismissable>
        <Overlay setOverlayValue={setOverlayValue}  />
      </OverlayPanel>
    </div>
  );
};

export default SelectionHeader;

