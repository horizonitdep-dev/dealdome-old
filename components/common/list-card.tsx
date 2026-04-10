import { Badge } from "@/components/ui/badge";
import Image from "next/image";

interface ListCardProps {
  title: string;
  subtitle: string;
  description?: string;
  imageUrl: string;
  isHighlighted?: boolean;
  className?: string;
}

export function ListCard({
  title,
  subtitle,
  description,
  imageUrl,
  isHighlighted = false,
  className = "",
}: ListCardProps) {
  return (
    <div
      className={`group relative flex gap-6 rounded-lg border p-4 hover:bg-muted/50 ${className}`}
    >
      <div className="relative aspect-4/3 h-[120px] flex-none overflow-hidden rounded-md">
        <Image
          src={imageUrl || "/placeholder.svg"}
          alt={title}
          className="object-cover transition-transform group-hover:scale-105"
        />
        {isHighlighted && (
          <Badge
            variant="secondary"
            className="absolute right-2 top-2 bg-primary/10 text-primary hover:bg-primary/20"
          >
            Featured
          </Badge>
        )}
      </div>
      <div className="flex flex-col justify-center space-y-1">
        <h3 className="font-medium leading-none">{title}</h3>
        <p className="text-sm text-muted-foreground">{subtitle}</p>
        {description && (
          <p className="text-sm text-muted-foreground">{description}</p>
        )}
      </div>
    </div>
  );
}
