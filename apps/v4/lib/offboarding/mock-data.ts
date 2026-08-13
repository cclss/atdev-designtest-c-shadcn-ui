import type {
  ChecklistItem,
  Employee,
  HandoverItem,
} from "@/lib/offboarding/types"

/**
 * Factories (not shared singletons) so every OffboardingDataProvider mount
 * starts from an independent, pristine copy of the mock dataset.
 */

export function createMockEmployees(): Employee[] {
  return [
    {
      id: "emp-1",
      name: "김민준",
      department: "개발팀",
      lastWorkingDay: "2026-08-31",
      status: "in-progress",
      managerApproved: false,
    },
    {
      id: "emp-2",
      name: "이서연",
      department: "마케팅팀",
      lastWorkingDay: "2026-08-20",
      status: "delayed",
      managerApproved: false,
    },
    {
      id: "emp-3",
      name: "박지훈",
      department: "영업팀",
      lastWorkingDay: "2026-07-31",
      status: "completed",
      managerApproved: true,
    },
  ]
}

export function createMockChecklistItems(): ChecklistItem[] {
  return [
    // emp-1
    {
      id: "chk-1",
      employeeId: "emp-1",
      category: "account-access",
      title: "사내 시스템 계정 비활성화",
      assignee: "IT팀",
      dueDate: "2026-08-31",
      status: "pending",
    },
    {
      id: "chk-2",
      employeeId: "emp-1",
      category: "equipment",
      title: "노트북 반납",
      assignee: "총무팀",
      dueDate: "2026-08-31",
      status: "pending",
    },
    {
      id: "chk-3",
      employeeId: "emp-1",
      category: "access-card",
      title: "출입증 반납",
      assignee: "총무팀",
      dueDate: "2026-08-29",
      status: "pending",
    },
    {
      id: "chk-4",
      employeeId: "emp-1",
      category: "corporate-card",
      title: "법인카드 반납",
      assignee: "재무팀",
      dueDate: "2026-08-29",
      status: "pending",
    },
    {
      id: "chk-5",
      employeeId: "emp-1",
      category: "document-return",
      title: "기밀유지 서약서 및 문서 반납",
      assignee: "인사팀",
      dueDate: "2026-08-31",
      status: "pending",
    },
    // emp-2
    {
      id: "chk-6",
      employeeId: "emp-2",
      category: "account-access",
      title: "사내 시스템 계정 비활성화",
      assignee: "IT팀",
      dueDate: "2026-08-20",
      status: "completed",
    },
    {
      id: "chk-7",
      employeeId: "emp-2",
      category: "equipment",
      title: "모니터 반납",
      assignee: "총무팀",
      dueDate: "2026-08-20",
      status: "pending",
    },
    {
      id: "chk-8",
      employeeId: "emp-2",
      category: "access-card",
      title: "출입증 반납",
      assignee: "총무팀",
      dueDate: "2026-08-18",
      status: "pending",
    },
    // emp-3 (already completed offboarding)
    {
      id: "chk-9",
      employeeId: "emp-3",
      category: "account-access",
      title: "사내 시스템 계정 비활성화",
      assignee: "IT팀",
      dueDate: "2026-07-31",
      status: "completed",
    },
    {
      id: "chk-10",
      employeeId: "emp-3",
      category: "corporate-card",
      title: "법인카드 반납",
      assignee: "재무팀",
      dueDate: "2026-07-31",
      status: "completed",
    },
    {
      id: "chk-11",
      employeeId: "emp-3",
      category: "document-return",
      title: "기밀유지 서약서 및 문서 반납",
      assignee: "인사팀",
      dueDate: "2026-07-31",
      status: "completed",
    },
  ]
}

export function createMockHandoverItems(): HandoverItem[] {
  return []
}
