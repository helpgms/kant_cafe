import { useTestToggle } from "./hooks/useTestToggle";

export default function TestToggle() {
  const { on, toggle } = useTestToggle();
  return (
    <div>
      <button
        onClick={toggle}
        className="coursor-pointer mt-4 rounded-xl bg-orange-400 p-2 font-semibold text-black"
      >
        영화 예매 하기
      </button>
      <p className="mt-3">{on ? "예매 완료" : "예매가 실패했습니다."}</p>
    </div>
  );
}
