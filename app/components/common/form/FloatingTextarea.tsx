import type { UseFormRegisterReturn } from "react-hook-form";
import FieldError from "./FieldError";
import { controlBase, fieldTones, labelBase, type FieldTone } from "./fieldStyles";

type Props = {
  id: string;
  label: string;
  registration: UseFormRegisterReturn;
  error?: string;
  rows?: number;
  maxRows?: number;
  tone?: FieldTone;
  className?: string;
};

const FloatingTextarea = ({ id, label, registration, error, rows = 1, maxRows = 3, tone = "dark", className = "" }: Props) => {
  const styles = fieldTones[tone];
  const errorId = `${id}-error`;

  return (
    <div className={`relative pt-20 ${className}`}>
      <textarea
        id={id}
        rows={rows}
        placeholder=" "
        aria-invalid={Boolean(error)}
        aria-describedby={errorId}
        {...registration}
        className={`${controlBase} pt-0! field-sizing-content resize-none overflow-y-auto ${styles.control} ${error ? styles.invalid : ""}`}
        style={{ minHeight: `calc(${rows}lh + 10px)`, maxHeight: `calc(${maxRows}lh + 10px)` }}
      />
      <label htmlFor={id} className={`${labelBase} ${styles.label}`}>
        {label}
      </label>
      <FieldError id={errorId} message={error} className={styles.error} />
    </div>
  );
};

export default FloatingTextarea;
