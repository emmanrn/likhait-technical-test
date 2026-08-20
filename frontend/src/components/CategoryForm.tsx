// category form nested inside the expense form
import { TextField, Button } from "../vibes";
import { CategoryFormData } from "../types";
import { useCategoriesForm } from "../hooks/useCategoriesForm";

interface CategoryFormProps {
  initialData?: Partial<CategoryFormData>;
  onSubmit: (data: CategoryFormData) => Promise<void>;
  onCancel?: () => void;
  submitLabel?: string;
}

export function CategoryForm({
  initialData,
  onSubmit,
  onCancel,
  submitLabel = "Add Category",
}: CategoryFormProps) {
  const { categoryData, errors, isSubmitting, handleChange, handleSubmit } =
    useCategoriesForm({
      initialData,
      onSubmit,
    });
  const formStyle: React.CSSProperties = {
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
  };

  const buttonGroupStyle: React.CSSProperties = {
    display: "flex",
    gap: "0.5rem",
    marginTop: "0.5rem",
  };

  return (
    // this is a div because you can't have a form withing a form
    // nothing much changes but now handleSubmit is now an onClick
    <div style={formStyle}>
      <TextField
        label="Category"
        type="text"
        placeholder="Enter category name"
        value={categoryData.name}
        onChange={(e) => handleChange("name", e.target.value)}
        error={errors.name}
        required
      />

      <div style={buttonGroupStyle}>
        <Button
          type="button"
          variant="primary"
          disabled={isSubmitting}
          fullWidth
          onClick={handleSubmit}
        >
          {isSubmitting ? "Submitting..." : submitLabel}
        </Button>
        {onCancel && (
          <Button
            type="button"
            variant="secondary"
            onClick={onCancel}
            disabled={isSubmitting}
          >
            Cancel
          </Button>
        )}
      </div>
    </div>
  );
}
