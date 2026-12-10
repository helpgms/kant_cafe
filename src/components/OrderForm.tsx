import { useState } from "react";
import type { SubmitEvent } from "react";
import type { CartItem } from "../lib/cafeTypes";

type Props = {
  cart: CartItem[];
};

export default function OrderForm({ cart }: Props) {
  const [customer, setCustomer] = useState("");
  // 주문 폼 제출 처리
  function submitOrder(e: SubmitEvent<HTMLFormElement>) {
    // 화면 갱신 동작 금지
    e.preventDefault();
    // 이름이 입력하지 않았거나, 장바구니(cart)가 비어있는 경우
    // if (!customer.trim() || cart.length === 0) return;
    if (cart.length === 0) {
      alert("장바구니가 비었습니다.");
      return;
    }
    // 확인 메세지 출력
    alert(`${customer}님, 주문이 완료되었습니다.`);
  }
  return (
    <form onSubmit={submitOrder}>
      <input
        className="mt-4 border rounded-xl border-stone-800 p-1 w-full"
        placeholder="이름"
        required
        value={customer}
        onChange={(e) => setCustomer(e.target.value)}
      />
      <button
        disabled={cart.length === 0}
        className="cursor-pointer mt-4 rounded-xl p-2 flex-1 min-w-0 bg-orange-700 text-sm font-semibold text-white disabled:opacity-60"
      >
        주문 하기
      </button>
    </form>
  );
}
