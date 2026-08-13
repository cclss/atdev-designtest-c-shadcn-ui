"use client"

import { useState, type FormEvent } from "react"

import {
  validateHandoverForm,
  type HandoverFormErrors,
  type HandoverFormInput,
} from "@/app/(offboarding)/employee/handover/lib/validate"
import { useOffboardingData } from "@/lib/offboarding/data-context"
import { Button } from "@/registry/new-york-v4/ui/button"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/registry/new-york-v4/ui/field"
import { Input } from "@/registry/new-york-v4/ui/input"
import { Textarea } from "@/registry/new-york-v4/ui/textarea"

const EMPTY_INPUT: HandoverFormInput = {
  description: "",
  recipient: "",
  note: "",
}

/**
 * 인수인계 등록 폼: 항목(description)/대상자(recipient)/메모(note)를 입력받아
 * useOffboardingData().addHandoverItem으로 추가한다. 같은 Provider 아래이므로
 * 제출 즉시 handover-list.tsx가 새로고침 없이 갱신된다.
 */
export function HandoverForm({ employeeId }: { employeeId: string }) {
  const { addHandoverItem } = useOffboardingData()
  const [input, setInput] = useState<HandoverFormInput>(EMPTY_INPUT)
  const [errors, setErrors] = useState<HandoverFormErrors>({})

  function handleChange<Key extends keyof HandoverFormInput>(
    key: Key,
    value: string
  ) {
    setInput((current) => ({ ...current, [key]: value }))
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const validationErrors = validateHandoverForm(input)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    addHandoverItem({
      employeeId,
      description: input.description.trim(),
      recipient: input.recipient.trim(),
      note: input.note.trim() === "" ? undefined : input.note.trim(),
    })
    setInput(EMPTY_INPUT)
    setErrors({})
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <FieldGroup>
        <Field data-invalid={errors.description ? true : undefined}>
          <FieldLabel htmlFor="description">인계 항목</FieldLabel>
          <Input
            id="description"
            name="description"
            placeholder="예: 노트북, 진행 중인 프로젝트 문서"
            value={input.description}
            onChange={(event) =>
              handleChange("description", event.target.value)
            }
            aria-invalid={errors.description ? true : undefined}
            required
          />
          {errors.description ? (
            <FieldError>{errors.description}</FieldError>
          ) : null}
        </Field>
        <Field data-invalid={errors.recipient ? true : undefined}>
          <FieldLabel htmlFor="recipient">인계 대상자</FieldLabel>
          <Input
            id="recipient"
            name="recipient"
            placeholder="예: 이서연"
            value={input.recipient}
            onChange={(event) =>
              handleChange("recipient", event.target.value)
            }
            aria-invalid={errors.recipient ? true : undefined}
            required
          />
          {errors.recipient ? (
            <FieldError>{errors.recipient}</FieldError>
          ) : null}
        </Field>
        <Field>
          <FieldLabel htmlFor="note">메모 (선택)</FieldLabel>
          <Textarea
            id="note"
            name="note"
            placeholder="전달 방법, 유의사항 등"
            value={input.note}
            onChange={(event) => handleChange("note", event.target.value)}
          />
        </Field>
        <Field>
          <Button type="submit">등록</Button>
        </Field>
      </FieldGroup>
    </form>
  )
}
