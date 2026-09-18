import * as React from "react";

import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";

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
      sx={{
        width: "100%",
        height: "100%",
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
    />
  )),

  TableRow,

  TableBody: React.forwardRef((props, ref) => (
    <TableBody
      {...props}
      ref={ref}
    />
  )),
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
            backgroundColor: "#ffffff",
            color: "#334155",
            fontWeight: 700,
            fontSize: "0.75rem",
            borderBottom: "1px solid #e2e8f0",
            whiteSpace: "nowrap",
          }}
        >
          {col.label}
        </TableCell>

      ))}

    </TableRow>
  );
}


// =====================================================
// TABLE ROW
// =====================================================

function rowContent(
  _index,
  row,
  headers,
  selectedItem
) {

  return (
    <React.Fragment>

      {headers.map((col) => (

        <TableCell
          key={col.key}
          align={col.numeric ? "right" : "left"}
          onClick={
            selectedItem
              ? (e) => selectedItem(e, row)
              : undefined
          }
          sx={{
            cursor: selectedItem ? "pointer" : "default",

            fontSize: "0.75rem",

            color: "#475569",

            borderBottom: "1px solid #f1f5f9",

            padding: "12px 16px",

            whiteSpace: "nowrap",

            overflow: "hidden",

            textOverflow: "ellipsis",

            "&:hover": selectedItem
              ? {
                  backgroundColor: "#f8fafc",
                }
              : {},
          }}
        >
          {row[col.key]}

        </TableCell>

      ))}

    </React.Fragment>
  );
}


// =====================================================
// REUSABLE TABLE
// =====================================================

export default function CustomizedTables({
  props,
  selectedItem,
}) {

  // No data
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
  // BUILD TABLE HEADERS
  // ===================================================

  const headers = Object.keys(props[0]).map((key) => ({

    key,

    label: key
      .replace(/([A-Z])/g, " $1")
      .replace(/^./, (str) => str.toUpperCase()),

    numeric: false,

    width: 150,

  }));


  // ===================================================
  // RENDER
  // ===================================================

  return (

    <div
      style={{
        width: "100%",

        height: "450px",

        minHeight: "300px",

        overflow: "hidden",
      }}
    >

      <TableVirtuoso

        data={props}

        components={VirtuosoTableComponents}

        fixedHeaderContent={() =>
          fixedHeaderContent(headers)
        }

        itemContent={(index, row) =>
          rowContent(
            index,
            row,
            headers,
            selectedItem
          )
        }

        style={{
          width: "100%",
          height: "100%",
        }}

      />

    </div>

  );
}