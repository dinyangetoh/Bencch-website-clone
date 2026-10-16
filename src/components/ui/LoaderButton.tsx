import { Loader } from "lucide-react";
import { Button } from "@/components/ui/button";

type LoaderButtonProps = React.ComponentProps<typeof Button> & {
  isLoading?: boolean;
  "data-testid"?: string;
};

/** Button that disables itself and shows a spinner while `isLoading`. */
export function LoaderButton({
  isLoading = false,
  disabled,
  children,
  "data-testid": dataTestId = "loader-button",
  ...props
}: LoaderButtonProps) {
  return (
    <Button
      disabled={isLoading || disabled}
      aria-busy={isLoading || undefined}
      data-testid={dataTestId}
      {...props}
    >
      {isLoading ? <Loader className="button-spinner" aria-hidden="true" /> : null}
      {children}
    </Button>
  );
}
