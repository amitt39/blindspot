import DecisionCard from "../components/DecisionCard";
import Navbar from "../components/Navbar";

export default function Dashboard() {
  return (
    <>
      <Navbar />
      <h1>Your Decisions</h1>
      <h4>All your decisions at one place</h4>
      <button>New Decision</button>
      <DecisionCard />
    </>
  );
}
