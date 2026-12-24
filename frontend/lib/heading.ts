export function headingId(title: string) {
  return "section-" + title.toLowerCase().replace(/[^\p{L}\d]+/gu, "-").replace(/-$/, "");
}
