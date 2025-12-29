"use client";

import {
  TextField as AriaTextField,
  TextArea as AriaTextArea,
  type TextFieldProps as AriaTextFieldProps,
  type ValidationResult,
} from "react-aria-components";
import { Label, FieldError, Description } from "./Form";

export interface TextAreaFieldProps
  extends Omit<AriaTextFieldProps, "children"> {
  label?: string;
  description?: string;
  errorMessage?: string | ((validation: ValidationResult) => string);
  placeholder?: string;
  className?: string;
}

export function TextArea({
  label,
  description,
  errorMessage,
  placeholder,
  className,
  ...props
}: TextAreaFieldProps) {
  return (
    <AriaTextField {...props}>
      <Label>{label}</Label>
      <AriaTextArea
        className={`react-aria-TextArea inset ${className ?? ""}`}
        placeholder={placeholder}
      />
      {description && <Description>{description}</Description>}
      <FieldError>{errorMessage}</FieldError>
    </AriaTextField>
  );
}
