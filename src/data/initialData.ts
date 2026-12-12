import {
  CalendarEvent,
  ClosedShift,
  CourtesyRecord,
  PayrollRecord,
  Product,
  SaleRecord,
  StockRestockRecord,
} from '../types';

/**
 * Production-ready clean initial state.
 * Contains zero demo inventory, events, sales, shifts, or movements.
 */
export function buildInitialData() {
  const products: Product[] = [];
  const events: CalendarEvent[] = [];
  const sales: SaleRecord[] = [];
  const courtesies: CourtesyRecord[] = [];
  const closedShifts: ClosedShift[] = [];
  const payroll: PayrollRecord[] = [];
  const restocks: StockRestockRecord[] = [];

  return {
    products,
    events,
    sales,
    courtesies,
    closedShifts,
    payroll,
    restocks,
    exchangeBufferBs: 0,
  };
}
