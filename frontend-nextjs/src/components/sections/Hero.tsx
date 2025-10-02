import { AddExpenseBtn } from "../my-ui/AddExpenseBtn";

export default function Hero() {
  return (
    <section className="w-full h-[40vh] flex flex-col justify-around items-center">
      <h2 className="font-medium text-xl">Total Expense</h2>
      <span className="text-lg font-medium">₹ 0.0</span>
      <AddExpenseBtn />
    </section>
  );
}
