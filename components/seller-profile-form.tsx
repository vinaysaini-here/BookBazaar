import { upsertSellerProfileAction } from "@/actions/seller";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export function SellerProfileForm({ profile }: { profile: any }) {
  return (
    <Card>
      <h2 className="font-serif text-3xl">Seller profile</h2>
      <form action={upsertSellerProfileAction} className="mt-6 space-y-4">
        <div className="space-y-2">
          <Label htmlFor="displayName">Display name</Label>
          <Input id="displayName" name="displayName" defaultValue={profile?.displayName} required />
        </div>
        <div className="space-y-2">
          <Label htmlFor="profileImage">Profile image URL</Label>
          <Input id="profileImage" name="profileImage" defaultValue={profile?.profileImage} />
        </div>
        <div className="space-y-2">
          <Label htmlFor="expertise">Expertise</Label>
          <Input
            id="expertise"
            name="expertise"
            defaultValue={profile?.expertise?.join(", ")}
            placeholder="Physics, Entrance Exams, Engineering Notes"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="bio">Bio</Label>
          <Textarea id="bio" name="bio" defaultValue={profile?.bio} required />
        </div>
        <Button type="submit">Save seller profile</Button>
      </form>
    </Card>
  );
}
