import React from "react";
import { Layout, Typography, Space, Button } from "antd";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { LogoutOutlined } from "@ant-design/icons";
import { logout } from "../features/auth/authSlice";

const { Header } = Layout;
const { Title, Text } = Typography;

export default function HeaderBar() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { token, email } = useSelector((s) => s.auth);

  return (
    <Header style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
      <Title level={3} style={{ color: "#fff", margin: 0 }}>User Manager</Title>
      {token && (
        <Space>
          <Text style={{ color: "#fff" }}>{email}</Text>
          <Button icon={<LogoutOutlined />} onClick={() => { dispatch(logout()); navigate("/login", { replace: true }); }}>Logout</Button>
        </Space>
      )}
    </Header>
  );
}