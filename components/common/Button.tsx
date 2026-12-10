import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

type Variant = "gold" | "black" | "outline-light" | "outline-dark";

type ButtonProps = {
  variant?: Variant;
  children: ReactNode;
  className?: string;
} & (
  | ({ href: string } & Omit<ComponentProps<typeof Link>, "href" | "className" | "children">)
  | ({ href?: undefined } & Omit<ComponentProps<"button">, "className" | "children">)
);

/** Renders a link when `href` is given, otherwise a button. */
export default function Button({ variant = "gold", className = "", children, ...props }: ButtonProps) {
  const classes = `button button-${variant} ${className}`;

  if (props.href !== undefined) {
    return (
      <Link {...props} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" {...props} className={classes}>
      {children}
    </button>
  );
}
