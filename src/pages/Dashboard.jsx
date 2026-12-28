import DecisionCard from "../components/dashboard/DecisionCard";
import PublicNavbar from "../components/shared/PublicNavbar";

export default function Dashboard() {
  return (
    <>
      <h1>Your Decisions</h1>
      <h4>All your decisions at one place</h4>
      <button>New Decision</button>
      <DecisionCard />
    </>
  );
}
