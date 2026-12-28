import { PlannedPage } from "@/components/layout/planned-page";

export default function DsaPage() {
  return (
    <PlannedPage
      title="DSA"
      subtitle="Pick a list, open a problem, write it in your own words."
      batch={4}
      points={[
        "Problem lists: my list, company lists, due for revision",
        "Spaced revision: due today / in N days, with a revision counter",
        "Brute force, better and optimal approaches with time and space complexity",
        "Your own notes per problem, and a link to solve it on LeetCode",
      ]}
    />
  );
}
