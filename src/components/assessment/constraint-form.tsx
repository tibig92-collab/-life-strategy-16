import { CaretDown } from "@phosphor-icons/react";

import type { Constraints } from "@/types/assessment";

interface ConstraintFormProps {
  value: Constraints;
  onChange: (constraints: Constraints) => void;
}

const fields: Array<{
  key: keyof Constraints;
  label: string;
  options: string[];
}> = [
  {
    key: "minIncome",
    label: "월 최소 필요 가처분소득",
    options: [
      "250만 원 미만",
      "250만~350만 원",
      "350만~500만 원",
      "500만~700만 원",
      "700만 원 이상",
    ],
  },
  {
    key: "maxHours",
    label: "감당 가능한 최대 주당 노동시간",
    options: [
      "35시간 이하",
      "40시간",
      "45시간",
      "50시간",
      "55시간 이상도 가능",
    ],
  },
  {
    key: "variance",
    label: "소득 변동 허용 수준",
    options: [
      "월별 변동 거의 불가",
      "±10% 내외",
      "±25% 내외",
      "±50%도 가능",
      "상한이 높다면 큰 변동도 가능",
    ],
  },
  {
    key: "weekend",
    label: "야간·주말 근무",
    options: [
      "정기 근무는 불가",
      "월 1~2회 가능",
      "보상이 충분하면 가능",
      "평일 자유가 있다면 선호",
    ],
  },
];

export function ConstraintForm({ value, onChange }: ConstraintFormProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {fields.map((field) => (
        <label
          key={field.key}
          className="group grid gap-2 text-[12px] font-semibold tracking-[-0.01em] text-muted-foreground"
        >
          {field.label}
          <span className="relative">
            <select
              value={value[field.key]}
              onChange={(event) =>
                onChange({ ...value, [field.key]: event.target.value })
              }
              className="min-h-12 w-full appearance-none rounded-2xl border border-border bg-card px-4 pr-11 text-[14px] font-medium text-foreground shadow-sm outline-none transition-[border-color,box-shadow] focus:border-primary focus:ring-[3px] focus:ring-ring/30"
            >
              <option value="">선택하지 않음</option>
              {field.options.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
            <CaretDown
              aria-hidden
              size={16}
              weight="bold"
              className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground transition-transform group-focus-within:rotate-180"
            />
          </span>
        </label>
      ))}
    </div>
  );
}
