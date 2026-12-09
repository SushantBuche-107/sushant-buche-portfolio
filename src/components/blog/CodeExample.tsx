import { Children, isValidElement, type ComponentPropsWithoutRef, type ReactNode } from "react";
import { CopyButton } from "@/components/ui/copy-button";

function codeText(children: ReactNode): string {
  return Children.toArray(children)
    .map((child) => {
      if (typeof child === "string" || typeof child === "number") return String(child);
      return isValidElement<{ children?: ReactNode }>(child) ? codeText(child.props.children) : "";
    })
    .join("");
}

export function CodeExample({
  children,
  ...props
}: ComponentPropsWithoutRef<"pre">): React.ReactElement {
  return (
    <div className="my-5">
      <div className="mb-2 flex justify-end">
        <CopyButton text={codeText(children)} label="Copy code" exactText />
      </div>
      <pre {...props} tabIndex={0} aria-label="Code example">
        {children}
      </pre>
    </div>
  );
}
