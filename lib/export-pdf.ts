export const exportToPDF = (elementId: string, title: string = "Job-Description") => {
  const element = document.getElementById(elementId);
  if (!element) {
    console.error(`Element with id ${elementId} not found`);
    return;
  }

  const iframe = document.createElement("iframe");
  iframe.style.position = "fixed";
  iframe.style.right = "0";
  iframe.style.bottom = "0";
  iframe.style.width = "0";
  iframe.style.height = "0";
  iframe.style.border = "0";
  document.body.appendChild(iframe);

  const style = `
    <style>
      body {
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
        color: #000;
        background: #fff;
        line-height: 1.6;
        padding: 40px;
        max-width: 800px;
        margin: 0 auto;
      }
      h1, h2, h3, h4 { 
        color: #111; 
        margin-top: 1.5em; 
        margin-bottom: 0.5em; 
        font-weight: 600;
      }
      h1 { font-size: 28px; }
      h2 { font-size: 22px; border-bottom: 1px solid #eaeaea; padding-bottom: 0.3em; }
      h3 { font-size: 18px; }
      p { margin-bottom: 1em; }
      ul, ol { margin-bottom: 1em; padding-left: 2em; }
      li { margin-bottom: 0.3em; }
      strong { font-weight: 600; }
      
      @media print {
        @page { margin: 1.5cm; }
        body { padding: 0; max-width: none; }
      }
    </style>
  `;

  const doc = iframe.contentWindow?.document;
  if (!doc) {
    document.body.removeChild(iframe);
    return;
  }

  // Save original title to restore after printing
  const originalTitle = document.title;
  // Override document title so the browser print dialog uses it for the PDF filename
  document.title = title;

  doc.open();
  doc.write(`
    <!DOCTYPE html>
    <html>
      <head>
        <title>${title}</title>
        ${style}
      </head>
      <body>
        ${element.innerHTML}
      </body>
    </html>
  `);
  doc.close();

  iframe.contentWindow?.focus();
  setTimeout(() => {
    iframe.contentWindow?.print();
    // Restore original title right after the print dialog opens
    document.title = originalTitle;
    setTimeout(() => {
      document.body.removeChild(iframe);
    }, 1000);
  }, 250);
};
