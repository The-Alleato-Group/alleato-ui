"use client";

import { TooltipProvider } from "../components/tooltip";
import {
  TableHostProvider,
  type TableHost,
  type UnifiedTablePreferences,
} from "./table-host";
import {
  UnifiedTablePage,
  type UnifiedTableFeatures,
  type UnifiedTablePageProps,
} from "./unified-table-page";

type ReadOnlyFeatures = Pick<
  UnifiedTableFeatures,
  | "enableSorting"
  | "enablePagination"
  | "enableSearch"
  | "enableFilters"
  | "enableColumnToggle"
  | "enableColumnReorder"
  | "enableColumnPinning"
>;

export type ReadOnlyTableProps<T> = Pick<
  UnifiedTablePageProps<T>,
  | "toolbar"
  | "data"
  | "sorting"
  | "emptyState"
  | "pagination"
  | "layout"
  | "topContent"
  | "persistentTopContent"
> & {
  title: string;
  table: Pick<
    UnifiedTablePageProps<T>["table"],
    "columns" | "getRowId" | "onRowClick" | "mobileColumnIds" | "density"
  >;
  features?: ReadOnlyFeatures;
};

const preferences: UnifiedTablePreferences = {};
const host: TableHost = {
  PageHeader: () => null,
  PageTabs: () => null,
  HeaderActions: () => null,
  SectionRuleHeading: ({ label, className }) => (
    <h2 className={className}>{label}</h2>
  ),
  BulkEditDialog: () => null,
  TableViewsMenu: () => null,
  useTableSidePanelController: () => ({
    width: 420,
    collapsed: false,
    onToggleCollapsed: () => {},
    onResizeStart: () => {},
  }),
  readUnifiedTablePreferences: () => preferences,
  saveUnifiedTablePreferences: () => {},
  storage: {
    getItem: (key) =>
      typeof window === "undefined" ? null : window.localStorage.getItem(key),
    setItem: (key, value) => {
      if (typeof window !== "undefined") window.localStorage.setItem(key, value);
    },
  },
  reportNonCriticalFailure: ({ operation, error }) => console.warn(operation, error),
  toast: { success: () => {}, error: () => {} },
};

/** Use the shared table inside an existing report, with navigation and data supplied by the consumer. */
export function ReadOnlyTable<T>({ title, table, features, ...props }: ReadOnlyTableProps<T>) {
  return (
    <TooltipProvider>
      <TableHostProvider host={host}>
        <UnifiedTablePage
          {...props}
          header={{ title, hidden: true }}
          table={{ ...table, detailPresentation: "page" }}
          features={{
            ...features,
            enableViews: false,
            enableExport: false,
            enableBulkDelete: false,
            enableBulkEdit: false,
            enableRowSelection: false,
            enableRowActions: false,
            enableRowReorder: false,
            enableInlineEditing: false,
          }}
        />
      </TableHostProvider>
    </TooltipProvider>
  );
}
