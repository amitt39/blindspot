import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function AdditionalContext({ showContext, example }) {
  return (
    <div
      id="additional-context"
      hidden={!showContext}
      className="space-y-6 [&_label]:text-sm/5 [&_label]:font-semibold [&_textarea]:min-h-20 [&_textarea]:px-3.5 [&_textarea]:py-3 [&_textarea]:leading-relaxed"
    >
      {/* Context */}
      <div className="space-y-2">
        <Label htmlFor="context">What's the background?</Label>
        <Textarea
          id="context"
          name="context"
          placeholder={example.context}
          maxLength={2000}
        />
      </div>

      {/* Desired outcome */}
      <div className="space-y-2">
        <Label htmlFor="outcome">What are you hoping to achieve?</Label>
        <Textarea
          id="outcome"
          name="outcome"
          placeholder={example.outcome}
          maxLength={1000}
        />
      </div>

      {/* Constraints */}
      <div className="space-y-2">
        <Label htmlFor="constraints">What limitations are you facing?</Label>
        <Textarea
          id="constraints"
          name="constraints"
          placeholder={example.constraints}
          maxLength={1000}
        />
      </div>

      {/* Concerns */}
      <div className="space-y-2">
        <Label htmlFor="concerns">What are you uncertain about?</Label>
        <Textarea
          id="concerns"
          name="concerns"
          placeholder={example.concerns}
          maxLength={1000}
        />
      </div>
    </div>
  );
}
