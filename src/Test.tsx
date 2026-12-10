import { useToggle } from "./hooks/useToggle";
export default function Test() {
  const { on, toggle } = useToggle();
  // return 안에는 하나의 태그에서 끝내야함 병렬 로직 안됨
  return (
    <div>
      <button onClick={toggle}>{on ? "❤️" : "🤍"}</button>
    </div>
  );
}
