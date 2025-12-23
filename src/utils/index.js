import { toast } from "react-toastify";
import * as XLSX from "xlsx";
export const filetypes = [
  {
    label: "JPEG ",
    value: "image/jpeg",
    extensions: [".jpeg"],
  },

  {
    label: "PNG",
    value: "image/png",
    extensions: [".png"],
  },
  {
    label: "PDF",
    value: "application/pdf",
    extensions: [".pdf"],
  },
  {
    label: "Word",
    value:
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    extensions: [".doc", ".docx"],
  },
  {
    label: "Excel",
    value: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    extensions: [".xls", ".xlsx"],
  },
];

export const filetypeMap = Object.fromEntries(
  filetypes.map((f) => [f.value, f])
);

export const assignrole = [
  { label: "Role", value: 1 },
  { label: "User", value: 2 },
];

export const handleFileDownload = (data, fileName, merges = []) => {
  let worksheet;
  if (Array.isArray(data) && data.length > 0 && Array.isArray(data[0])) {
    worksheet = XLSX.utils.aoa_to_sheet(data);

    ["A1", "A2", "A3", "A4"].forEach((cell) => {
      if (worksheet[cell]) {
        worksheet[cell].s = {
          font: { bold: true },
        };
      }
    });

    if (merges.length > 0) {
      worksheet["!merges"] = merges;

      merges.forEach((merge) => {
        const cellRef = XLSX.utils.encode_cell({ r: merge.s.r, c: merge.s.c });
        if (worksheet[cellRef]) {
          worksheet[cellRef].s = {
            ...(worksheet[cellRef].s || {}),
            alignment: { horizontal: "center", vertical: "center" },
          };
        }
      });
    }
  } else {
    worksheet = XLSX.utils.json_to_sheet(data);
    ["A1", "B1", "C1", "D1", "E1", "F1"].forEach((cell) => {
      if (worksheet[cell]) {
        worksheet[cell].s = { font: { bold: true } };
      }
    });
  }
  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");
  XLSX.writeFile(workbook, `${fileName}.xlsx`);
};

// export const handleFileDownload = (file, fileName) => {
//   const worksheet = XLSX.utils.json_to_sheet(file);
//   const workbook = XLSX.utils.book_new();
//   XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");
//   XLSX.writeFile(workbook, `${fileName}.xlsx`);
// };

export function downloadExcel(attachment) {
  const linkSource = `data:application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;base64,${attachment}`;
  const downloadLink = document.createElement("a");
  const fileName = `excel.xlsx`;

  downloadLink.href = linkSource;
  downloadLink.download = fileName;
  downloadLink.click();
}

export function add3Dots(string, limit) {
  var dots = "...";
  if (string?.length > limit) {
    string = string?.substring(0, limit) + dots;
  }

  return string;
}

export function validateFile(file, acceptedTypes, acceptedExtensions = []) {
  if (!file) {
    toast.error("No file selected");
    return false;
  }

  const allowedMimeTypes = acceptedTypes
    .split(",")
    .map((type) => type.trim().toLowerCase());

  const fileType = file.type.toLowerCase();
  const fileName = file.name.toLowerCase();

  const hasValidMime = allowedMimeTypes.some((allowed) => {
    if (allowed.endsWith("/*")) {
      const baseType = allowed.split("/")[0];
      return fileType.startsWith(baseType + "/");
    }
    return fileType === allowed;
  });

  const hasValidExtension = acceptedExtensions.some((ext) =>
    fileName.endsWith(ext.toLowerCase())
  );

  if (!hasValidMime || !hasValidExtension) {
    toast.error("Invalid file type");
    return false;
  }

  return true;
}

export const formatLabel = (key) => {
  return key
    .replace(/([A-Z])/g, " $1")
    .replace(/^./, (str) => str?.toUpperCase());
};

export const validateEmptyObject = (obj) => {
  if (!obj || typeof obj !== "object") {
    throw new Error("Invalid object provided.");
  }

  for (let key in obj) {
    const value = obj[key];

    if (
      value === null ||
      value === undefined ||
      (typeof value === "string" && value.trim() === "")
    ) {
      toast.error(`Please enter ${formatLabel ? formatLabel(key) : key}`);
      throw new Error(`Please enter ${formatLabel ? formatLabel(key) : key}`);
    }
  }

  return obj;
};

export const SelectAllOptions = (selected, optionsList, dataArray) => {
  let temp = [];
  const isSelectAll = selected?.some((option) => option?.value === "*");

  if (isSelectAll) {
    const alreadyAllSelected = dataArray?.length === optionsList?.length - 1;
    if (alreadyAllSelected) {
      temp = [];
    } else {
      temp = optionsList?.slice(1)?.map((item) => item?.value);
    }
  } else {
    temp = selected?.map((item) => item.value) || [];
  }

  return temp;
};
