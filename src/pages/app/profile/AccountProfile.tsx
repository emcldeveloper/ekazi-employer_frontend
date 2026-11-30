import {
  Building2,
  Calendar,
  ContactIcon,
  Globe,
  MapPinPenIcon,
  PencilLineIcon,
  Sparkle,
  Users,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useProfile } from "@/hooks/profile";
import { useNavigate } from "react-router-dom";
import { formatDate } from "@/utils/helpers";
import { Badge } from "@/components/ui/badge";
import { BASE_URL } from "@/config/config";
import { useRolePermissions } from "@/hooks/useRolePermissions";
import { PERMISSIONS } from "@/constants/role-permissions";

const iconTile = "bg-blue-100 text-blue-500 rounded-lg p-2";
const proseClass = `prose prose-sm max-w-none
                 prose-headings:font-semibold
                 prose-ul:list-disc
                 prose-ul:pl-6 leading-7 text-muted-foreground`;

const AccountProfile = () => {
  const navigate = useNavigate();

  const { hasPermission } = useRolePermissions();

  const { data: companyProfile, isLoading } = useProfile();
  const profile = companyProfile?.data;

  const handleEditProfile = () => {
    navigate("/app/profile/edit");
  };

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <Card>
        <CardContent>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
              <div className="w-30 shrink-0">
                <img
                  src={
                    profile?.logo
                      ? `${BASE_URL}/${profile.logo}`
                      : "/images/default-img.jpeg"
                  }
                  alt={profile?.name || "Company Logo"}
                  className="w-full"
                />
              </div>

              <div className="space-y-2">
                <h1 className="text-3xl font-bold">{profile?.name}</h1>

                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary">
                    <Users size={16} />
                    {profile?.company_size?.name}
                  </Badge>

                  <Badge variant="secondary">
                    <Calendar size={16} />
                    Founded {formatDate(profile?.founded_year)}
                  </Badge>
                </div>
              </div>
            </div>

            {hasPermission(PERMISSIONS.UPDATE_PROFILE) && (
              <div className="shrink-0">
                <Button onClick={handleEditProfile}>
                  <PencilLineIcon size={16} />
                  Update Profile
                </Button>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Main Content */}
      <div className="grid gap-4 lg:grid-cols-3">
        {/* Primary column: narrative content */}
        <div className="space-y-4 lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>
                <span className={iconTile}>
                  <Sparkle size={16} />
                </span>
                About Company
              </CardTitle>
            </CardHeader>

            <CardContent>
              <div
                className={proseClass}
                dangerouslySetInnerHTML={{
                  __html: profile?.description?.text,
                }}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>
                <span className={iconTile}>
                  <MapPinPenIcon size={16} />
                </span>
                Location Notes
              </CardTitle>
            </CardHeader>

            <CardContent>
              <div
                className={proseClass}
                dangerouslySetInnerHTML={{
                  __html: profile?.address?.location_notes,
                }}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>
                <span className={iconTile}>
                  <ContactIcon size={16} />
                </span>
                Extra Communication
              </CardTitle>
            </CardHeader>

            <CardContent>
              <div
                className={proseClass}
                dangerouslySetInnerHTML={{
                  __html: profile?.address?.extra_communication,
                }}
              />
            </CardContent>
          </Card>
        </div>

        {/* Sidebar: quick facts */}
        <div className="space-y-4 lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>
                <span className={iconTile}>
                  <Building2 size={16} />
                </span>
                Business Information
              </CardTitle>
            </CardHeader>

            <CardContent>
              <div className="grid grid-cols-[120px_1fr] gap-x-3 gap-y-3">
                <span className="font-medium">Business Name:</span>
                <span className="text-muted-foreground">
                  {profile?.business}
                </span>

                <span className="font-medium">TIN:</span>
                <span className="text-muted-foreground">{profile?.tin}</span>

                <span className="font-medium">Industry:</span>
                <span className="text-muted-foreground">
                  {profile?.industry?.name}
                </span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>
                <span className={iconTile}>
                  <Globe size={16} />
                </span>
                Contact Information
              </CardTitle>
            </CardHeader>

            <CardContent>
              <div className="space-y-4">
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">Email</p>
                  <a
                    href={`mailto:${profile?.email}`}
                    className="text-primary hover:underline break-all"
                  >
                    {profile?.email}
                  </a>
                </div>

                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">Phone</p>
                  <a
                    href={`tel:${profile?.phone}`}
                    className="text-primary hover:underline"
                  >
                    {profile?.phone}
                  </a>
                </div>

                {profile?.fax && (
                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground">Phone 2</p>
                    <a
                      href={`tel:${profile?.fax}`}
                      className="text-primary hover:underline"
                    >
                      {profile?.fax}
                    </a>
                  </div>
                )}

                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">Website</p>
                  <a
                    href={profile?.address?.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline break-all"
                  >
                    {profile?.address?.website}
                  </a>
                </div>

                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">Address</p>
                  <span>{`${profile?.address?.sub_location}, ${profile?.address?.region_name} ${profile?.country?.name}`}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AccountProfile;
