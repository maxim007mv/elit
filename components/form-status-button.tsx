"use client";

import { useFormStatus } from "react-dom";

type FormStatusButtonProps = {
  idleLabel: string;
  pendingLabel: string;
  className?: string;
};

export function FormStatusButton({
  idleLabel,
  pendingLabel,
  className,
}: FormStatusButtonProps) {
  const { pending } = useFormStatus();

  return (
    <button className={className} type="submit" disabled={pending}>
      {pending ? pendingLabel : idleLabel}
    </button>
  );
}
