
function doPost(e) {
  const props = PropertiesService.getScriptProperties();
  const text = String(JSON.parse(e.postData.contents).text || "").slice(0, 1000);
  const res = UrlFetchApp.fetch(
    "https://api.telegram.org/bot" + props.getProperty("BOT_TOKEN") + "/sendMessage", {
      method: "post",
      payload: { chat_id: props.getProperty("CHAT_ID"), text: text },
      muteHttpExceptions: true
    });
  return ContentService.createTextOutput(JSON.stringify({ ok: res.getResponseCode() === 200 }))
    .setMimeType(ContentService.MimeType.JSON);
}
