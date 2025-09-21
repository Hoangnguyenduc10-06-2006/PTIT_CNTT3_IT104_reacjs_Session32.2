// b1: tạo store
// b2: bọc pương trình trong components Provider
//b3: lấy dữ liệu thông qua hook useSelector()
// cập nhật dữ liệu thông qua dispatch

import Bai1 from "./components/Bai1";
import Bai2 from "./components/Bai2";
import Bai3 from "./components/Bai3";
import Bai4 from "./components/Bai4";
import Bai42 from "./components/Bai42";
import Bai5 from "./components/Bai5";
import Bai6 from "./components/Bai6";

import Register from "./components/bai7/Register";
import Login from "./components/bai7/Login";
import Bai8 from "./components/Bai8";
function App() {
  const [page, setPage] = useState<"register" | "login">("register");

  return (
    <div>
      <h2>Bài 1</h2>
      <Bai1 />
      <Bai2 />
      <h2>Bài 3</h2>
      <Bai3 />
      <h2>Bài 4</h2>
      <Bai4 />
      <Bai42 />
      <Bai5 />
      <Bai6 />
      {page === "register" ? (
        <Register onSuccess={() => setPage("login")} />
      ) : (
        <Login />
      )}
      // Bai8
      <Bai8 />
    </div>
  );
}

export default App;
