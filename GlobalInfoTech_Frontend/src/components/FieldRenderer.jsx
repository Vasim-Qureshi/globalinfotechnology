const FieldRenderer = ({ field, value, onChange }) => {
  switch (field.type) {
    case "text":
    case "number":
      return (
        <input
          type={field.type}
          placeholder={field.label}
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
          className="input"
        />
      );

    case "textarea":
      return (
        <textarea
          placeholder={field.label}
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
          className="input"
        />
      );

    case "file":
      return (
        <input
          type="file"
          multiple={field.multiple}
          onChange={(e) =>
            onChange(field.multiple ? [...e.target.files] : e.target.files[0])
          }
          className="input"
        />
      );

    default:
      return null;
  }
};

export default FieldRenderer;