import FieldRenderer from "./FieldRenderer";
import { addItem, updateItem, removeItem } from "../services/formArrayServices";

const DynamicSectionRenderer = ({
  title,
  sectionKey,
  config,
  formData,
  setFormData,
}) => {
  return (
    <section className="space-y-6">
      <h2 className="text-xl font-semibold border-b pb-2">{title}</h2>

      {formData[sectionKey].map((item, index) => (
        <div key={index} className="border p-4 rounded-lg space-y-3">
          <div className="grid md:grid-cols-2 gap-4">
            {config.fields.map((field) => (
              <FieldRenderer
                key={field.name}
                field={field}
                value={item[field.name]}
                onChange={(val) =>
                  updateItem(
                    formData,
                    setFormData,
                    sectionKey,
                    index,
                    field.name,
                    val
                  )
                }
              />
            ))}
          </div>

          <button
            type="button"
            className="text-red-500"
            onClick={() =>
              removeItem(formData, setFormData, sectionKey, index)
            }
          >
            Remove
          </button>
        </div>
      ))}

      <button
        type="button"
        className="px-4 py-2 bg-blue-600 text-white rounded"
        onClick={() =>
          addItem(formData, setFormData, sectionKey, config.template)
        }
      >
        + Add {title}
      </button>
    </section>
  );
};

export default DynamicSectionRenderer;