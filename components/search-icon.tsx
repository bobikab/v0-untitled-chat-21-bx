import type { SVGProps } from "react"

export function SearchIcon({ className = "", ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      {...props}
    >
      <path
        d="M6.5 1.75C9.74721 1.75 12.25 4.25279 12.25 7.5C12.25 8.80896 11.8318 10.0158 11.1204 11.0186L14.4697 14.3679C14.6626 14.5608 14.6626 14.8773 14.4697 15.0702C14.2768 15.2631 13.9603 15.2631 13.7674 15.0702L10.4181 11.7209C9.41532 12.4323 8.20845 12.8505 6.89949 12.8505C3.65228 12.8505 1.15 10.3477 1.15 7.10051C1.15 3.8533 3.65279 1.35051 6.89949 1.35051C6.89966 1.35051 6.89983 1.35051 6.9 1.35051L6.5 1.75Z"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
