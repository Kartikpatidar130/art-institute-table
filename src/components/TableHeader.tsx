import React from "react";

const TableHeader: React.FC = () => {
  return (
    <div
      style={{
        border: "2px solid gray",
        borderRadius: "8px",
        padding: "12px 16px",
        marginBottom: "16px",
        backgroundColor: "#f9f9f9",
        boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
      }}
    >
      <h2 style={{ margin: "0 0 8px 0", fontSize: "18px", color: "#333" }}>
        Art Institute of Chicago – Data Table
      </h2>
      <p style={{ margin: "0 0 4px 0", fontSize: "14px", color: "#555" }}>
        This table fetches data from the <strong>Art Institute of Chicago API</strong> and
        supports server-side pagination and persistent row selection across pages.
      </p>
      <p style={{ margin: "4px 0 0 0", fontSize: "12px", color: "#777" }}>
        Use the checkboxes to select rows. You can also enter a number in the overlay to
        select multiple rows at once.
      </p>
    </div>
  );
};

export default TableHeader;
