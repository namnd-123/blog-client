"use client";

import {
  EyeIcon,
  FileTextIcon,
  HeartIcon,
  MailIcon,
  Share2Icon,
  ShieldIcon,
  UserIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { ContentState } from "@/features/posts/components/ContentState";
import {
  useProfile,
  useProfileStats,
} from "@/features/profile/hooks/use-profile";
import { ARTICLE_STATUS } from "@/types/blog";

function getInitials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function ProfilePage() {
  const profile = useProfile();
  const stats = useProfileStats();
  const profileStats = stats.data ?? {
    articles: 0,
    byStatus: {},
    comments: 0,
    likes: 0,
    shares: 0,
    views: 0,
  };
  const totalArticles = profileStats.articles;
  const roles = profile.data?.roles?.length ? profile.data.roles : ["reader"];
  const permissions = profile.data?.permissions ?? [];
  const draftCount = profileStats.byStatus[ARTICLE_STATUS.draft] ?? 0;
  const privateCount = profileStats.byStatus[ARTICLE_STATUS.private] ?? 0;
  const publishedCount = profileStats.byStatus[ARTICLE_STATUS.published] ?? 0;

  return (
    <>
      <section className="py-10">
        <div className="max-w-3xl">
          <h1 className="text-4xl font-semibold">Profile</h1>
          <p className="text-muted-foreground mt-2 leading-7">
            Account identity, publishing role, and article performance.
          </p>
        </div>
        {profile.isError ? (
          <ContentState
            title="Profile unavailable"
            description="Sign in and try again."
            actionLabel="Retry"
            onAction={() => void profile.refetch()}
          />
        ) : null}
        {profile.data ? (
          <>
            <div className="border-border bg-card mt-6 grid gap-6 rounded-lg border p-5 md:grid-cols-[220px_minmax(0,1fr)]">
              <div className="flex flex-col items-center text-center">
                {profile.data.avatarUrl ? (
                  <div
                    aria-label={profile.data.name}
                    className="border-border size-28 rounded-full border bg-cover bg-center"
                    role="img"
                    style={{
                      backgroundImage: `url(${profile.data.avatarUrl})`,
                    }}
                  />
                ) : (
                  <div className="bg-muted text-muted-foreground flex size-28 items-center justify-center rounded-full text-3xl font-semibold">
                    {getInitials(profile.data.name)}
                  </div>
                )}
                <h2 className="mt-4 text-2xl font-semibold">
                  {profile.data.name}
                </h2>
                <p className="text-muted-foreground mt-1 text-sm">
                  {profile.data.email}
                </p>
                <div className="mt-3 flex flex-wrap justify-center gap-2">
                  {roles.map((role, index) => (
                    <Badge key={`${role}-${index}`} variant="outline">
                      {role}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[520px] text-sm">
                  <tbody className="[&_tr]:border-border [&_tr]:border-b [&_tr:last-child]:border-0">
                    <tr>
                      <th className="text-muted-foreground w-40 px-3 py-3 text-left font-medium">
                        Email
                      </th>
                      <td className="px-3 py-3">{profile.data.email}</td>
                    </tr>
                    <tr>
                      <th className="text-muted-foreground px-3 py-3 text-left font-medium">
                        Status
                      </th>
                      <td className="px-3 py-3">
                        <Badge>Active</Badge>
                      </td>
                    </tr>
                    <tr>
                      <th className="text-muted-foreground px-3 py-3 text-left font-medium">
                        Roles
                      </th>
                      <td className="px-3 py-3">{roles.join(", ")}</td>
                    </tr>
                    <tr>
                      <th className="text-muted-foreground px-3 py-3 text-left font-medium">
                        Permissions
                      </th>
                      <td className="px-3 py-3">
                        {permissions.length ? permissions.join(", ") : "None"}
                      </td>
                    </tr>
                    <tr>
                      <th className="text-muted-foreground px-3 py-3 text-left font-medium">
                        Bio
                      </th>
                      <td className="px-3 py-3">
                        {profile.data.bio || "No bio added yet."}
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              <div className="border-border bg-card rounded-lg border p-4">
                <div className="text-muted-foreground flex items-center gap-2 text-sm">
                  <FileTextIcon className="size-4" />
                  Articles
                </div>
                <p className="mt-3 text-3xl font-semibold">{totalArticles}</p>
                <p className="text-muted-foreground mt-1 text-xs">
                  {publishedCount} published, {draftCount} drafts
                </p>
              </div>
              <div className="border-border bg-card rounded-lg border p-4">
                <div className="text-muted-foreground flex items-center gap-2 text-sm">
                  <HeartIcon className="size-4" />
                  Likes
                </div>
                <p className="mt-3 text-3xl font-semibold">
                  {profileStats.likes.toLocaleString()}
                </p>
                <p className="text-muted-foreground mt-1 text-xs">
                  Across available article data
                </p>
              </div>
              <div className="border-border bg-card rounded-lg border p-4">
                <div className="text-muted-foreground flex items-center gap-2 text-sm">
                  <Share2Icon className="size-4" />
                  Shares
                </div>
                <p className="mt-3 text-3xl font-semibold">
                  {profileStats.shares.toLocaleString()}
                </p>
                <p className="text-muted-foreground mt-1 text-xs">
                  Copy links and share channels
                </p>
              </div>
              <div className="border-border bg-card rounded-lg border p-4">
                <div className="text-muted-foreground flex items-center gap-2 text-sm">
                  <EyeIcon className="size-4" />
                  Views
                </div>
                <p className="mt-3 text-3xl font-semibold">
                  {profileStats.views.toLocaleString()}
                </p>
                <p className="text-muted-foreground mt-1 text-xs">
                  Total tracked reads
                </p>
              </div>
            </div>

            <div className="border-border bg-card mt-6 overflow-hidden rounded-lg border">
              <div className="border-border flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3">
                <div>
                  <h2 className="font-semibold">Publishing summary</h2>
                  <p className="text-muted-foreground text-sm">
                    Status and access details for this account.
                  </p>
                </div>
                {stats.isFetching ? (
                  <span className="text-muted-foreground text-sm">
                    Refreshing...
                  </span>
                ) : null}
              </div>
              <div className="grid gap-0 md:grid-cols-3">
                <div className="border-border border-b p-4 md:border-r md:border-b-0">
                  <div className="text-muted-foreground flex items-center gap-2 text-sm">
                    <UserIcon className="size-4" />
                    Identity
                  </div>
                  <p className="mt-2 font-medium">{profile.data.name}</p>
                  <p className="text-muted-foreground mt-1 flex items-center gap-2 text-sm">
                    <MailIcon className="size-3.5" />
                    {profile.data.email}
                  </p>
                </div>
                <div className="border-border border-b p-4 md:border-r md:border-b-0">
                  <div className="text-muted-foreground flex items-center gap-2 text-sm">
                    <ShieldIcon className="size-4" />
                    Access
                  </div>
                  <p className="mt-2 font-medium">{roles.join(", ")}</p>
                  <p className="text-muted-foreground mt-1 text-sm">
                    {permissions.length} permissions
                  </p>
                </div>
                <div className="p-4">
                  <div className="text-muted-foreground text-sm">
                    Article status
                  </div>
                  <p className="mt-2 font-medium">{publishedCount} published</p>
                  <p className="text-muted-foreground mt-1 text-sm">
                    {draftCount} drafts, {privateCount} private
                  </p>
                </div>
              </div>
            </div>
          </>
        ) : null}
      </section>
    </>
  );
}
