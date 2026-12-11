import { useState, useEffect } from "react";

// 폼 제출(Form Submit)용 이벤트
import OrderForm from "./components/OrderForm";

// 메뉴 카드 컴포넌트
import MenuCard from "./components/MenuCard";

// 타입 가져오기
import type { Menu } from "./lib/cafeTypes";

// 커스텀 훅 가져오기
import { useCart } from "./hooks/useCart";
import { CustomerInfo } from "./components/CustomerInfo";

function App() {
  const { cart, addMenu, total, clearCart } = useCart();

  // =========================================================
  // 서버로 부터 메뉴 로딩
  const [remoteMenus, setRemoteMenus] = useState<Menu[]>([]);

  // 로딩 진행 상태
  const [loading, setLoading] = useState(true);
  // 오류 메시지 상태
  const [error, setError] = useState("");

  // 화면 처음 랜더링 될때 실행
  useEffect(() => {
    // 메뉴를 불러오는 로직 : 비동기 함수(async / await)
    async function load() {
      try {
        // 파이썬 서버에 menus.json 요청
        const res = await fetch("/api/menus.json", { cache: "no-store" });
        // 응답 코드 200번 인지 아닌지 확인
        if (!res.ok) throw new Error(`메뉴 요청 실패 (${res.status})`);
        // TODO 에러 요청
        // 응답 JSON 객체 배열로 변환
        const data: Menu[] = await res.json();
        setRemoteMenus(data);
      } catch (e) {
        // 파이썬 서버에서 로딩 실패 했을 경우 public 폴더에 있는 JSON 로딩
        // public 폴더 빌드 시 그대로 배포
        // /public/menus.json /menus.json
        const localDB = await fetch("/menus.json", { cache: "no-store" });
        const localData: Menu[] = await localDB.json();
        setRemoteMenus(localData);
        // setRemoteMenus(menus);
        // 오류 메시지
        setError(e instanceof Error ? e.message : "알 수 없는 오류");
      } finally {
        setLoading(false);
      }
    }

    // 함수 실행
    load();
  }, []);

  // =========================================================================
  // 검색어 상태 정의
  const [query, setQuery] = useState("");
  // 검색어가 포함된 메뉴만 필터링 처리
  const filtered = remoteMenus.filter((menu) =>
    menu.name.includes(query.trim()),
  );

  // TODO: 백엔드 서버에 데이터 전송
  return (
    <div className="min-h-screen bg-stone-100 text-stone-800">
      {/* 상단 헤더: 가게 이름과 페이지 제목 */}
      <header className="bg-stone-900 px-6 py-5 text-white">
        <div className="mx-auto max-w-5xl">
          <p className="text-sm font-semibold tracking-widest text-amber-300">
            KANT CAFE
          </p>
          <h1 className="text-2xl font-bold">오늘의 메뉴</h1>
        </div>
        <div>
          <CustomerInfo />
        </div>
      </header>

      {/* 본문: 큰 화면(lg)에서는 3칸 그리드 */}
      <main className="mx-auto grid max-w-5xl gap-6 p-6 lg:grid-cols-3">
        {/* 왼쪽 2칸: 메뉴 영역 (검색창·로딩 문구는 나중에 section 위에 들어옵니다) */}
        <div className="lg:col-span-2">
          {/* 검색창: 입력값을 query 상태에 연결*/}
          <input
            className="mb-4 border rounded-xl border-stone-500 p-1 w-full"
            placeholder="메뉴 검색"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />

          {/* 데이터 로딩 여부 표시 */}
          {loading && <p>불러오는 중 ...</p>}
          {error && <p>{error}</p>}
          {/* 메뉴 카드 목록: 작은 화면 1열, sm(640px~) 2열 */}
          <section className="grid gap-4 sm:grid-cols-2">
            {/* 메뉴 카드 1장 */}
            {filtered.map((menu, i) => (
              <MenuCard key={i} menu={menu} onAdd={addMenu} />
            ))}
          </section>
        </div>

        {/* 오른쪽 1칸: 장바구니 */}
        <aside className="h-fit rounded-2xl bg-white p-5 shadow-sm">
          <h2 className="text-lg font-bold">장바구니</h2>

          {/* 비어있을 경우 안내문구 */}
          {cart.length === 0 && <p>장바구니가 비어있습니다.</p>}
          {cart.map((item) => (
            <p key={item.menu.id}>
              {item.menu.name} x {item.quantity}
            </p>
          ))}

          {/* 합계 금액 */}
          <p className="mt-2 font-bold pt-4 border-t">
            합계: {total.toLocaleString()}원
          </p>
          {/* 장바구니 비우기*/}
          <button
            onClick={clearCart}
            disabled={cart.length === 0}
            className="cursor-pointer mt-2 bg-orange-500 rounded-xl p-2 text-white font-semibold disabled:opacity-40"
          >
            장바구니 비우기
          </button>

          <OrderForm cart={cart} />
        </aside>
      </main>
    </div>
  );
}

export default App;
