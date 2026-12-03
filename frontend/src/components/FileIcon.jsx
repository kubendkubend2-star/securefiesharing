import { File, FileText, Image } from "lucide-react";

const FileIcon = ({ extension, size = 19 }) => {
  const ext = (extension || "").toLowerCase();

  if ([".jpg", ".jpeg", ".png"].includes(ext)) {
    return <Image size={size} />;
  }

  if ([".pdf", ".docx", ".txt"].includes(ext)) {
    return <FileText size={size} />;
  }

  return <File size={size} />;
};

export default FileIcon;
