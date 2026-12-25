import type { Metadata } from "next";
import { AdminQuestionEditor } from "@/components/AdminQuestionEditor";

export const metadata: Metadata = {
  title: "Admin — Question & Answer Manager | Arduino Trivia Challenge",
  description:
    "Edit, add, reorder, and customize questions and answers for the Arduino Trivia Challenge.",
};

export default function AdminPage() {
  return <AdminQuestionEditor />;
}
