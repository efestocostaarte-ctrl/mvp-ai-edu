import React from "react";

export default function PowerBIEmbed({ reportId }) {
  if (!reportId) return null;
  return (
    <iframe
      width="100%"
      height="600"
      src={`https://app.powerbi.com/view?r=${reportId}`}
      frameBorder="0"
      allowFullScreen={true}
      title="Power BI Report"
    ></iframe>
  );
}
