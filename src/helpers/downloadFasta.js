export function downloadFASTA(displayName, text) {
  displayName ||= "";
  const fastaContent = `>${displayName}\n${text}`;
  const blob = new Blob([fastaContent], { type: "text/plain" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = `${displayName}.fasta`;
  a.click();

  URL.revokeObjectURL(url);
}

export function downloadTextFile(displayName, text) {
  displayName ||= "";
  const textContent = text;
  const blob = new Blob([textContent], { type: "text/plain" });
  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");
  a.href = url;
  a.download = `${displayName}.txt`;
  a.click();

  URL.revokeObjectURL(url);
}
