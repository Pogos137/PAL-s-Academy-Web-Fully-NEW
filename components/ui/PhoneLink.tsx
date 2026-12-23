import type { ReactNode } from "react";
import Link from "next/link";
import { PHONE_DISPLAY, PHONE_HREF, REQUEST_HREF } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * The phone number. A `tel:` link starts a call on a phone, but on most computers
 * clicking one does nothing. So a computer gets a link to the contact page in its
 * place, where the number and the request form both are.
 *
 * On the contact page itself use `plain`: a computer then shows the number as text.
 */
export default function PhoneLink({
  className,
  plain = false,
  call = false,
  children = PHONE_DISPLAY
}: {
  className?: string;
  plain?: boolean;
  /** Puts "Call" in front of the number on phones, for buttons. */
  call?: boolean;
  children?: ReactNode;
}) {
  return (
    <>
      <a href={PHONE_HREF} className={cn("on-phone", className)}>
        {call && "Call "}
        {children}
      </a>
      {plain ? (
        <span className={cn("on-computer", className, "no-underline hover:text-current")}>{children}</span>
      ) : (
        <Link href={REQUEST_HREF} className={cn("on-computer", className)}>
          {children}
        </Link>
      )}
    </>
  );
}
