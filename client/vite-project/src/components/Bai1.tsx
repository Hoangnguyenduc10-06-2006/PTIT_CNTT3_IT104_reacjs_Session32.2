import { useSelector } from "react-redux";

const Profile = () => {
  const user = useSelector((state: any) => state.user[0]); 

  return (
    <div>
      <h3>Thông tin cá nhân</h3>
      <p>Id: {user.id}</p>
      <p>Họ và tên: {user.userName}</p>
      <p>Giới tính: {user.gender}</p>
      <p>Ngày sinh: {user.dateBirth}</p>
      <p>Địa chỉ: {user.address}</p>
    </div>
  );
};

export default Profile;
