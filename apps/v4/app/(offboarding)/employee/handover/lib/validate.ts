/**
 * Pure validation for the 인수인계 등록 form (/employee/handover).
 * 항목(description)과 대상자(recipient)는 필수, 메모(note)는 선택.
 */

export type HandoverFormInput = {
  description: string
  recipient: string
  note: string
}

export type HandoverFormErrors = Partial<
  Record<"description" | "recipient", string>
>

export function validateHandoverForm(
  input: HandoverFormInput
): HandoverFormErrors {
  const errors: HandoverFormErrors = {}

  if (input.description.trim() === "") {
    errors.description = "인계할 항목을 입력하세요."
  }
  if (input.recipient.trim() === "") {
    errors.recipient = "인계 대상자를 입력하세요."
  }

  return errors
}
