"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function ReviewForm({ productId }: { productId: string }) {
  const [pending, setPending] = useState(false);

  async function onSubmit(formData: FormData) {
    setPending(true);

    const payload = {
      productId,
      rating: Number(formData.get("rating")),
      comment: String(formData.get("comment"))
    };

    const response = await fetch("/api/reviews", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    setPending(false);

    if (!response.ok) {
      toast.error("Unable to submit review");
      return;
    }

    toast.success("Review submitted");
  }

  return (
    <Card>
      <h2 className="font-serif text-3xl">Leave a review</h2>
      <form action={onSubmit} className="mt-6 space-y-4">
        <div className="space-y-2">
          <Label htmlFor="rating">Rating (1-5)</Label>
          <Input id="rating" name="rating" type="number" min={1} max={5} required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="comment">Comment</Label>
          <Textarea id="comment" name="comment" required />
        </div>
        <Button type="submit" disabled={pending}>
          {pending ? "Submitting..." : "Submit review"}
        </Button>
      </form>
    </Card>
  );
}
