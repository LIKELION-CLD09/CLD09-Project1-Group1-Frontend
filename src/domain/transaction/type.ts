/**
 * 거래 유형
 */
export enum TransactionType {
  INCOME = "INCOME",
  EXPENSES = "EXPENSES",
}

export class TransactionTypeHelper {
  static toLabel(type: TransactionType) {
    return type === TransactionType.INCOME ? "수입" : "지출";
  }
}
