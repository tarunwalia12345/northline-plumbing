import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
const buttonVariants=cva("inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-bold transition-colors disabled:opacity-50 disabled:pointer-events-none",{variants:{variant:{default:"bg-navy text-white hover:bg-navy/90",orange:"bg-orange text-ink hover:bg-orange/85",outline:"border border-current hover:bg-white/10"}},defaultVariants:{variant:"default"}});
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>,VariantProps<typeof buttonVariants>{asChild?:boolean}
export const Button=React.forwardRef<HTMLButtonElement,ButtonProps>(({className,variant,asChild,...props},ref)=>{const Comp=asChild?Slot:"button";return <Comp ref={ref} className={cn(buttonVariants({variant}),className)} {...props}/>;});Button.displayName="Button";
