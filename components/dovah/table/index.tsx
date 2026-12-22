import "./styles.css";
import { forwardRef, type HTMLAttributes, type TdHTMLAttributes, type ThHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export const DovahTable = forwardRef<HTMLTableElement, HTMLAttributes<HTMLTableElement>>(
  ({ className, ...props }, ref) => (
    <div className={cn("dov-table__wrap", "dov-panel")}>
      <table ref={ref} className={cn("dov-table", className)} {...props} />
    </div>
  )
);
DovahTable.displayName = "DovahTable";

export const DovahTableHeader = forwardRef<HTMLTableSectionElement, HTMLAttributes<HTMLTableSectionElement>>(
  ({ className, ...props }, ref) => <thead ref={ref} className={cn("dov-table__head", className)} {...props} />
);
DovahTableHeader.displayName = "DovahTableHeader";

export const DovahTableBody = forwardRef<HTMLTableSectionElement, HTMLAttributes<HTMLTableSectionElement>>(
  ({ className, ...props }, ref) => <tbody ref={ref} className={cn("dov-table__body", className)} {...props} />
);
DovahTableBody.displayName = "DovahTableBody";

export const DovahTableRow = forwardRef<HTMLTableRowElement, HTMLAttributes<HTMLTableRowElement>>(
  ({ className, ...props }, ref) => <tr ref={ref} className={cn("dov-table__row", className)} {...props} />
);
DovahTableRow.displayName = "DovahTableRow";

export const DovahTableHead = forwardRef<HTMLTableCellElement, ThHTMLAttributes<HTMLTableCellElement>>(
  ({ className, ...props }, ref) => (
    <th ref={ref} className={cn("dov-table__th dov-caps dov-engrave", className)} {...props} />
  )
);
DovahTableHead.displayName = "DovahTableHead";

export const DovahTableCell = forwardRef<HTMLTableCellElement, TdHTMLAttributes<HTMLTableCellElement>>(
  ({ className, ...props }, ref) => <td ref={ref} className={cn("dov-table__td", className)} {...props} />
);
DovahTableCell.displayName = "DovahTableCell";

/**
 * Journal-style table.
 *
 *   <DovahTable>
 *     <DovahTableHeader>…</DovahTableHeader>
 *     <DovahTableBody>
 *       <DovahTableRow>
 *         <DovahTableCell>Iron Sword</DovahTableCell>
 *         <DovahTableCell className="dov-table__num">14</DovahTableCell>
 *       </DovahTableRow>
 *     </DovahTableBody>
 *   </DovahTable>
 */
export const DovahTableCaption = forwardRef<HTMLTableCaptionElement, HTMLAttributes<HTMLTableCaptionElement>>(
  ({ className, ...props }, ref) => (
    <caption ref={ref} className={cn("dov-table__caption dov-caps", className)} {...props} />
  )
);
DovahTableCaption.displayName = "DovahTableCaption";