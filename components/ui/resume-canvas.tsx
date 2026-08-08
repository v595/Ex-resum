import type { ResumeData, ResumeTemplate } from "@/lib/resume-templates";
import { ResumeLayout } from "@/components/ui/resume-layouts";

interface Props {
  data: ResumeData;
  tpl: ResumeTemplate;
  fontStack?: string | null;
  fontScale?: number;
}

// Wraps ResumeLayout so a user-picked font family/size can be applied without
// touching every individual layout component. The !important override beats
// each layout's own inline fontFamily; zoom scales text and spacing together
// like a document zoom, so the layout doesn't need per-element unit changes.
export function ResumeCanvas({ data, tpl, fontStack, fontScale = 1 }: Props) {
  return (
    <div className="resume-canvas-scope" style={{ height: "100%", zoom: fontScale }}>
      {fontStack && (
        <style>{`.resume-canvas-scope, .resume-canvas-scope * { font-family: ${fontStack} !important; }`}</style>
      )}
      <ResumeLayout data={data} tpl={tpl} />
    </div>
  );
}
