import Link from "next/link";
import type { AdminViewServerProps, Where } from "payload";
import { clientUserCanRead, clientUserIsSuperAdmin } from "@/access/resources";

type Props = Pick<AdminViewServerProps, "payload" | "initPageResult">;
type Doc = {
  id: string | number;
  title?: string | null;
  applicantName?: string | null;
  jobTitle?: string | null;
  authorName?: string | null;
  body?: string | null;
  status?: string | null;
  _status?: string | null;
  createdAt?: string | null;
  publishedAt?: string | null;
};
type Result<T> = { value: T; error: boolean };

const canCreate = (user: unknown, resource: string) => {
  if (clientUserIsSuperAdmin(user)) return true;
  if (!user || typeof user !== "object") return false;
  const role = (user as { role?: unknown }).role;
  if (!role || typeof role !== "object") return false;
  const permissions = (role as { permissions?: unknown }).permissions;
  return Array.isArray(permissions) && permissions.some((permission) => permission && typeof permission === "object" && (permission as { resource?: unknown; create?: unknown }).resource === resource && (permission as { create?: unknown }).create === true);
};

const count = async (payload: Props["payload"], req: Props["initPageResult"]["req"], collection: "applications" | "jobs" | "posts" | "blog-comments", where?: Where): Promise<Result<number>> => {
  try {
    const result = await payload.count({ collection, ...(where ? { where } : {}), req });
    return { value: result.totalDocs, error: false };
  } catch {
    return { value: 0, error: true };
  }
};

const recent = async (payload: Props["payload"], req: Props["initPageResult"]["req"], collection: "applications" | "posts" | "blog-comments", where?: Where): Promise<Result<Doc[]>> => {
  try {
    const result = await payload.find({ collection, ...(where ? { where } : {}), limit: 5, sort: "-createdAt", depth: 0, req });
    return { value: result.docs as Doc[], error: false };
  } catch {
    return { value: [], error: true };
  }
};

const dateLabel = (value?: string | null) => value ? new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric" }).format(new Date(value)) : "—";

const AdminDashboard = async ({ payload, initPageResult }: Props) => {
  const req = initPageResult.req;
  const user = req.user as { name?: string | null; email?: string | null } | null;
  const access = {
    applications: clientUserCanRead(user, "applications"),
    jobs: clientUserCanRead(user, "jobs"),
    posts: clientUserCanRead(user, "posts"),
    comments: clientUserCanRead(user, "blog-comments"),
  };
  const [applications, jobs, posts, comments, recentApplications, pendingComments, recentPosts] = await Promise.all([
    access.applications ? count(payload, req, "applications") : null,
    access.jobs ? count(payload, req, "jobs", { status: { equals: "open" } }) : null,
    access.posts ? count(payload, req, "posts", { _status: { equals: "published" } }) : null,
    access.comments ? count(payload, req, "blog-comments", { status: { equals: "pending" } }) : null,
    access.applications ? recent(payload, req, "applications") : null,
    access.comments ? recent(payload, req, "blog-comments", { status: { equals: "pending" } }) : null,
    access.posts ? recent(payload, req, "posts") : null,
  ]);
  const stats = [
    { label: "Applications", value: applications, href: "/admin/collections/applications" },
    { label: "Open jobs", value: jobs, href: "/admin/collections/jobs" },
    { label: "Published posts", value: posts, href: "/admin/collections/posts" },
    { label: "Pending comments", value: comments, href: "/admin/collections/blog-comments" },
  ];
  const displayName = user?.name?.trim() || user?.email?.split("@")[0] || "there";
  const today = new Intl.DateTimeFormat("en-IN", { dateStyle: "full" }).format(new Date());

  return <main className="crescita-dashboard">
    <header className="crescita-page-heading">
      <div><h1>Dashboard</h1><p>{displayName} · {today}</p></div>
      <nav aria-label="Quick actions" className="crescita-quick-actions">
        {canCreate(user, "posts") && <Link className="crescita-button crescita-button--primary" href="/admin/collections/posts/create">New post</Link>}
        {canCreate(user, "jobs") && <Link className="crescita-button" href="/admin/collections/jobs/create">New job</Link>}
        {canCreate(user, "media") && <Link className="crescita-button" href="/admin/collections/media/create">Upload media</Link>}
      </nav>
    </header>

    <section className="crescita-dashboard__stats" aria-label="Key metrics">
      {stats.map(({ label, value, href }) => <article className="crescita-stat" key={label}>
        <span>{label}</span>
        {value ? <strong>{value.error ? "Unavailable" : value.value.toLocaleString("en-IN")}</strong> : <strong>No access</strong>}
        <Link href={href}>View details</Link>
      </article>)}
    </section>

    <section className="crescita-dashboard__activity" aria-label="Recent activity">
      {access.applications && <RecentTable className="crescita-dashboard__applications" title="Recent applications" href="/admin/collections/applications" result={recentApplications} columns={["Applicant", "Position", "Status", "Received"]} render={(item) => <><td><Link href={`/admin/collections/applications/${item.id}`}>{item.applicantName || "Unnamed applicant"}</Link></td><td>{item.jobTitle || "—"}</td><td><Status value={item.status} /></td><td>{dateLabel(item.createdAt)}</td></>} />}
      {access.comments && <RecentTable className="crescita-dashboard__comments" title="Pending comments" href="/admin/collections/blog-comments" result={pendingComments} columns={["Author", "Comment", "Received"]} render={(item) => <><td>{item.authorName || "—"}</td><td className="crescita-comment-copy">{item.body || "—"}</td><td>{dateLabel(item.createdAt)}</td></>} />}
      {access.posts && <RecentTable className="crescita-dashboard__posts" title="Recent posts" href="/admin/collections/posts" result={recentPosts} columns={["Post", "Status", "Published"]} render={(item) => <><td><Link href={`/admin/collections/posts/${item.id}`}>{item.title || "Untitled post"}</Link></td><td><Status value={item._status} /></td><td>{dateLabel(item.publishedAt ?? item.createdAt)}</td></>} />}
    </section>
  </main>;
};

const Status = ({ value }: { value?: string | null }) => {
  const normalized = value?.toLowerCase() || "unknown";
  const tone = ["published", "open", "approved", "reviewed"].includes(normalized) ? "success" : ["pending", "new", "draft", "shortlisted"].includes(normalized) ? "warning" : ["rejected", "closed", "spam"].includes(normalized) ? "danger" : "neutral";
  return <span className={`crescita-status crescita-status--${tone}`}>{value || "Unknown"}</span>;
};

const RecentTable = ({ className, title, href, result, columns, render }: { className: string; title: string; href: string; result: Result<Doc[]> | null; columns: string[]; render: (doc: Doc) => React.ReactNode }) => <article className={`crescita-table-card ${className}`}>
  <header><h2>{title}</h2><Link href={href}>View all</Link></header>
  {result?.error ? <p className="crescita-table-card__empty" role="alert">This data could not be loaded.</p> : !result || result.value.length === 0 ? <p className="crescita-table-card__empty">No records to show.</p> : <div className="crescita-table-card__scroll"><table><thead><tr>{columns.map((column) => <th key={column}>{column}</th>)}</tr></thead><tbody>{result.value.map((item) => <tr key={item.id}>{render(item)}</tr>)}</tbody></table></div>}
</article>;

export default AdminDashboard;
