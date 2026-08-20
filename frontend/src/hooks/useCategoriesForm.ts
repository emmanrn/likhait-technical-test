// custom hook for managing category form state and validation
import { useState } from "react";
import { CategoryFormData } from "../types";

interface UseCategoriesFormProps {
  initialData?: Partial<CategoryFormData>;
  onSubmit: (data: CategoryFormData) => Promise<void>;
}

// i mostly just copied from the useExpenseForm but changed some stuff to fit category
export function useCategoriesForm({
  initialData,
  onSubmit,
}: UseCategoriesFormProps) {
  const [categoryData, setCategoryData] = useState<CategoryFormData>({
    id: initialData?.id || 0,
    name: initialData?.name || "",
  });
  const [errors, setErrors] = useState<Partial<CategoryFormData>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (field: keyof CategoryFormData, value: string) => {
    setCategoryData((prev) => ({ ...prev, [field]: value }));
    // Clear error for this field when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<CategoryFormData> = {};

    if (!categoryData.name.trim()) {
      newErrors.name = "Name must be filled";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmit(categoryData);
      // Reset form on success
      setCategoryData({
        id: initialData?.id || 0,
        name: initialData?.name || "",
      });
      setErrors({});
    } catch (error) {
      console.error("Category submission error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setCategoryData({
      id: initialData?.id || 0,
      name: initialData?.name || "",
    });
    setErrors({});
  };

  return {
    categoryData,
    errors,
    isSubmitting,
    handleChange,
    handleSubmit,
    resetForm,
  };
}
