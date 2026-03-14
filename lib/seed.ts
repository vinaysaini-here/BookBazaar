import { connectToDatabase } from "@/database/mongoose";
import { Category } from "@/models";
import { noteCategories } from "@/lib/constants";
import { slugify } from "@/lib/utils";

export async function ensureBaseCategories() {
  await connectToDatabase();

  await Promise.all(
    noteCategories.map((name) =>
      Category.updateOne(
        { slug: slugify(name) },
        {
          name,
          slug: slugify(name),
          description: `${name} books and study materials`
        },
        { upsert: true }
      )
    )
  );
}
