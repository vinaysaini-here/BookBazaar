"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

async function uploadToCloudinary(file: File) {
  const signResponse = await fetch("/api/uploads/sign", { method: "POST" });

  if (!signResponse.ok) {
    throw new Error("Could not create upload signature");
  }

  const { timestamp, signature, cloudName, apiKey } = await signResponse.json();
  const formData = new FormData();
  formData.append("file", file);
  formData.append("api_key", apiKey);
  formData.append("timestamp", String(timestamp));
  formData.append("signature", signature);

  const uploadResponse = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/auto/upload`, {
    method: "POST",
    body: formData
  });

  if (!uploadResponse.ok) {
    throw new Error("Cloudinary upload failed");
  }

  const data = await uploadResponse.json();
  return data.secure_url as string;
}

export function ProductForm({ categories }: { categories: any[] }) {
  const router = useRouter();
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [notesFile, setNotesFile] = useState<File | null>(null);
  const [pending, setPending] = useState(false);

  async function handleSubmit(formData: FormData) {
    try {
      setPending(true);

      const coverImage = coverFile ? await uploadToCloudinary(coverFile) : String(formData.get("coverImage") || "");
      const digitalFileUrl = notesFile
        ? await uploadToCloudinary(notesFile)
        : String(formData.get("digitalFileUrl") || "");

      const payload = {
        title: String(formData.get("title")),
        description: String(formData.get("description")),
        type: String(formData.get("type")),
        format: formData.get("format") ? String(formData.get("format")) : undefined,
        price: Number(formData.get("price")),
        stock: Number(formData.get("stock")),
        categoryId: String(formData.get("categoryId")),
        coverImage,
        digitalFileUrl,
        status: String(formData.get("status"))
      };

      const response = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        throw new Error("Failed to create listing");
      }

      toast.success("Listing created");
      router.push("/seller/dashboard");
      router.refresh();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to create listing");
    } finally {
      setPending(false);
    }
  }

  return (
    <Card>
      <form action={handleSubmit} className="grid gap-5">
        <div className="grid gap-5 md:grid-cols-2">
          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="title">Title</Label>
            <Input id="title" name="title" required />
          </div>
          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="description">Description</Label>
            <Textarea id="description" name="description" required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="type">Product type</Label>
            <select id="type" name="type" className="h-11 w-full rounded-2xl border border-border px-4 text-sm">
              <option value="book">Book</option>
              <option value="notes">Notes</option>
            </select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="format">Format</Label>
            <select id="format" name="format" className="h-11 w-full rounded-2xl border border-border px-4 text-sm">
              <option value="physical">Physical</option>
              <option value="digital">Digital</option>
            </select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="categoryId">Category</Label>
            <select
              id="categoryId"
              name="categoryId"
              className="h-11 w-full rounded-2xl border border-border px-4 text-sm"
            >
              {categories.map((category) => (
                <option key={category._id.toString()} value={category._id.toString()}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="status">Status</Label>
            <select id="status" name="status" className="h-11 w-full rounded-2xl border border-border px-4 text-sm">
              <option value="published">Published</option>
              <option value="draft">Draft</option>
            </select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="price">Price</Label>
            <Input id="price" name="price" type="number" min={0} required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="stock">Stock</Label>
            <Input id="stock" name="stock" type="number" min={0} defaultValue={1} required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="coverImage">Cover image URL fallback</Label>
            <Input id="coverImage" name="coverImage" placeholder="https://..." />
          </div>
          <div className="space-y-2">
            <Label htmlFor="coverUpload">Upload cover image</Label>
            <Input
              id="coverUpload"
              type="file"
              accept="image/*"
              onChange={(event) => setCoverFile(event.target.files?.[0] ?? null)}
            />
          </div>
          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="digitalFileUrl">Digital file URL fallback</Label>
            <Input id="digitalFileUrl" name="digitalFileUrl" placeholder="https://..." />
          </div>
          <div className="space-y-2 md:col-span-2">
            <Label htmlFor="notesUpload">Upload notes PDF / digital asset</Label>
            <Input
              id="notesUpload"
              type="file"
              accept=".pdf,application/pdf"
              onChange={(event) => setNotesFile(event.target.files?.[0] ?? null)}
            />
          </div>
        </div>
        <Button type="submit" disabled={pending}>
          {pending ? "Saving..." : "Create listing"}
        </Button>
      </form>
    </Card>
  );
}
