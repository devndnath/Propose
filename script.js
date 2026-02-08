function doPost(e) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
  const data = JSON.parse(e.postData.contents);

  sheet.appendRow([
    new Date(),
    data.answer,
    data.device
  ]);

  MailApp.sendEmail(
    "nishandebnath.info@gmail.com",
    "💍 PROPOSAL RESPONSE RECEIVED",
    `
She responded!

Answer: ${data.answer}
Time: ${new Date()}
Device: ${data.device}
`
  );

  return ContentService
    .createTextOutput("SUCCESS")
    .setMimeType(ContentService.MimeType.TEXT);
}
