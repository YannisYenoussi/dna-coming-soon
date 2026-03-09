import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground hover:bg-primary/80",
        secondary: "border-transparent bg-secondary text-secondary-foreground hover:bg-secondary/80",
        destructive: "border-transparent bg-destructive text-destructive-foreground hover:bg-destructive/80",
        outline: "text-foreground",
        success: "border-transparent bg-success/10 text-success border-success/20",
        warning: "border-transparent bg-warning/10 text-warning border-warning/20",
        info: "border-transparent bg-info/10 text-info border-info/20",
        accent: "border-transparent bg-accent/10 text-accent border-accent/20",
        // Node type badges for knowledge graph
        gene: "border-transparent bg-node-gene/15 text-node-gene",
        disease: "border-transparent bg-node-disease/15 text-node-disease",
        drug: "border-transparent bg-node-drug/15 text-node-drug",
        pathway: "border-transparent bg-node-pathway/15 text-node-pathway",
        protein: "border-transparent bg-node-protein/15 text-node-protein",
        publication: "border-transparent bg-node-publication/15 text-node-publication",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  }
);

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
