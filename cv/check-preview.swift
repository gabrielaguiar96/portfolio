// Renders the CV PDF with macOS PDFKit (same engine as Preview) to catch Preview-only rendering bugs.
// Usage: swift cv/check-preview.swift cv/Gabriel-Aguiar-Fernandes-CV.pdf <outDir>
import PDFKit
import AppKit
let args = CommandLine.arguments
let doc = PDFDocument(url: URL(fileURLWithPath: args[1]))!
for i in 0..<doc.pageCount {
  let page = doc.page(at: i)!
  let img = page.thumbnail(of: NSSize(width: 850, height: 1202), for: .mediaBox)
  let rep = NSBitmapImageRep(data: img.tiffRepresentation!)!
  try! rep.representation(using: .png, properties: [:])!.write(to: URL(fileURLWithPath: "\(args[2])/page-\(i+1).png"))
}
print("pages", doc.pageCount)
