import { format } from "date-fns";
import { Card } from "@/components/ui/card";

export function ReviewList({ reviews }: { reviews: any[] }) {
  return (
    <div className="space-y-4">
      <h2 className="font-serif text-3xl">Buyer feedback</h2>
      {reviews.map((review) => (
        <Card key={review._id.toString()}>
          <div className="flex items-center justify-between gap-3">
            <p className="font-medium">{(review.reviewer as { name?: string }).name ?? "Verified buyer"}</p>
            <p className="text-sm text-muted">{format(new Date(review.createdAt), "MMM d, yyyy")}</p>
          </div>
          <p className="mt-2 text-sm text-primary">Rating: {review.rating}/5</p>
          <p className="mt-3 text-sm leading-7 text-muted">{review.comment}</p>
        </Card>
      ))}
    </div>
  );
}
