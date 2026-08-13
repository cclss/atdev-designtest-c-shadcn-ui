"use client"

import { useState, type FormEvent } from "react"
import { useRouter } from "next/navigation"

import {
  validateNewEmployeeForm,
  type NewEmployeeFormErrors,
  type NewEmployeeFormInput,
} from "@/app/(offboarding)/admin/new/lib/validate"
import { useOffboardingData } from "@/lib/offboarding/data-context"
import { Button } from "@/registry/new-york-v4/ui/button"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/registry/new-york-v4/ui/field"
import { Input } from "@/registry/new-york-v4/ui/input"

const EMPTY_INPUT: NewEmployeeFormInput = {
  name: "",
  department: "",
  lastWorkingDay: "",
}

/**
 * 신규 퇴사자 등록 폼: 이름/소속/마지막 근무일을 입력받아 공유 store
 * (useOffboardingData().addEmployee)에 추가한다. 성공하면 목록(/admin)으로
 * 이동한다 — 같은 Provider 아래이므로 새로고침 없이 새 항목이 보인다.
 */
export function NewEmployeeForm() {
  const router = useRouter()
  const { addEmployee } = useOffboardingData()
  const [input, setInput] = useState<NewEmployeeFormInput>(EMPTY_INPUT)
  const [errors, setErrors] = useState<NewEmployeeFormErrors>({})

  function handleChange<Key extends keyof NewEmployeeFormInput>(
    key: Key,
    value: string
  ) {
    setInput((current) => ({ ...current, [key]: value }))
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const validationErrors = validateNewEmployeeForm(input)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    addEmployee({
      name: input.name.trim(),
      department: input.department.trim(),
      lastWorkingDay: input.lastWorkingDay,
    })
    router.push("/admin")
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <FieldGroup>
        <Field data-invalid={errors.name ? true : undefined}>
          <FieldLabel htmlFor="name">이름</FieldLabel>
          <Input
            id="name"
            name="name"
            autoFocus
            value={input.name}
            onChange={(event) => handleChange("name", event.target.value)}
            aria-invalid={errors.name ? true : undefined}
            required
          />
          {errors.name ? <FieldError>{errors.name}</FieldError> : null}
        </Field>
        <Field data-invalid={errors.department ? true : undefined}>
          <FieldLabel htmlFor="department">소속</FieldLabel>
          <Input
            id="department"
            name="department"
            value={input.department}
            onChange={(event) =>
              handleChange("department", event.target.value)
            }
            aria-invalid={errors.department ? true : undefined}
            required
          />
          {errors.department ? (
            <FieldError>{errors.department}</FieldError>
          ) : null}
        </Field>
        <Field data-invalid={errors.lastWorkingDay ? true : undefined}>
          <FieldLabel htmlFor="lastWorkingDay">마지막 근무일</FieldLabel>
          <Input
            id="lastWorkingDay"
            name="lastWorkingDay"
            type="date"
            value={input.lastWorkingDay}
            onChange={(event) =>
              handleChange("lastWorkingDay", event.target.value)
            }
            aria-invalid={errors.lastWorkingDay ? true : undefined}
            required
          />
          {errors.lastWorkingDay ? (
            <FieldError>{errors.lastWorkingDay}</FieldError>
          ) : null}
        </Field>
        <Field>
          <Button type="submit">등록</Button>
        </Field>
      </FieldGroup>
    </form>
  )
}
