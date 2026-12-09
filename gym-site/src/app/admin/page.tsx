import { AdminInbox } from "@/components/AdminInbox";

export const metadata = {
  title: "Admin Inbox | MR FITNESS",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminPage() {
  return <AdminInbox />;
}
