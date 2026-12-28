import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function AdditionalContext({
  showContext,
  formData,
  errors,
  handleChange,
}) {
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
          aria-invalid={!!errors.context}
          aria-describedby={errors.context ? "context-error" : undefined}
          placeholder="Describe your current situation..."
          maxLength={2000}
          value={formData.context}
          onChange={handleChange}
        />
        {errors.context && (
          <p id="context-error" className="text-sm text-destructive">
            {errors.context}
          </p>
        )}
      </div>

      {/* Desired outcome */}
      <div className="space-y-2">
        <Label htmlFor="outcome">What are you hoping to achieve?</Label>
        <Textarea
          id="outcome"
          name="outcome"
          aria-invalid={!!errors.outcome}
          aria-describedby={errors.outcome ? "outcome-error" : undefined}
          placeholder="Describe your desired outcome..."
          maxLength={1000}
          value={formData.outcome}
          onChange={handleChange}
        />
        {errors.outcome && (
          <p id="outcome-error" className="text-sm text-destructive">
            {errors.outcome}
          </p>
        )}
      </div>

      {/* Constraints */}
      <div className="space-y-2">
        <Label htmlFor="constraints">What limitations are you facing?</Label>
        <Textarea
          id="constraints"
          name="constraints"
          aria-invalid={!!errors.constraints}
          aria-describedby={
            errors.constraints ? "constraints-error" : undefined
          }
          placeholder="Describe any limitations you face..."
          maxLength={1000}
          value={formData.constraints}
          onChange={handleChange}
        />
        {errors.constraints && (
          <p id="constraints-error" className="text-sm text-destructive">
            {errors.constraints}
          </p>
        )}
      </div>

      {/* Concerns */}
      <div className="space-y-2">
        <Label htmlFor="concerns">What are you uncertain about?</Label>
        <Textarea
          id="concerns"
          name="concerns"
          aria-invalid={!!errors.concerns}
          aria-describedby={errors.concerns ? "concerns-error" : undefined}
          placeholder="Describe what worries you..."
          maxLength={1000}
          value={formData.concerns}
          onChange={handleChange}
        />
        {errors.concerns && (
          <p id="concerns-error" className="text-sm text-destructive">
            {errors.concerns}
          </p>
        )}
      </div>
    </div>
  );
}
