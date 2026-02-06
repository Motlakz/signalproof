import { PageHeader } from "@/components/page-header"

interface PlaceholderPageProps {
  title: string
  description: string
  accentClass?: string
}

export function PlaceholderPage({ title, description, accentClass }: PlaceholderPageProps) {
  return (
    <div className="flex flex-col gap-6 p-6">
      <PageHeader title={title} description={description} />
      <div className="flex flex-1 items-center justify-center rounded-xl border-2 border-dashed border-border p-12">
        <div className="text-center">
          <div className={`mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-muted ${accentClass ?? ""}`}>
            <span className="font-heading text-lg font-bold">?</span>
          </div>
          <h3 className="font-heading text-lg font-semibold text-foreground">Coming up next</h3>
          <p className="mt-1 text-sm text-muted-foreground">This page will be built in a subsequent task.</p>
        </div>
      </div>
    </div>
  )
}
