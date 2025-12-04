import { useState, useMemo, useRef, forwardRef, useImperativeHandle } from "react";
import { useNavigate } from "react-router-dom";
import { AgGridReact } from "ag-grid-react";
import {
  AllCommunityModule,
  type ColDef,
  type Theme,
  type RowDoubleClickedEvent,
  themeQuartz,
  ModuleRegistry,
} from "ag-grid-community";
import type { Book } from "../types/book";

ModuleRegistry.registerModules([AllCommunityModule]);

const myTheme = themeQuartz.withParams({
  spacing: 12,
  textColor: "#dcdcdc",
  headerBackgroundColor: "#1d1d1d",
  accentColor: "#1d1d1d",
  backgroundColor: "#141414",
  borderColor: "transparent",
});

type IRow = Book;

interface BookTableProps {
  books: Book[];
}

export interface BookTableRef {
  setQuickFilter: (searchValue: string) => void;
}

const BookTable = forwardRef<BookTableRef, BookTableProps>(({ books }, ref) => {
  const gridRef = useRef<AgGridReact>(null);
  const navigate = useNavigate();

  const [colDefs] = useState<ColDef<IRow>[]>([
    { field: "id", hide: true },
    { field: "title" },
    { field: "author" },
    { field: "genre" },
    {
      field: "averageRating",
      headerName: "Rating",
      valueFormatter: (params) => {
        return params.value ? params.value.toString() : "N/A";
      },
    },
  ]);

  const defaultColDef: ColDef = {
    flex: 1,
  };

  const theme = useMemo<Theme | "legacy">(() => {
    return myTheme;
  }, []);

  const handleRowDoubleClicked = (event: RowDoubleClickedEvent<IRow>) => {
    const bookId = event.data?.id;
    if (bookId) {
      navigate(`/book/${bookId}`);
    }
  };

  // Expose method to parent component
  useImperativeHandle(ref, () => ({
    setQuickFilter: (searchValue: string) => {
      gridRef.current?.api.setGridOption("quickFilterText", searchValue);
    },
  }));

  return (
    <div style={{ width: "100%", height: "80vh" }}>
      <AgGridReact
        rowData={books}
        columnDefs={colDefs}
        defaultColDef={defaultColDef}
        onRowDoubleClicked={handleRowDoubleClicked}
        pagination={true}
        paginationPageSize={20}
        paginationPageSizeSelector={false}
        theme={theme}
        ref={gridRef}
        rowStyle={{ cursor: "pointer" }}
      />
    </div>
  );
});

BookTable.displayName = "BookTable";

export default BookTable;
