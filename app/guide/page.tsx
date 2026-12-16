import type { Metadata } from "next"
import Link from "next/link"

export const metadata: Metadata = {
  title: "사용법 | To do",
  description: "To do 앱의 사용법 안내",
}

const STEPS: { title: string; body: string }[] = [
  {
    title: "할 일 추가",
    body: "입력창에 할 일을 쓰고 Enter를 누릅니다. 새 할 일은 전체 목록에 추가됩니다.",
  },
  {
    title: "완료 표시",
    body: "할 일 왼쪽의 체크박스를 누릅니다. 완료한 할 일에는 취소선이 생깁니다. 다시 누르면 진행중으로 돌아갑니다.",
  },
  {
    title: "내용 수정",
    body: "할 일 글자를 두 번 클릭합니다. 내용을 고치고 Enter를 누르면 저장됩니다. Esc를 누르면 수정을 취소합니다.",
  },
  {
    title: "삭제",
    body: "할 일 오른쪽의 휴지통 버튼을 누릅니다.",
  },
  {
    title: "필터",
    body: "목록 위의 탭으로 전체, 진행중, 완료 할 일을 나누어 볼 수 있습니다.",
  },
  {
    title: "완료한 일 지우기",
    body: "완료한 할 일이 있으면 목록 아래에 버튼이 나타납니다. 누르면 완료한 할 일을 한 번에 지웁니다.",
  },
  {
    title: "저장",
    body: "할 일은 이 브라우저에 저장됩니다. 다른 브라우저나 다른 기기에서는 보이지 않습니다.",
  },
]

export default function GuidePage() {
  return (
    <main className="mx-auto flex min-h-svh w-full max-w-md flex-col gap-6 p-6 pt-16">
      <h1 className="text-3xl font-bold tracking-tight">사용법</h1>
      <ol className="flex flex-col gap-4">
        {STEPS.map(({ title, body }, i) => (
          <li key={title} className="flex gap-3">
            <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-medium text-primary-foreground">
              {i + 1}
            </span>
            <div className="flex flex-col gap-1">
              <h2 className="text-sm font-semibold">{title}</h2>
              <p className="text-sm text-muted-foreground">{body}</p>
            </div>
          </li>
        ))}
      </ol>
      <Link
        href="/"
        className="text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
      >
        ← 할 일 목록으로
      </Link>
    </main>
  )
}
