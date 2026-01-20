import { Button } from 'primereact/button';
import { useState } from 'react';

interface OverlayProps {
  setOverlayValue: (value: number) => void; 
}

const Overlay: React.FC<OverlayProps> = ({ setOverlayValue }) => {
  const [value, setValue] = useState<number>(0);

  const handleSelect = () => {
    setOverlayValue(value); 
  };

//   console.log(value)
  return (
    <div
      style={{
        display: "inline-block",
        padding: "6px",
        fontSize: "12px",
        borderRadius: "6px",
        color: "gray",
        backgroundColor: "white",
        boxShadow: "0 4px 6px rgba(0,0,0,0.2)"
      }}
    >
      <h4 style={{ margin: "0 0 4px 0", fontSize: "12px" }}>
        Select Multiple Rows
      </h4>

      <p style={{ margin: "0 0 6px 0", fontSize: "10px" }}>
        Enter number of rows to select across all pages
      </p>

      <div style={{ display: "flex", gap: "4px", alignItems: "center" }}>
        <input
          value={value}
          onChange={(e) => setValue(Number(e.target.value))}
          placeholder="e.g. 10"
          type="number"
          style={{
            width: "150px",
            borderRadius: "4px",
            border: "1px solid gray",
            outline: "none",
            padding: "4px",
            fontSize: "12px",
          }}
        />
        <Button
          label="Select"
          onClick={handleSelect}
          style={{
            borderRadius: "4px",
            padding: "2px 8px",
            fontSize: "12px",
          }}
        />
      </div>
    </div>
  );
};

export default Overlay;
