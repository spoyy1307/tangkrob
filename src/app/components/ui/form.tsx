import * as React from "react";
import { View, Text, StyleSheet, ViewProps, TextProps } from "react-native";
import {
  Controller,
  FormProvider,
  useFormContext,
  useFormState,
  type ControllerProps,
  type FieldPath,
  type FieldValues,
} from "react-hook-form";

// 1. Form Root
const Form = FormProvider;

// 2. FormField Context & Component
type FormFieldContextValue<
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
> = {
  name: TName;
};

const FormFieldContext = React.createContext<FormFieldContextValue>(
  {} as FormFieldContextValue
);

const FormField = <
  TFieldValues extends FieldValues = FieldValues,
  TName extends FieldPath<TFieldValues> = FieldPath<TFieldValues>,
>({
  ...props
}: ControllerProps<TFieldValues, TName>) => {
  return (
    <FormFieldContext.Provider value={{ name: props.name }}>
      <Controller {...props} />
    </FormFieldContext.Provider>
  );
};

// 3. Hook สำหรับดึงสถานะ Error ของ Field
const useFormField = () => {
  const fieldContext = React.useContext(FormFieldContext);
  const itemContext = React.useContext(FormItemContext);
  const { getFieldState, formState: fullFormState } = useFormContext();

  const fieldState = getFieldState(fieldContext.name, fullFormState);

  if (!fieldContext) {
    throw new Error("useFormField should be used within <FormField>");
  }

  const { id } = itemContext;

  return {
    id,
    name: fieldContext.name,
    ...fieldState,
  };
};

// 4. FormItem - ตัวหุ้มแต่ละ Input
type FormItemContextValue = { id: string };
const FormItemContext = React.createContext<FormItemContextValue>({} as FormItemContextValue);

function FormItem({ style, ...props }: ViewProps) {
  const id = React.useId();
  return (
    <FormItemContext.Provider value={{ id }}>
      <View style={[styles.item, style]} {...props} />
    </FormItemContext.Provider>
  );
}

// 5. FormLabel - หัวข้อ Input
function FormLabel({ style, children, ...props }: TextProps) {
  const { error } = useFormField();
  return (
    <Text 
      style={[styles.label, !!error && styles.labelError, style]} 
      {...props}
    >
      {children}
    </Text>
  );
}

// 6. FormControl - ตัวส่งต่อ Ref (ใน Native มักจะใช้ครอบ Input ตรงๆ)
function FormControl({ children }: { children: React.ReactElement }) {
  // ใน Native เรามักจะไม่ใช้ Slot แบบ Web แต่จะ Render Children ตรงๆ
  return <>{children}</>;
}

// 7. FormDescription - คำอธิบายเพิ่มเติม
function FormDescription({ style, children, ...props }: TextProps) {
  return (
    <Text style={[styles.description, style]} {...props}>
      {children}
    </Text>
  );
}

// 8. FormMessage - แสดงข้อความ Error
function FormMessage({ style, children, ...props }: TextProps) {
  const { error } = useFormField();
  const body = error ? String(error?.message ?? "") : children;

  if (!body) return null;

  return (
    <Text style={[styles.message, style]} {...props}>
      {body}
    </Text>
  );
}

const styles = StyleSheet.create({
  item: {
    gap: 6, // grid gap-2
    marginBottom: 16,
    width: "100%",
  },
  label: {
    fontSize: 14,
    fontWeight: "500",
    color: "#18181b", // text-foreground
  },
  labelError: {
    color: "#ef4444", // text-destructive
  },
  description: {
    fontSize: 12,
    color: "#71717a", // text-muted-foreground
  },
  message: {
    fontSize: 12,
    fontWeight: "500",
    color: "#ef4444", // text-destructive
  },
});

export {
  useFormField,
  Form,
  FormItem,
  FormLabel,
  FormControl,
  FormDescription,
  FormMessage,
  FormField,
};