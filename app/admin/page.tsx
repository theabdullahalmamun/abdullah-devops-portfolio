import { requireChatGPTUser } from "@/app/chatgpt-auth";
import { ADMIN_EMAIL } from "@/lib/server-auth";
import AdminDashboard from "./admin-dashboard";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const user = await requireChatGPTUser("/admin");
  if (user.email.toLowerCase() !== ADMIN_EMAIL) {
    return <main className="access-denied"><div><span>403</span><h1>Private dashboard</h1><p>This area is available only to the portfolio owner.</p><a href="/">Return to portfolio</a></div></main>;
  }
  return <AdminDashboard userName={user.displayName} />;
}
