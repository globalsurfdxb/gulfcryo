import type { InputHTMLAttributes } from "react";
import type { UseFormRegisterReturn } from "react-hook-form";
import FieldError from "./FieldError";
import { controlBase, fieldTones, labelBase, type FieldTone } from "./fieldStyles";

type Props = {
  id: string;
  label: string;
  registration: UseFormRegisterReturn;
  error?: string;
  type?: InputHTMLAttributes<HTMLInputElement>["type"];
  autoComplete?: string;
  inputMode?: InputHTMLAttributes<HTMLInputElement>["inputMode"];
  tone?: FieldTone;
  className?: string;
};

const FloatingInput = ({ id, label, registration, error, type = "text", autoComplete, inputMode, tone = "dark", className = "" }: Props) => {
  const styles = fieldTones[tone];
  const errorId = `${id}-error`;

  return (
    <div className={`relative ${className}`}>
      <input
        id={id}
        type={type}
        placeholder=" "
        autoComplete={autoComplete}
        inputMode={inputMode}
        aria-invalid={Boolean(error)}
        aria-describedby={errorId}
        {...registration}
        className={`${controlBase} ${styles.control} ${error ? styles.invalid : ""}`}
      />
      <label htmlFor={id} className={`${labelBase} ${styles.label}`}>
        {label}
      </label>
      <FieldError id={errorId} message={error} className={styles.error} />
    </div>
  );
};

export default FloatingInput;
