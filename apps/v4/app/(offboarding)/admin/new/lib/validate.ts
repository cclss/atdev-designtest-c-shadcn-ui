/**
 * Pure validation for the 신규 퇴사자 등록 form (/admin/new).
 * No real backend/uniqueness checks — just required-field validation on the
 * three fields addEmployee() needs (name, department, lastWorkingDay).
 */

export type NewEmployeeFormInput = {
  name: string
  department: string
  lastWorkingDay: string
}

export type NewEmployeeFormErrors = Partial<
  Record<keyof NewEmployeeFormInput, string>
>

export function validateNewEmployeeForm(
  input: NewEmployeeFormInput
): NewEmployeeFormErrors {
  const errors: NewEmployeeFormErrors = {}

  if (input.name.trim() === "") {
    errors.name = "이름을 입력하세요."
  }
  if (input.department.trim() === "") {
    errors.department = "소속을 입력하세요."
  }
  if (input.lastWorkingDay.trim() === "") {
    errors.lastWorkingDay = "마지막 근무일을 입력하세요."
  }

  return errors
}
