"use client";

// The sheet is the browser's own print output, so the button only asks the
// browser for its print dialog: the student picks "حفظ كـ PDF" there and keeps
// the chapter. Nothing is generated on a server, and the file costs nothing.

export default function DruckKnopf() {
  return (
    <button type="button" onClick={() => window.print()} className="pdf-print">
      اطبع أو احفظ PDF
    </button>
  );
}
