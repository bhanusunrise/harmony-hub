import { useState, useEffect } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { PageHeader } from "@/components/PageHeader";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/StatusBadge";
import { User, Mail, Calendar, Save, Upload } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useUploadProfilePicture } from "@/hooks/users/upload/useUploadProfilePicture";
import { useUpdateProfile } from "@/hooks/users/useUpdateProfile";

export default function ProfilePage() {
  const { user, updateProfile } = useAuth();
  const { toast } = useToast();

  const [name, setName] = useState("");
  const [preview, setPreview] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);

  const { uploadProfilePicture, loading: uploading } =
    useUploadProfilePicture();

  const { updateProfile: updateProfileApi, loading: updating } =
    useUpdateProfile();

  // ✅ FIX: Sync state when user changes
  useEffect(() => {
    if (user) {
      setName(user.name);
      setPreview(user.profile_picture_url ?? null);
    }
  }, [user]);

  if (!user) return null;

  // 🔥 HANDLE IMAGE SELECT
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (!selected) return;

    setFile(selected);
    const objectUrl = URL.createObjectURL(selected);
    setPreview(objectUrl);
  };

  // 🔥 HANDLE SAVE
  const handleSave = async () => {
    try {
      let imageUrl = user.profile_picture_url;

      // 1. Upload image if selected
      if (file) {
        const res = await uploadProfilePicture(user.id, file);
        imageUrl = res.url;
      }

      console.log(name)

      // 2. Update profile (name only)
      await updateProfileApi({ name });

      // 3. Update local context
      updateProfile({
        name,
        profile_picture_url: imageUrl,
      });

      toast({
        title: "Profile Updated",
        description: "Your changes have been saved",
      });

      setFile(null);
    } catch (err: any) {
      toast({
        title: "Error",
        description: err.message || "Failed to update profile",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="space-y-6 max-w-3xl">
      <PageHeader title="My Profile" description="Manage your account details" />

      <div className="grid gap-6 md:grid-cols-3">
        {/* Avatar Card */}
        <Card className="md:col-span-1">
          <CardContent className="flex flex-col items-center pt-6 gap-3">
            <div className="relative">
              {preview ? (
                <img
                  src={preview}
                  alt="Profile"
                  className="h-20 w-20 rounded-full object-cover border"
                />
              ) : (
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-2xl font-bold text-primary">
                  {user.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </div>
              )}

              <label className="absolute bottom-0 right-0 cursor-pointer bg-primary text-white rounded-full p-1.5 shadow">
                <Upload className="h-3.5 w-3.5" />
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </label>
            </div>

            <div className="text-center">
              <p className="font-semibold text-foreground">{name}</p>
              <p className="text-sm text-muted-foreground">{user.email}</p>
            </div>

            <StatusBadge status={user.role} />

            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <Calendar className="h-3.5 w-3.5" />
              Joined {user.joinDate}
            </div>
          </CardContent>
        </Card>

        {/* Details Card */}
        <Card className="md:col-span-2">
          <CardHeader>
            <CardTitle className="text-base">Account Details</CardTitle>
          </CardHeader>

          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label>Full Name</Label>
                <div className="relative">
                  <User className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="pl-9"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label>Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input value={user.email} disabled className="pl-9" />
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <Button
                onClick={handleSave}
                className="gap-2"
                disabled={uploading || updating}
              >
                <Save className="h-4 w-4" />
                {uploading || updating ? "Saving..." : "Save Changes"}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}