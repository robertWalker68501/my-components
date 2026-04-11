import { DeferredFileUploadFormPreview } from "@/components/component-docs/deferred-file-upload-form-preview";
import { FormFieldControlPreview } from "@/components/component-docs/form-field-control-preview";
import { ModeTogglePreview } from "@/components/component-docs/mode-toggle-preview";

type Props = { slug: string };

export function InlinePreview({ slug }: Props) {
  switch (slug) {
    case "deferred-file-upload-form":
      return <DeferredFileUploadFormPreview />;
    case "form-field-control":
      return <FormFieldControlPreview />;
    case "mode-toggle":
      return <ModeTogglePreview />;
    default:
      return null;
  }
}
