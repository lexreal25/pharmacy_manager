import * as React from "react";

import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import Chip from "@mui/material/Chip";

import { TableVirtuoso } from "react-virtuoso";

// =====================================================
// VIRTUOSO TABLE COMPONENTS
// =====================================================

const VirtuosoTableComponents = {
  Scroller: React.forwardRef((props, ref) => (
    <TableContainer
      component={Paper}
      {...props}
      ref={ref}
      elevation={0}
      sx={{
        width: "100%",
        height: "100%",
        border: "1px solid #e2e8f0",
        borderRadius: "10px",
        overflow: "auto",
      }}
    />
  )),

  Table: (props) => (
    <Table
      {...props}
      sx={{
        borderCollapse: "separate",
        tableLayout: "fixed",
        width: "100%",
      }}
    />
  ),

  TableHead: React.forwardRef((props, ref) => (
    <TableHead
      {...props}
      ref={ref}
      sx={{
        backgroundColor: "#f8fafc",
      }}
    />
  )),

  TableRow,

  TableBody: React.forwardRef((props, ref) => (
    <TableBody {...props} ref={ref} />
  )),
};

// =====================================================
// FORMAT HEADER
// =====================================================

const formatHeader = (key) => {
  return key
    .replace(/([A-Z])/g, " $1")
    .replace(/[_-]/g, " ")
    .replace(/^./, (str) => str.toUpperCase());
};

// =====================================================
// FORMAT DATE
// =====================================================

const formatDate = (value) => {
  if (!value) {
    return "—";
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return date.toLocaleDateString("en-CA", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
};

// =====================================================
// FORMAT CELL VALUE
// =====================================================

const formatValue = (key, value) => {
  if (value === null || value === undefined || value === "") {
    return "—";
  }

  // Date fields
  if (key === "createdAt" || key === "updatedAt" || key === "expiryDate") {
    return formatDate(value);
  }

  return String(value);
};

// =====================================================
// STOCK STATUS BADGE
// =====================================================
const renderStockStatus = (value) => {
  const status = String(value).toLowerCase();

  let backgroundColor = "#f1f5f9";
  let color = "#475569";
  if (status === "out of stock") {
    backgroundColor = "#fee2e2";
    color = "#dc2626";
  }
  if (status === "low stock") {
    backgroundColor = "#fef3c7";
    color = "#b45309";
  }
  if (status === "in stock") {
    backgroundColor = "#dcfce7";
    color = "#15803d";
  }
  return (
    <Chip
      label={String(value)}
      size="small"
      sx={{
        height: "26px",
        backgroundColor,
        color,
        fontSize: "0.7rem",
        fontWeight: 600,
        textTransform: "capitalize",

        "& .MuiChip-label": {
          padding: "0 10px",
        },
      }}
    />
  );
};

// =====================================================
// STATUS BADGE
// =====================================================

const renderStatus = (value) => {
  const status = String(value).toLowerCase();

  let backgroundColor = "#f1f5f9";
  let color = "#475569";

  if (status === "active") {
    backgroundColor = "#dcfce7";
    color = "#15803d";
  }

  if (status === "inactive") {
    backgroundColor = "#fee2e2";
    color = "#dc2626";
  }

  if (status === "pending") {
    backgroundColor = "#fef3c7";
    color = "#b45309";
  }

  return (
    <Chip
      label={String(value)}
      size="small"
      sx={{
        height: "26px",
        backgroundColor,
        color,
        fontSize: "0.7rem",
        fontWeight: 600,
        textTransform: "capitalize",

        "& .MuiChip-label": {
          padding: "0 10px",
        },
      }}
    />
  );
};

// =====================================================
// ROLE BADGE
// =====================================================

const renderRole = (value) => {
  const role = String(value).toLowerCase();

  let backgroundColor = "#f1f5f9";
  let color = "#475569";

  if (role === "admin") {
    backgroundColor = "#ede9fe";
    color = "#7c3aed";
  }

  if (role === "staff") {
    backgroundColor = "#dbeafe";
    color = "#2563eb";
  }

  if (role === "manager") {
    backgroundColor = "#fef3c7";
    color = "#b45309";
  }

  return (
    <Chip
      label={String(value)}
      size="small"
      sx={{
        height: "26px",
        backgroundColor,
        color,
        fontSize: "0.7rem",
        fontWeight: 600,
        textTransform: "capitalize",

        "& .MuiChip-label": {
          padding: "0 10px",
        },
      }}
    />
  );
};

// =====================================================
// TABLE HEADER
// =====================================================

function fixedHeaderContent(headers) {
  return (
    <TableRow>
      {headers.map((col) => (
        <TableCell
          key={col.key}
          variant="head"
          align={col.numeric ? "right" : "left"}
          sx={{
            width: col.width,

            backgroundColor: "#f8fafc",

            color: "#334155",

            fontWeight: 700,

            fontSize: "0.75rem",

            padding: "13px 16px",

            borderBottom: "1px solid #e2e8f0",

            whiteSpace: "nowrap",

            position: "relative",

            zIndex: 2,
          }}
        >
          {col.label}
        </TableCell>
      ))}
    </TableRow>
  );
}

//=============================================
//REUSABLE TABLE CELL FUNCTION
//=============================================

const tableCellFunc = (col, row, selectedItem, content) => {
  // const value = row[col.key];
  return (
    <TableCell
      key={col.key}
      onClick={selectedItem ? (e) => selectedItem(e, row) : undefined}
      sx={{
        padding: "12px 16px",

        borderBottom: "1px solid #f1f5f9",

        cursor: selectedItem ? "pointer" : "default",

        "&:hover": selectedItem
          ? {
              backgroundColor: "#f8fafc",
            }
          : {},
      }}
    >
      {content}
    </TableCell>
  );
};

// =====================================================
// TABLE ROW
// =====================================================

function rowContent(_index, row, headers, selectedItem) {
  return (
    <React.Fragment>
      {headers.map((col) => {
        const value = row[col.key];

        // -----------------------------------------------
        // Status
        // -----------------------------------------------

        if (col.key === "status") {
          return tableCellFunc(col, row, selectedItem, renderStatus(value));
        }

        // -----------------------------------------------
        // Role
        // -----------------------------------------------

        if (col.key === "role") {
          return tableCellFunc(col, row, selectedItem, renderRole(value));
        }

        // -----------------------------------------------
        // Stock Status
        // -----------------------------------------------
        if (col.key === "Stock Status" || col.key === "stockStatus") {
          return tableCellFunc(
            col,
            row,
            selectedItem,
            renderStockStatus(value),
          );
        }

        // -----------------------------------------------
        // Normal cell
        // -----------------------------------------------

        return (
          <TableCell
            key={col.key}
            align={col.numeric ? "right" : "left"}
            onClick={selectedItem ? (e) => selectedItem(e, row) : undefined}
            title={String(value ?? "")}
            sx={{
              padding: "12px 16px",

              fontSize: "0.75rem",

              color: col.key === "username" ? "#0f172a" : "#475569",

              fontWeight: col.key === "username" ? 600 : 400,

              borderBottom: "1px solid #f1f5f9",

              whiteSpace: "nowrap",

              overflow: "hidden",

              textOverflow: "ellipsis",

              cursor: selectedItem ? "pointer" : "default",

              "&:hover": selectedItem
                ? {
                    backgroundColor: "#f8fafc",
                  }
                : {},
            }}
          >
            {formatValue(col.key, value)}
          </TableCell>
        );
      })}
    </React.Fragment>
  );
}

// =====================================================
// REUSABLE TABLE
// =====================================================

export default function CustomizedTables({ props, selectedItem }) {
  // ===================================================
  // NO DATA
  // ===================================================

  if (!props || props.length === 0) {
    return (
      <div
        style={{
          width: "100%",

          minHeight: "200px",

          display: "flex",

          alignItems: "center",

          justifyContent: "center",

          color: "#64748b",

          fontSize: "0.85rem",
        }}
      >
        No records available
      </div>
    );
  }

  // ===================================================
  // HIDDEN FIELDS
  // ===================================================

  const hiddenFields = [
    // "_id",
    "__v",
  ];

  // ===================================================
  // BUILD HEADERS
  // ===================================================

  const headers = [
    ...Object.keys(props[0])
      .filter((key) => !hiddenFields.includes(key))
      .map((key) => {
        let width = 150;

        if (key === "username") {
          width = 130;
        }

        if (key === "email") {
          width = 220;
        }

        if (key === "firstName" || key === "lastName") {
          width = 130;
        }

        if (key === "role") {
          width = 110;
        }

        if (key === "status") {
          width = 110;
        }

        if (key === "createdAt" || key === "updatedAt") {
          width = 150;
        }

        return {
          key,
          label: formatHeader(key),
          numeric: false,
          width,
        };
      }),
  ];

  // ===================================================
  // RENDER
  // ===================================================

  return (
    <div
      style={{
        width: "100%",

        height: "600px",

        minHeight: "300px",

        overflow: "hidden",
      }}
    >
      <TableVirtuoso
        data={props}
        components={VirtuosoTableComponents}
        fixedHeaderContent={() => fixedHeaderContent(headers)}
        itemContent={(index, row) =>
          rowContent(index, row, headers, selectedItem)
        }
        style={{
          width: "100%",
          height: "100%",
        }}
      />
    </div>
  );
}
