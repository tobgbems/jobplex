"use client";

export default function DownloadResumeButton({ name }) {
  function downloadPlaceholder() {
    const fileName = `Resume-${name || "JobPlex"}.txt`;
    const content =
      "This is a placeholder resume download for JobPlex.\n\n" +
      "You can replace this with a real PDF later.\n";

    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
  }

  return (
    <button
      type="button"
      onClick={downloadPlaceholder}
      className="rounded-xl bg-[#F5A623] px-4 py-3 text-sm font-semibold text-[#0A2342] hover:opacity-95"
    >
      Download Resume
    </button>
  );
}

