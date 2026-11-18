export function formatPKR(value: number): string {
  return `Rs ${Math.round(value).toLocaleString('en-PK')}`
}
